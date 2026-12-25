import type { Plan, Provider } from "./esim";

const productPath = "/products/esim-saudi-arabia";
export const SAUDI_PRODUCT_URL = "https://simbye.com/fr" + productPath;
const merchantProduct = "https://simbye.com" + productPath;
const allowed = new Map<string, {dataGB:number; days:number}>([
  ["SA_1_7", {dataGB:1,days:7}],
  ["SA_3_30", {dataGB:3,days:30}],
  ["SA_5_30", {dataGB:5,days:30}],
  ["SA_10_30", {dataGB:10,days:30}],
  ["SA_20_30", {dataGB:20,days:30}],
]);
const obj = (x:unknown): Record<string,unknown> | null => x && typeof x === "object" && !Array.isArray(x) ? x as Record<string,unknown> : null;
const available = "https://schema.org/InStock";
const unavailable = "https://schema.org/OutOfStock";

export type SaudiSnapshot = {checkedAt:string; provider:Provider};

/** Relevé indépendant de la page officielle française : devise, stock, SKU, volume,
 * durée et variante sont explicites dans son ProductGroup. Aucun prix implicite
 * de /products.json et aucun prix hérité du flux Awin ne peuvent valider ce relevé.
 */
export function parseSaudiProductPage(html:string, checkedAt:string):SaudiSnapshot|null{
  if (!Number.isFinite(Date.parse(checkedAt))) return null;
  const groups:Record<string,unknown>[]=[];
  for(const script of html.matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){
    try{
      const data=obj(JSON.parse(script[1]));
      if(data?.["@context"]==="https://schema.org" && data["@type"]==="ProductGroup" && data.url===SAUDI_PRODUCT_URL) groups.push(data);
    }catch{/* une autre balise JSON-LD sans rapport peut être invalide */}
  }
  if(groups.length!==1)return null;
  const group=groups[0];
  if(obj(group.brand)?.name!=="Simbye" || group.name!=="eSIM Arabie saoudite" ||
     group.productGroupID!=="11172335026514" || !Array.isArray(group.hasVariant))return null;
  const plans:Plan[]=[];
  const seen=new Set<string>(), ids=new Set<string>();
  // Les conditions ne sont affichées que si confirmées explicitement dans le document relu.
  const conditions=[
    /réseau STC/i.test(html)&&/4G ou en 5G|4G\/LTE/i.test(html)?"STC · 4G/5G selon couverture":"",
    /Le partage de connexion est autorisé/i.test(html)?"Partage de connexion":"",
    /en données seules/i.test(html)?"Données seules (sans numéro local)":"",
  ].filter(Boolean).join(" · ") || "Vérifie les conditions du forfait chez Simbye";
  for(const item of group.hasVariant){
    const v=obj(item);
    const sku=typeof v?.sku==="string"?v.sku:"";
    const p=allowed.get(sku);
    if(!p)continue; // aucun nouveau SKU supposé équivalent
    const offer=obj(v?.offers);
    const id=typeof v?.url==="string" ? /^https:\/\/simbye\.com\/fr\/products\/esim-saudi-arabia\?variant=(\d+)$/.exec(v.url)?.[1] : undefined;
    const label=typeof v?.name==="string"?v.name:"";
    const price=typeof offer?.price==="string"?/^(\d+)\.(\d{2})$/.exec(offer.price):null;
    const cents=price?Number(price[1])*100+Number(price[2]):NaN;
    if(v?.["@type"]!=="Product"||!id||!Number.isSafeInteger(Number(id))||Number(id)<=0||
       seen.has(sku)||ids.has(id)||!label.endsWith("Arabie saoudite "+p.dataGB+" Go "+p.days+" jours")||
       offer?.["@type"]!=="Offer"||offer.url!==v.url||offer.priceCurrency!=="EUR"||
       obj(offer.seller)?.["@id"]!=="https://simbye.com/#organization"||
       !Number.isSafeInteger(cents)||cents<=0||![available,unavailable].includes(String(offer.availability)))return null;
    seen.add(sku); ids.add(id);
    if(offer.availability!==available)continue;
    const affiliate=new URL("https://www.awin1.com/cread.php");
    affiliate.searchParams.set("awinmid","107814");
    affiliate.searchParams.set("awinaffid","3184271");
    affiliate.searchParams.set("ued",merchantProduct+"?variant="+id);
    plans.push({id:"esim-saudi-arabia-"+sku,name:"Arabie saoudite",countries:["SA"],dataGB:p.dataGB,days:p.days,
      priceCents:cents,checkedAt,verified:true,url:affiliate.href,conditions});
  }
  if(seen.size!==allowed.size)return null;
  return {checkedAt,provider:{name:"Simbye",hosts:["www.awin1.com"],plans}};
}

/** Le relevé officiel complet remplace uniquement les forfaits locaux du même
 * produit (y compris les indisponibilités constatées). Les régions contenant
 * l'Arabie saoudite, les autres destinations et les promotions restent identiques.
 */
export function mergeSaudiDirect(feed:Provider|null, direct:SaudiSnapshot|null, now:number):Provider[]{
  const age=direct?now-Date.parse(direct.checkedAt):NaN;
  if(!direct||!(age>=0&&age<72*3600000))return feed?[feed]:[];
  if(!feed)return [direct.provider];
  const rest=feed.plans.filter(p=>!(p.id.startsWith("esim-saudi-arabia-")&&p.countries.length===1&&p.countries[0]==="SA"));
  return [{...feed,plans:[...rest,...direct.provider.plans]}];
}
