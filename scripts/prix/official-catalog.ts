/** Reconstruct the collectible baseline from committed JSON only, independently of collector SQLite.
 * No environment file, network, offer, eBay, adjustment or historic price is read.
 */
import fs from "node:fs";
import path from "node:path";
import { modelSlug } from "../../src/lib/text";
import type { KnownCatalog } from "./official-artifact";
export function independentOfficialCatalog(root:string):KnownCatalog {
 const read=(name:string)=>JSON.parse(fs.readFileSync(path.join(root,"data/sources",name),"utf8"));
 const excluded=new Set<string>((read("brand-policy.json").excluded as string[]).map(b=>b.toLowerCase()));
 const brands=new Map<string,string>((read("brands.json").brands as {id:string;name:string}[]).filter(b=>!excluded.has(b.id.toLowerCase())).map(b=>[b.id,b.name]));
 const models=new Set<string>(), configs=new Set<string>(), withCapacity=new Set<string>();
 const add=(brand:string,name:string,label:string)=>{if(brands.has(brand))models.add(modelSlug(name,label));};
 const ed=read("editorial-models.json").brands as Record<string,[string,string,string,string][]>;
 for(const [brand,list] of Object.entries(ed)) for(const [name] of list) add(brand,brands.get(brand)??brand,name);
 for(const m of read("fr-inventory.json").models as {brand:string;brandName:string;name:string}[]) add(m.brand,m.brandName,m.name);
 for(const m of read("catalog-proofs.json").additions as {brand:string;brandName:string;name:string}[]) add(m.brand,m.brandName,m.name);
 const addCap=(id:string,gb:unknown)=>{if(models.has(id)&&typeof gb==="number"&&Number.isInteger(gb)&&gb>0){configs.add(id+"-"+gb);withCapacity.add(id);}};
 const specs=read("specs.json") as {fields:string[];models:Record<string,unknown[]>};
 const storage=specs.fields.indexOf("storage");if(storage<0)throw new Error("Capacités de référence absentes");
 for(const [id,values] of Object.entries(specs.models)) {
  const valuesGb=values[storage];if(Array.isArray(valuesGb))for(const gb of valuesGb)addCap(id,gb);
 }
 // Mirrors only the known-capacity fallback rule, not offer-derived additions.
 for(const c of read("capacites-verifiees.json").capacites as {model_id:string;stockage_go:number[]}[]) {
  if(!withCapacity.has(c.model_id))for(const gb of c.stockage_go)addCap(c.model_id,gb);
 }
 if(!models.size||!configs.size)throw new Error("Catalogue de référence vide");
 return {models,configs};
}
