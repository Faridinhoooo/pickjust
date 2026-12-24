/** Collecteur eBay séparé : une recherche quotidienne uniquement sur le marqueur prévu,
 * puis revalidation compacte des annonces identifiées. Projection privée et durée limitée.
 * Ce module est inactif en l'absence des autorisations/variables explicites.
 */
import type { DatabaseSync } from "node:sqlite";
import { readEbayOffers, offerFromItem, configIdentities, type EbayItemDetail } from "./ebay-offers";
import { dailyAllowed } from "./ebay-daily";
import { token, ebayConfigured, EbayRateLimit } from "./ebay";
import { acquireEbayLease, releaseEbayLease, claimEbayCycle, configuredEbayRedis, projectFreshEbayEntry, readEbayTracked, removeEbaySnapshot, writeEbaySnapshot, type EbayTrackedListing, type RedisCommands } from "../src/lib/ebay-private-store";
import { publicEbayItemUrl } from "../src/lib/ebay-listings";

const MAX_REFRESH_CALLS = 600;
const MIN_REFRESH_AGE = 3.5 * 60 * 60 * 1000;
type Env = Record<string,string|undefined>;

export async function discoverEbaySnapshot(db:DatabaseSync, env:Env=process.env, clock=()=>new Date()):Promise<{status:string;count:number}> {
  // Production exclusivement : imports locaux et builds preview ne lisent pas Browse.
  const redis=configuredEbayRedis(env);
  if(!redis || env.VERCEL_ENV!=="production" || !ebayConfigured(env)) return {status:"disabled",count:0};
  const owner=await acquireEbayLease(redis); if(!owner)return {status:"another cycle running",count:0};
  const entries:EbayTrackedListing[]=[], notes:string[]=[];
  try {
    const now=clock();
    if(!await dailyAllowed({},now)) return {status:"not scheduled or quota unavailable",count:0};
    if(!await claimEbayCycle(redis,"discovery",now)) return {status:"already claimed",count:0};
    await readEbayOffers(db,notes,env,e=>entries.push(e));
    // Un résultat vide ne permet pas de conclure que toutes les annonces ont disparu.
    if(!entries.length) return {status:"no verified listings",count:0};
    const saved=await writeEbaySnapshot(redis,entries,clock());
    return {status:saved?"stored":"snapshot rejected", count:saved?entries.length:0};
  } catch { return {status:"discovery failed",count:0}; } finally { await releaseEbayLease(redis,owner); }
}

export type CompactItem = Pick<EbayItemDetail,"itemId"|"sellerItemRevision"|"price"|"shippingOptions"|"estimatedAvailabilities"|"itemEndDate">;
export interface EbayRefreshApi { compact(restId:string):Promise<CompactItem|null>; full(restId:string):Promise<EbayItemDetail|null> }
const available=(r:CompactItem,now:Date)=>r.itemEndDate && (!Number.isFinite(Date.parse(r.itemEndDate))||Date.parse(r.itemEndDate)<=now.getTime()) ? false : r.estimatedAvailabilities?.[0]?.estimatedAvailabilityStatus==="IN_STOCK";
const shipping=(r:CompactItem)=>{const a=(r.shippingOptions??[]).map(s=>s.shippingCost?.currency==="EUR" ? Number(s.shippingCost.value):NaN).filter(n=>Number.isFinite(n)&&n>=0);return a.length?Math.min(...a):null;};
export function refreshedCompact(entry:EbayTrackedListing,res:CompactItem,checkedAt:string,now:Date):EbayTrackedListing|null {
  if(res.itemId!==entry.restItemId||!entry.revision||res.sellerItemRevision!==entry.revision||!available(res,now)||res.price?.currency!=="EUR")return null;
  const p=Number(res.price.value); if(!Number.isFinite(p)||p<=0)return null;
  return projectFreshEbayEntry({...entry,checked_at:checkedAt,price:p,shipping:shipping(res),mandatoryFees:null,stock:"en_stock",available:true},now);
}

export async function refreshVerifiedListings(input:EbayTrackedListing[],api:EbayRefreshApi,recheckFull:(previous:EbayTrackedListing,detail:EbayItemDetail,checkedAt:string)=>EbayTrackedListing|null,clock=()=>new Date(),maxCalls=MAX_REFRESH_CALLS,maxDurationMs=100_000):Promise<{entries:EbayTrackedListing[];calls:number;complete:boolean}> {
  const entries:EbayTrackedListing[]=[];let calls=0, complete=true;const started=clock().getTime();
  for(const entry of input){
    if(calls>=maxCalls||clock().getTime()-started>=maxDurationMs){complete=false; const still=projectFreshEbayEntry(entry,clock());if(still)entries.push(still);continue;}
    try {
      let checkedAt=clock().toISOString(); calls++; const compact=await api.compact(entry.restItemId);
      if(!compact)continue; // suppression/non-public : retrait immédiat, pas de réutilisation
      if(compact.itemId!==entry.restItemId)continue;
      const stopped=compact.estimatedAvailabilities?.[0]?.estimatedAvailabilityStatus;
      if(stopped==="OUT_OF_STOCK"|| (compact.itemEndDate && Date.parse(compact.itemEndDate)<=clock().getTime()))continue;
      const refreshed=refreshedCompact(entry,compact,checkedAt,clock());
      if(refreshed){entries.push(refreshed);continue;}
      if(calls>=maxCalls||clock().getTime()-started>=maxDurationMs){complete=false;continue;}
      checkedAt=clock().toISOString();calls++; const full=await api.full(entry.restItemId);
      if(full?.itemId===entry.restItemId){const candidate=recheckFull(entry,full,checkedAt);if(candidate)entries.push(candidate);}
    } catch (e) {
      // Une panne ne redate jamais une annonce. Garder uniquement son dernier constat encore admissible.
      complete=false;
      if(e instanceof EbayRateLimit){ for(const remaining of input.slice(input.indexOf(entry))) { const still=projectFreshEbayEntry(remaining,clock());if(still)entries.push(still); } break; }
      const still=projectFreshEbayEntry(entry,clock()); if(still)entries.push(still);
    }
  }
  return {entries,calls,complete};
}

function runtimeApi(accessToken:string, env:Env, fetcher:typeof fetch=fetch):EbayRefreshApi {
  async function get<T>(id:string,compact:boolean):Promise<T|null>{
    const parameters=compact?"?fieldgroups=COMPACT":"";
    const headers:Record<string,string>={Authorization:`Bearer ${accessToken}`,"X-EBAY-C-MARKETPLACE-ID":"EBAY_FR","Accept-Language":"fr-FR"};
    if(env.EBAY_CAMPAIGN_ID?.trim())headers["X-EBAY-C-ENDUSERCTX"]=`affiliateCampaignId=${env.EBAY_CAMPAIGN_ID.trim()}`;
    const res=await fetcher(`https://api.ebay.com/buy/browse/v1/item/${encodeURIComponent(id)}${parameters}`,{headers,cache:"no-store",signal:AbortSignal.timeout(8000)});
    if(res.status===429)throw new EbayRateLimit("Quota eBay atteint"); if(res.status===404||res.status===410)return null;
    if(!res.ok)throw new Error(`Contrôle eBay indisponible (${res.status})`);
    return await res.json() as T;
  }
  return {compact:id=>get<CompactItem>(id,true),full:id=>get<EbayItemDetail>(id,false)};
}
export async function refreshEbaySnapshot(db:DatabaseSync, env:Env=process.env, clock=()=>new Date(), redis:RedisCommands|null=configuredEbayRedis(env)):Promise<{status:string;count:number;calls:number}> {
  if(!redis||env.VERCEL_ENV!=="production"||!ebayConfigured(env))return {status:"disabled",count:0,calls:0};
  const owner=await acquireEbayLease(redis);if(!owner)return {status:"another cycle running",count:0,calls:0};
  try {
  const now=clock(), original=await readEbayTracked(redis,now);
  if(!original.length)return {status:"no fresh snapshot",count:0,calls:0};
  if(Math.max(...original.map(e=>now.getTime()-Date.parse(e.checked_at)))<MIN_REFRESH_AGE)return {status:"not due",count:original.length,calls:0};
  if(!await claimEbayCycle(redis,"refresh",now))return {status:"already claimed",count:original.length,calls:0};
  // Un budget max par cycle, des claims UTC de quatre heures et une discovery/jour limitent les appels.
  // Vérifier en plus le quota réel via analytics avant d'activer cette route en production.
  // La décision de quota doit être positive, jamais déduite d'un cache.
  const accessToken=await token();
  const analytics=await fetch("https://api.ebay.com/developer/analytics/v1_beta/rate_limit/?api_name=browse&api_context=buy",{headers:{Authorization:`Bearer ${accessToken}`},cache:"no-store",signal:AbortSignal.timeout(10000)});
  if(!analytics.ok)return {status:"quota unknown",count:original.length,calls:0};
  const quota=await analytics.json() as {rateLimits?:{resources?:{name:string;rates?:{timeWindow:number;remaining:number;reset:string}[]}[]}[]};
  const rate=quota.rateLimits?.flatMap(x=>x.resources??[]).find(x=>x.name==="buy.browse")?.rates?.find(x=>x.timeWindow===86400);
  const maxCalls=rate&&Number.isFinite(rate.remaining)&&Date.parse(rate.reset)>now.getTime()+10*60*1000? Math.min(MAX_REFRESH_CALLS,Math.floor(rate.remaining-500)):0;
  if(maxCalls<2*original.length)return {status:"quota insufficient",count:original.length,calls:0};
  const configs=new Map(configIdentities(db).map(c=>[`${c.modelId}-${c.storageGb}`,c]));
  const checked=await refreshVerifiedListings(original,runtimeApi(accessToken,env), (previous,it,checkedAt)=>{
    const cfg=configs.get(previous.configId);if(!cfg)return null;
    const o=offerFromItem(it,cfg);if("reason" in o || o.condition!==previous.condition || (it.itemEndDate&&(!Number.isFinite(Date.parse(it.itemEndDate))||Date.parse(it.itemEndDate)<=clock().getTime())))return null;
    return projectFreshEbayEntry({...previous,price:o.price,shipping:o.shipping,mandatoryFees:o.mandatoryFees,url:publicEbayItemUrl(o.url),checked_at:checkedAt,stock:o.stock,available:o.stock==="en_stock",revision:it.sellerItemRevision??null},clock());
  },clock,maxCalls);
  if(checked.entries.length) {
    const still=checked.entries.map(e=>projectFreshEbayEntry(e,clock())).filter((e):e is EbayTrackedListing=>e!==null);
    if(still.length&&!await writeEbaySnapshot(redis,still,clock()))return {status:"snapshot rejected",count:original.length,calls:checked.calls};
    return {status:checked.complete?"refreshed":"partial, original timestamps kept",count:still.length,calls:checked.calls};
  }
  if(checked.complete)await removeEbaySnapshot(redis,true);
  return {status:checked.complete?"no eligible listing":"refresh unavailable",count:0,calls:checked.calls};
  } finally { await releaseEbayLease(redis,owner); }
}
