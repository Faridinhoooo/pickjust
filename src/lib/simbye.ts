import { destinations, hiddenDestinations, type Plan, type Provider } from "./esim";

// CSV Awin Google. Les champs product_detail contiennent eux-mêmes des virgules et guillemets.
function fields(line:string){
  const values:string[]=[];
  let field="", quoted=false;
  for(let i=0;i<line.length;i++){
    const c=line[i];
    if(c==='"'){
      if(quoted && line[i+1]==='"'){field+='"';i++;}
      else quoted=!quoted;
    }else if(c==="," && !quoted){values.push(field);field="";}
    else field+=c;
  }
  return quoted?[]:[...values,field];
}

export function parseSimbye(csv:string,checkedAt:string):Provider {
  const provider:Provider={name:"Simbye",hosts:["www.awin1.com"],plans:[]};
  const [header,...lines]=csv.trim().split(/\r?\n/);
  const keys=fields(header);
  const ids=new Set<string>();
  for(const line of lines){
    const row=fields(line);
    if(row.length!==keys.length) continue;
    const get=(key:string)=>row[keys.indexOf(key)]??"";
    const id=get("id");
    if(get("advertiser_id")!=="107814"||get("advertiser_name")!=="Simbye"||get("availability")!=="in_stock"||
       !/^[\w-]+$/.test(id)||ids.has(id)||get("expiration_date")||get("sale_price"))continue;
    const price=/^(\d+)\.(\d{2}) EUR$/.exec(get("price"));
    const link=get("link");
    if(!price||!/^https:\/\/simbye\.com\/products\/[a-z0-9-]+$/.test(link))continue;
    const url=new URL("https://www.awin1.com/cread.php");
    url.searchParams.set("awinmid","107814");
    url.searchParams.set("awinaffid","3184271");
    url.searchParams.set("ued",link);
    if(url.href!==get("aw_deep_link"))continue;
    const detail=new Map(Array.from(get("product_detail").matchAll(/"eSIM:([^:]+):'([^']*)'"/g),m=>[m[1],m[2]]));
    const days=/^(\d+) days?$/.exec(detail.get("Validity")??"");
    const countries=(detail.get("Coverage countries (ISO)")??"").split(",").filter(c=>!hiddenDestinations.has(c));
    const data=detail.get("Data")??"";
    const fixed=/^(\d+) GB$/.exec(data);
    const unlimited=/^unlimited, (\d+) GB(\/day)? at full speed then (\d+) (Mbps|kbps)$/.exec(data);
    if(!days||(!fixed&&!unlimited)||!countries.length||detail.get("Unlimited")!==(fixed?"no":"yes")||
       !countries.every(c=>destinations.some(d=>d.code===c)))continue;
    const name=countries.length===1?destinations.find(d=>d.code===countries[0])!.name:"Multi-pays · "+countries.length+" destinations";
    const network=detail.get("Network");
    const phone=detail.get("Phone number");
    const conditions=[
      unlimited?unlimited[1]+" Go"+(unlimited[2]?" par jour":" au total")+" à pleine vitesse, puis "+unlimited[3]+(unlimited[4]==="Mbps"?" Mbit/s":" kbit/s")+".":"",
      network==="5G"||network==="4G"?network:"",
      detail.get("Hotspot / tethering")==="yes"?"Partage de connexion":"",
      phone==="no"?"Sans numéro":phone&&/^\+\d+$/.test(phone)?"Numéro "+phone+" inclus":""
    ].filter(Boolean).join(" · ");
    provider.plans.push({id,name,countries,days:Number(days[1]),dataGB:fixed?Number(fixed[1]):"unlimited",
      priceCents:Number(price[1])*100+Number(price[2]),url:url.href,verified:true,checkedAt,conditions});
    ids.add(id);
  }
  return provider;
}

export interface SimbyeVariant { id:number; sku:string; price:number; title:string; available:boolean }
export type SimbyePlanKey = Pick<Plan, "id" | "priceCents" | "dataGB" | "days">;

/** Le libellé de la variante doit confirmer le volume et la validité, jamais le prix seul. */
function matchesPlan(v:SimbyeVariant,plan:SimbyePlanKey):boolean{
  if(!Number.isSafeInteger(v.id)||v.id<=0||v.available!==true||v.price!==plan.priceCents||typeof v.title!=="string")return false;
  const title=v.title.trim();
  if(plan.dataGB==="unlimited"){
    const m=/^Unlimited\s+(\d+)\s*Days?$/i.exec(title);
    return !!m&&Number(m[1])===plan.days;
  }
  const m=/(?:^|\s)(\d+)\s*GB\s+(?:·\s*)?(\d+)\s*Days?$/i.exec(title);
  return !!m&&Number(m[1])===plan.dataGB&&Number(m[2])===plan.days;
}

/**
 * Ouvre la variante exacte du produit Simbye, en conservant le lien affilié Awin.
 * Les références Awin et Shopify diffèrent parfois (notamment les forfaits régionaux).
 * Sans SKU identique, n'accepte qu'une variante fixe unique de ce même produit,
 * avec volume, durée, prix et disponibilité concordants. Un forfait illimité
 * comporte aussi des conditions de débit : sans SKU identique, on ne le déduit pas.
 * Aucun lien générique ni forfait par défaut si la variante ne peut être confirmée.
 */
export function withVariant(url:string,plan:SimbyePlanKey,variants:SimbyeVariant[]):string|null{
  let awin:URL;
  try{awin=new URL(url)}catch{return null}
  if(awin.origin!=="https://www.awin1.com"||awin.pathname!=="/cread.php"||
     awin.searchParams.get("awinmid")!=="107814"||awin.searchParams.get("awinaffid")!=="3184271")return null;
  const ued=awin.searchParams.get("ued")??"";
  const handle=/^https:\/\/simbye\.com\/products\/([a-z0-9-]+)$/.exec(ued)?.[1];
  if(!handle||!plan.id.startsWith(handle+"-"))return null;
  const sku=plan.id.slice(handle.length+1);
  const exact=variants.filter(v=>v.sku===sku);
  // Un SKU connu mais incohérent ne doit jamais être remplacé par un autre.
  const candidates=exact.length?exact:plan.dataGB==="unlimited"?[]:variants.filter(v=>matchesPlan(v,plan));
  if(candidates.length!==1||!matchesPlan(candidates[0],plan))return null;
  awin.searchParams.set("ued",ued+"?variant="+candidates[0].id);
  return awin.href;
}

export function simbyeHandle(url:string):string|null{
  try{return /^https:\/\/simbye\.com\/products\/([a-z0-9-]+)$/.exec(new URL(url).searchParams.get("ued")??"")?.[1]??null}
  catch{return null}
}
