import "server-only";
import { unstable_cache } from "next/cache";
import { get } from "node:https";
import { gunzipSync } from "node:zlib";
import { parseSimbye, simbyeHandle, withVariant, type SimbyeVariant } from "./simbye";
import type { Plan } from "./esim";
import { mergeSaudiDirect, parseSaudiProductPage, SAUDI_PRODUCT_URL } from "./simbye-saudi";
import { mergeSimbyeReadings, type SimbyePriceReading } from "./simbye-releves";
import readings from "../../data/sources/simbye-releves.json";
import { assertAllowed, botUserAgent } from "./user-agent";

// URL privée hors du cache HTTP, des paramètres client et des journaux Next.
const readFeed=unstable_cache(async()=>{
  const url=process.env.AWIN_SIMBYE_FEED_URL?.trim()??"";
  if(!/^https:\/\/ui\.awin\.com\/productdata-darwin-download\/publisher\/3184271\/[a-f0-9]+\/1\/feed\/F4502\.csv\.gz$/.test(url))throw Error("Flux Simbye non configuré");
  const content=await new Promise<Buffer>((resolve,reject)=>{
    const failed=()=>reject(Error("Flux Simbye indisponible"));
    get(url,{signal:AbortSignal.timeout(25000)},res=>{
      if(res.statusCode!==200){res.resume();failed();return;}
      const chunks:Buffer[]=[];
      let bytes=0;
      res.on("data",(chunk:Buffer)=>{
        bytes+=chunk.length;
        if(bytes>2_000_000){failed();res.destroy();return;}
        chunks.push(chunk);
      });
      res.on("end",()=>resolve(Buffer.concat(chunks)));
      res.on("error",failed);
    }).on("error",failed);
  });
  const provider=parseSimbye(gunzipSync(content,{maxOutputLength:12_000_000}).toString("utf8"),new Date().toISOString());
  if(!provider.plans.length)throw Error("Flux Simbye vide ou invalide");
  provider.plans=await linkVariants(provider.plans);
  if(!provider.plans.length)throw Error("Aucune variante Simbye confirmée");
  return provider;
},["simbye-fr-F4502-v3"],{revalidate:43200});

// Le produit saoudien officiel peut évoluer avant le flux Awin : vérification
// indépendante, en EUR, mise en cache séparément, sans masquer les autres pays.
const readSaudi=unstable_cache(async()=>{
  assertAllowed(SAUDI_PRODUCT_URL);
  const res=await fetch(SAUDI_PRODUCT_URL,{signal:AbortSignal.timeout(10000),cache:"no-store",redirect:"error",headers:{"User-Agent":botUserAgent(),"Accept-Language":"fr-FR,fr;q=0.9"}});
  if(!res.ok||!res.body)throw Error("Produit Simbye indisponible");
  const reader=res.body.getReader();
  const decoder=new TextDecoder();
  let bytes=0, html="";
  try{
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      bytes+=value.length;
      if(bytes>1_500_000){await reader.cancel();throw Error("Produit Simbye trop volumineux");}
      html+=decoder.decode(value,{stream:true});
    }
    html+=decoder.decode();
  }finally{reader.releaseLock();}
  const snapshot=parseSaudiProductPage(html,new Date().toISOString());
  if(!snapshot)throw Error("Produit Simbye non confirmé");
  return snapshot;
},["simbye-saudi-officiel-v1"],{revalidate:3600});

export async function simbyeProviders(){
  const [feed,direct]=await Promise.all([
    process.env.AWIN_SIMBYE_FEED_URL ? readFeed().catch(()=>{console.warn("Catalogue Simbye temporairement indisponible");return null;}) : null,
    readSaudi().catch(()=>{console.warn("Produit saoudien Simbye temporairement indisponible");return null;}),
  ]);
  const now=Date.now();
  return mergeSimbyeReadings(mergeSaudiDirect(feed,direct,now),readings.plans as SimbyePriceReading[],now);
}

// Liste publique des produits de la boutique (/products.json, un seul appel) : identifiant de chaque forfait,
// pour ouvrir directement le bon. En cas d'échec, le forfait à variante inconnue n’est pas publié.
async function linkVariants(plans:Plan[]):Promise<Plan[]>{
  const found=new Map<string,SimbyeVariant[]>();
  try{
    for(let page=1;page<=4;page++){
      const res=await fetch("https://simbye.com/products.json?limit=250&page="+page,{signal:AbortSignal.timeout(15000),cache:"no-store"});
      if(!res.ok)break;
      const {products}=await res.json() as {products?:{handle:string;variants:{id:number;sku:string;price:string;title:string;available:boolean}[]}[]};
      if(!Array.isArray(products)||!products.length)break;
      for(const p of products)if(typeof p.handle==="string"&&Array.isArray(p.variants))found.set(p.handle,p.variants.map(v=>({id:Number(v.id),sku:String(v.sku),title:v.title,available:v.available,price:Math.round(Number(v.price)*100)})));
      if(products.length<250)break;
    }
  }catch{/* uniquement les variantes déjà confirmées sur les pages récupérées */}
  return plans.flatMap(p=>{
    const h=simbyeHandle(p.url);
    const variants=h?found.get(h):undefined;
    const url=variants?withVariant(p.url,p,variants):null;
    return url?[{...p,url}]:[];
  });
}
