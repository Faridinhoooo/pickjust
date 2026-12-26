import { describe, expect, it } from "vitest";
import { destinations, filterOffers, groupDestinationOffers, publishable, searchCountries, simbyePrice, dataQuickChoices, type Provider } from "../src/lib/esim";

// Bornes synthétiques réservées aux tests, jamais importées par le site.
const now=Date.UTC(2026,0,1);
const time=(delta:number)=>new Date(now+delta).toISOString();
const provider:Provider={
  name:"test",hosts:["example.invalid"],
  promotion:{confirmed:false,code:"TEST",terms:"test",startsAt:time(-1000),endsAt:time(1000)},
  plans:[{id:"test",name:"test",countries:["JP","FR"],priceCents:1,dataGB:1,days:1,
    checkedAt:time(0),verified:true,url:"https://example.invalid/",conditions:"test"}]
};
describe("eSIM de voyage",()=>{
  it("retrouve les destinations sans accents, avec alias et codes",()=>{
    expect(new Set(destinations.map(d=>d.code)).size).toBe(249);
    for(const [q,code] of [["etats unis","US"],["Japon","JP"],["Dubai","AE"],["Reunion","RE"],["Bali","ID"]])
      expect(searchCountries(q).map(d=>d.code)).toContain(code);
  });
  it("recherche dans les noms de destination transmis par le serveur, sans changer l’ordre ni les libellés",()=>{
    const canonical=[{code:"HK",name:"R.A.S. chinoise de Hong Kong"},{code:"JP",name:"Japon"}];
    expect(searchCountries("",canonical)).toEqual(canonical);
    expect(searchCountries("hk",canonical)).toEqual([canonical[0]]);
    expect(searchCountries("japon",canonical)).toEqual([canonical[1]]);
  });
  it("ne transmet que les promotions actives et confirmées",()=>{
    expect(JSON.stringify(publishable([provider],now))).not.toContain("TEST");
    const approved={...provider,promotion:{...provider.promotion!,confirmed:true}};
    expect(publishable([approved],now)[0].promo?.code).toBe("TEST");
    expect(publishable([approved],now+1000)[0].promo).toBeUndefined();
  });
  it("écarte les offres non vérifiées, périmées, futures ou invalides",()=>{
    for(const patch of [{verified:false},{checkedAt:time(-72*3600000)},{checkedAt:time(1)},{url:"https://example.invalid.test/"},{url:"http://example.invalid/"},{dataGB:0},{priceCents:0},{countries:["ZZ"]}]){
      expect(publishable([{...provider,plans:[{...provider.plans[0],...patch}]}],now)).toEqual([]);
    }
  });
  it("ne met en avant que les volumes minimum réellement disponibles selon le pays et les autres filtres",()=>{
    const offers=publishable([{...provider,plans:[
      {...provider.plans[0],id:"small",countries:["MA"],priceCents:500,dataGB:3,days:7},
      {...provider.plans[0],id:"big",countries:["MA"],priceCents:2500,dataGB:30,days:15},
      {...provider.plans[0],id:"unlimited",countries:["JP"],priceCents:3000,dataGB:"unlimited",days:30},
    ]}],now);
    expect(dataQuickChoices(offers,{country:"MA",maxEUR:0,minDays:7})).toEqual([10,20,30]);
    expect(dataQuickChoices(offers,{country:"MA",maxEUR:11,minDays:7})).toEqual([]);
    expect(dataQuickChoices(offers,{country:"MA",maxEUR:0,minDays:30})).toEqual([]);
    expect(dataQuickChoices(offers,{country:"JP",maxEUR:0,minDays:7})).toEqual([10,20,30,40,50]);
  });
  it("filtre le budget avant remise, même si le tarif avec le code est inférieur",()=>{
    const offers=publishable([{...provider,name:"Simbye",plans:[{...provider.plans[0],countries:["MA"],priceCents:1195,dataGB:5,days:30}]}],now);
    expect(simbyePrice(offers[0].priceCents)).toBe(1016);
    const c={country:"MA",maxEUR:11,minGB:5,minDays:7};
    expect(filterOffers(offers,c)).toEqual([]);
    expect(filterOffers(offers,{...c,maxEUR:12})).toHaveLength(1);
  });
  it("combine les critères et les fournisseurs par prix croissant",()=>{
    const offers=publishable([{...provider,name:"b",plans:[{...provider.plans[0],dataGB:"unlimited",priceCents:2}]},provider],now);
    const c={country:"JP",maxEUR:0,minGB:1,minDays:1};
    expect(filterOffers(offers,c).map(o=>o.provider)).toEqual(["test","b"]);
    expect(filterOffers(offers,{...c,minGB:Infinity}).length).toBe(1);
    expect(filterOffers(offers,{...c,maxEUR:0.01}).length).toBe(1);
    expect(filterOffers(offers,{...c,country:"US"})).toEqual([]);
    expect(filterOffers(offers,{...c,minDays:2})).toEqual([]);
  });
  it("sépare les forfaits locaux et multi-pays sans perdre de lien ni modifier le tri filtré",()=>{
    const offers=publishable([{...provider,name:"Simbye",plans:[
      {...provider.plans[0],id:"multi-cheap",countries:["SA","FR"],priceCents:300,dataGB:1,days:7},
      {...provider.plans[0],id:"local-cheap",countries:["SA"],priceCents:500,dataGB:1,days:7},
      {...provider.plans[0],id:"local-long",countries:["SA"],priceCents:900,dataGB:3,days:30},
      {...provider.plans[0],id:"multi-long",countries:["SA","JP"],priceCents:900,dataGB:"unlimited",days:90},
      {...provider.plans[0],id:"other",countries:["JP"],priceCents:100,dataGB:5,days:30},
    ]}],now);
    for(const criteria of [
      {country:"SA",maxEUR:0,minGB:0,minDays:0},
      {country:"SA",maxEUR:0,minGB:0,minDays:7},
      {country:"SA",maxEUR:0,minGB:0,minDays:10},
      {country:"SA",maxEUR:0,minGB:0,minDays:30},
      {country:"SA",maxEUR:0,minGB:0,minDays:90},
      {country:"SA",maxEUR:8,minGB:0,minDays:7},
      {country:"SA",maxEUR:0,minGB:Infinity,minDays:0},
      {country:"SA",maxEUR:0,minGB:3,minDays:30},
      {country:"JP",maxEUR:0,minGB:0,minDays:0},
    ]){
      const filtered=filterOffers(offers,criteria);
      const before=JSON.stringify(filtered),{local,multi}=groupDestinationOffers(filtered,criteria.country);
      expect(local).toEqual(filtered.filter(o=>o.countries.every(c=>c===criteria.country)));
      expect(multi).toEqual(filtered.filter(o=>o.countries.some(c=>c!==criteria.country)));
      expect([...local,...multi].map(o=>o.id).sort()).toEqual(filtered.map(o=>o.id).sort());
      expect(new Set([...local,...multi].map(o=>o.id)).size).toBe(filtered.length);
      expect(JSON.stringify(filtered)).toBe(before);
      for(const row of [...local,...multi])expect(row).toBe(filtered.find(o=>o.id===row.id));
    }
    const {local,multi}=groupDestinationOffers(filterOffers(offers,{country:"SA",maxEUR:0,minGB:0,minDays:0}),"SA");
    expect([...local,...multi].map(o=>o.id)).toEqual(["local-cheap","local-long","multi-cheap","multi-long"]);
    expect(groupDestinationOffers(offers,"").multi).toEqual(offers);
  });

});
