import {describe,expect,it} from "vitest";
import {mergeSimbyeReadings,type SimbyePriceReading} from "../src/lib/simbye-releves";
import {publishable,type Provider} from "../src/lib/esim";
import readings from "../data/sources/simbye-releves.json";

const now=Date.UTC(2026,11,25,20,0), checkedAt=new Date(now).toISOString(), previousCheckedAt=new Date(now-86400000).toISOString();
const sourceUrl="https://simbye.com/fr/products/esim-morocco?variant=54820382343506";
const base:SimbyePriceReading={id:"esim-morocco-T1_MA_3GB_30",name:"Maroc",countries:["MA"],priceCents:895,
  dataGB:3,days:30,url:"https://www.awin1.com/cread.php?awinmid=107814&awinaffid=3184271&ued="+encodeURIComponent("https://simbye.com/products/esim-morocco?variant=54820382343506"),
  checkedAt,verified:true,conditions:"5G · Partage de connexion · Sans numéro",sourceUrl,previousCheckedAt,previousPriceCents:995,merchantSku:"T1_MA_3GB_30"};
const old={...base,priceCents:995,checkedAt:previousCheckedAt,conditions:"Conditions du flux"};
const provider:Provider={name:"Simbye",hosts:["www.awin1.com"],plans:[old]};
describe("Relevés de prix exacts des eSIM Simbye",()=>{
  it("remplace seulement le prix et sa date sur une variante déjà publiée",()=>{
    const regional={...old,id:"autre",url:old.url.replace("54820382343506","12345")};
    const out=mergeSimbyeReadings([{...provider,plans:[old,regional]}],[base],now)[0].plans;
    expect(out).toEqual([{...old,priceCents:895,checkedAt},regional]);
    expect(publishable([{...provider,plans:out}],now)).toHaveLength(2);
  });
  it("garde un relevé du flux plus récent et complète une variante exacte manquante sans doublon",()=>{
    const newer={...old,checkedAt:new Date(now+10000).toISOString(),priceCents:795};
    expect(mergeSimbyeReadings([{...provider,plans:[newer]}],[base],now+10000)[0].plans).toEqual([newer]);
    expect(mergeSimbyeReadings([], [base],now)).toEqual([{...provider,plans:[base]}]);
    expect(mergeSimbyeReadings([{...provider,plans:[]}],[base,base],now)[0].plans).toEqual([base]);
  });
  it.each([{sourceUrl:"https://example.invalid"},{url:base.url.replace("3184271","1")},{previousCheckedAt:checkedAt},{verified:false},{dataGB:"unlimited"},{priceCents:995}])("écarte un relevé incohérent %j",partial=>{
    expect(mergeSimbyeReadings([provider],[{...base,...partial} as SimbyePriceReading],now)).toEqual([provider]);
  });
  it("rejette une collision d'identité et laisse expirer les relevés sans changer leur date",()=>{
    const other={...old,dataGB:5};
    expect(mergeSimbyeReadings([{...provider,plans:[other]}],[base],now)[0].plans).toEqual([other]);
    expect(mergeSimbyeReadings([], [base],now+72*3600000)).toEqual([]);
  });
  it("les 32 relevés versionnés conservent les variantes exactes et des dates réelles",()=>{
    const list=readings.plans as SimbyePriceReading[];
    const date=Math.max(...list.map(p=>Date.parse(p.checkedAt)));
    const offers=publishable(mergeSimbyeReadings([],list,date),date);
    expect(offers).toHaveLength(32);
    expect(new Set(offers.map(p=>p.id)).size).toBe(32);
    expect(offers.map(p=>p.priceCents)).toEqual(list.map(p=>p.priceCents));
    expect(offers.some(p=>p.countries.length>1)).toBe(true);
    expect(list.filter(p=>p.previousPriceCents<p.priceCents)).toHaveLength(6);
    expect(list.some(p=>p.id.startsWith("esim-saudi-arabia-"))).toBe(false); // source dédiée indépendante
  });
});
