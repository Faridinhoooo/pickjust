/** Projection temporaire isolée : jamais de contenu brut eBay en Git/SQLite/historique.
 * Ce module reste inactif sans autorisation et configuration explicites.
 */
import { randomUUID } from "node:crypto";

const MAX_MS = 6 * 60 * 60 * 1000;
const KEY = "guidephone:ebay:v2:snapshot";
const LEASE_KEY = "guidephone:ebay:v2:lease";
export interface EbayPublicListing {
  id: string; source: "ebay-fr"; configId: string; storageGb: number;
  condition: "neuf" | "reconditionne" | "occasion"; price: number;
  shipping: number | null; mandatoryFees: number | null; checked_at: string;
  available: boolean; stock: "en_stock" | "rupture" | "inconnu"; currency: "EUR"; url: string;
}
export interface EbayTrackedListing extends EbayPublicListing {
  /** Identifiant REST exact de l'annonce (pas du vendeur); non renvoyé au navigateur. */
  restItemId: string; revision: string | null;
}
interface Snapshot { version: 2; entries: EbayTrackedListing[] }
export interface RedisCommands { execute(command: (string | number)[]): Promise<unknown> }
type Env = Record<string, string | undefined>;
const configKey = /^[a-z0-9][a-z0-9_-]{1,180}$/i;
const listingId = /^v1\|[0-9]+\|[0-9]+$/;
const nonNegative = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n) && n >= 0;
const text = (s: unknown): s is string => typeof s === "string" && s.length > 0 && s.length <= 2048;
function ebayUrl(s: unknown): s is string {
  if (!text(s)) return false;
  try { const u = new URL(s); return u.protocol === "https:" && (u.hostname === "www.ebay.fr" || u.hostname === "ebay.fr") && /^\/itm\//.test(u.pathname) && !u.username && !u.password; } catch { return false; }
}
/** Copie strictement les champs nécessaires; refuse date future/invalide et stock non confirmé. */
export function projectFreshEbayEntry(raw: unknown, now: Date): EbayTrackedListing | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (r.source !== "ebay-fr" || r.currency !== "EUR" || r.available !== true || r.stock !== "en_stock" ||
    typeof r.configId !== "string" || !configKey.test(r.configId) || typeof r.id !== "string" || !/^ebay-fr:[a-z0-9|_-]{1,100}$/i.test(r.id) ||
    typeof r.restItemId !== "string" || !listingId.test(r.restItemId) || (r.revision !== null && !text(r.revision)) ||
    !Number.isInteger(r.storageGb) || !nonNegative(r.storageGb) || r.storageGb === 0 || !nonNegative(r.price) || r.price === 0 ||
    (r.condition !== "neuf" && r.condition !== "reconditionne" && r.condition !== "occasion") ||
    (r.shipping !== null && !nonNegative(r.shipping)) || (r.mandatoryFees !== null && !nonNegative(r.mandatoryFees)) ||
    !ebayUrl(r.url) || typeof r.checked_at !== "string") return null;
  const checked = Date.parse(r.checked_at), age = now.getTime() - checked;
  if (!Number.isFinite(age) || age < 0 || age >= MAX_MS || new Date(checked).toISOString() !== r.checked_at) return null;
  return { id:r.id, source:"ebay-fr", configId:r.configId, storageGb:r.storageGb, condition:r.condition, price:r.price,
    shipping:r.shipping as number|null, mandatoryFees:r.mandatoryFees as number|null, checked_at:r.checked_at, available:true, stock:"en_stock", currency:"EUR", url:r.url,
    restItemId:r.restItemId, revision:r.revision as string|null };
}
export function privateStoreConfig(env: Env = process.env): { url: string; token: string } | null {
  if (env.EBAY_SNAPSHOT_ENABLED !== "1" || env.EBAY_DISPLAY_PERMISSION !== "1" || !env.UPSTASH_REDIS_REST_TOKEN || !env.UPSTASH_REDIS_REST_URL) return null;
  try {
    const u = new URL(env.UPSTASH_REDIS_REST_URL);
    if (u.protocol !== "https:" || !u.hostname.endsWith(".upstash.io") || u.username || u.password || u.search || u.hash || (u.pathname && u.pathname !== "/")) return null;
    return { url:u.origin, token:env.UPSTASH_REDIS_REST_TOKEN };
  } catch { return null; }
}
export function createPrivateEbayRedis(config: {url:string; token:string}, fetcher: typeof fetch = fetch): RedisCommands {
  return { async execute(command) {
    const res = await fetcher(config.url, { method:"POST", headers:{Authorization:`Bearer ${config.token}`, "Content-Type":"application/json","User-Agent":"GuidePhone snapshot worker"}, body:JSON.stringify(command), cache:"no-store", signal:AbortSignal.timeout(6000) });
    if (!res.ok) throw new Error("Stockage eBay indisponible");
    const json = await res.json() as {result?:unknown; error?:unknown};
    if (json.error || !("result" in json)) throw new Error("Stockage eBay invalide");
    return json.result;
  } };
}
export function configuredEbayRedis(env: Env = process.env): RedisCommands | null {
  const cfg = privateStoreConfig(env); return cfg ? createPrivateEbayRedis(cfg) : null;
}
export function publicProjection(entry:EbayTrackedListing):EbayPublicListing {
  const {restItemId, revision, ...publicEntry}=entry; void restItemId; void revision; return publicEntry;
}
/** Un seul document privé court-vivant. TTL au plus tôt des constats pour éviter de conserver des données périmées. */
export async function writeEbaySnapshot(redis:RedisCommands, entries:unknown[], now:Date):Promise<boolean> {
  const valid = entries.map(e=>projectFreshEbayEntry(e,now)).filter((e):e is EbayTrackedListing=>e!==null);
  if (!valid.length || valid.length !== entries.length || valid.length > 3000) return false;
  const unique = new Set(valid.map(e=>e.restItemId));
  if (unique.size !== valid.length) return false;
  const ttl = Math.min(...valid.map(e=>Date.parse(e.checked_at)+MAX_MS-now.getTime()));
  if (!Number.isFinite(ttl) || ttl < 1) return false;
  return (await redis.execute(["SET",KEY,JSON.stringify({version:2, entries:valid} satisfies Snapshot),"PX",Math.floor(ttl)])) === "OK";
}
/** Retrait explicite uniquement après constat complet vérifié; jamais pour un échec réseau. */
export async function removeEbaySnapshot(redis:RedisCommands, confirmedNoEligibleListings:boolean):Promise<boolean> {
  if (!confirmedNoEligibleListings) return false;
  const reply=await redis.execute(["DEL",KEY]); return typeof reply === "number";
}
export async function readEbayTracked(redis:RedisCommands, now:Date):Promise<EbayTrackedListing[]> {
  const raw=await redis.execute(["GET",KEY]); if(typeof raw!=="string"||raw.length>2_000_000) return [];
  try { const data=JSON.parse(raw) as Snapshot; if(data.version!==2||!Array.isArray(data.entries)||data.entries.length>3000) return [];
    return data.entries.map(e=>projectFreshEbayEntry(e,now)).filter((e):e is EbayTrackedListing=>e!==null);
  } catch { return []; }
}
/** Surface pour la fiche dynamique. Aucune donnée ni requête réseau sans autorisation explicite. */
export async function readFreshEbaySnapshot(configId:string, env:Env=process.env, now=new Date(), injected?:RedisCommands):Promise<EbayPublicListing[]> {
  if (!configKey.test(configId) || env.EBAY_SNAPSHOT_ENABLED!=="1" || env.EBAY_DISPLAY_PERMISSION!=="1") return [];
  const redis=injected??configuredEbayRedis(env); if(!redis) return [];
  try { return (await readEbayTracked(redis,now)).filter(e=>e.configId===configId).map(publicProjection); } catch { return []; }
}
/** Claim atomique conservateur : une fois le cycle attribué, aucune relance aveugle même après interruption. */
export async function claimEbayCycle(redis:RedisCommands, kind:"discovery"|"refresh", now:Date):Promise<boolean> {
  if(!Number.isFinite(now.getTime())) return false;
  const slot = kind==="discovery" ? now.toISOString().slice(0,10) : String(Math.floor(now.getTime()/(4*60*60*1000)));
  // La découverte et la revalidation doivent rester sérialisées au niveau du planificateur.
  const reply=await redis.execute(["SET",`guidephone:ebay:v2:claim:${kind}:${slot}`,"1","NX","EX",kind==="discovery"?172800:28800]);
  return reply==="OK";
}

/** Exclusivité inter-build / runtime. Libération seulement par le propriétaire du jeton.
 * Si la connexion est perdue, l'expiration récupère le verrou; pas de retry aveugle.
 */
export async function acquireEbayLease(redis:RedisCommands):Promise<string|null> {
  const owner=randomUUID();
  return await redis.execute(["SET",LEASE_KEY,owner,"NX","EX",3600])==="OK" ? owner : null;
}
export async function releaseEbayLease(redis:RedisCommands,owner:string):Promise<void> {
  try { await redis.execute(["EVAL", "if redis.call('GET',KEYS[1]) == ARGV[1] then return redis.call('DEL',KEYS[1]) else return 0 end", "1", LEASE_KEY, owner]); } catch { /* TTL garde-fou */ }
}
