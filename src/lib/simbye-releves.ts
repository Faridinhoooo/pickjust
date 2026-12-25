import { publishable, type Plan, type Provider } from "./esim";

export type SimbyePriceReading = Plan & {
  previousCheckedAt:string; previousPriceCents:number; sourceUrl:string; merchantSku:string;
};

/** Le relevé manuel est daté et concerne exclusivement des variantes déjà
 * vérifiées dans le flux affilié. Il conserve les données de ce flux (pays,
 * volume, durée et conditions) et ne remplace que le prix effectivement relu
 * sur la page française du marchand. Jamais de nouvelle date par simple copie.
 */
export function mergeSimbyeReadings(providers:Provider[], readings:SimbyePriceReading[], now:number):Provider[]{
  const safe:Provider={name:"Simbye",hosts:["www.awin1.com"],plans:[]};
  const source=providers.find(p=>p.name==="Simbye");
  for(const p of readings){
    if(!p||p.dataGB==="unlimited"||typeof p.merchantSku!=="string"||!p.merchantSku.trim()||
       !Number.isFinite(Date.parse(p.previousCheckedAt))||Date.parse(p.checkedAt)<=Date.parse(p.previousCheckedAt)||
       !Number.isSafeInteger(p.previousPriceCents)||p.previousPriceCents<=0||p.priceCents===p.previousPriceCents)continue;
    let a:URL;
    try{a=new URL(p.url);}catch{continue;}
    const product=/^https:\/\/simbye\.com\/products\/([a-z0-9-]+)\?variant=(\d+)$/.exec(a.searchParams.get("ued")??"");
    if(a.origin!=="https://www.awin1.com"||a.pathname!=="/cread.php"||a.username||a.password||
       a.searchParams.get("awinmid")!=="107814"||a.searchParams.get("awinaffid")!=="3184271"||!product||
       !p.id.startsWith(product[1]+"-")||
       p.sourceUrl!=="https://simbye.com/fr/products/"+product[1]+"?variant="+product[2])continue;
    // Le même seuil de fraîcheur et les mêmes validations s'appliquent.
    if(!publishable([{...safe,plans:[p]}],now).length)continue;
    if(safe.plans.some(q=>q.id===p.id||q.url===p.url))continue;
    safe.plans.push(p);
  }
  if(!safe.plans.length)return providers;
  if(!source)return [...providers,safe];
  const rows=[...source.plans];
  for(const p of safe.plans){
    const same=rows.filter(q=>q.id===p.id||q.url===p.url);
    if(!same.length){rows.push(p);continue;}
    if(same.length!==1)continue;
    const q=same[0];
    if(q.id!==p.id||q.url!==p.url||q.dataGB!==p.dataGB||q.days!==p.days||
       q.countries.join(",")!==p.countries.join(",")||Date.parse(q.checkedAt)>=Date.parse(p.checkedAt))continue;
    // Ne jamais écraser les autres renseignements d'une ligne validée du flux.
    rows[rows.indexOf(q)]={...q,priceCents:p.priceCents,checkedAt:p.checkedAt};
  }
  return providers.map(p=>p===source?{...p,plans:rows}:p);
}
