import {describe,expect,it} from "vitest";
import {mergeSaudiDirect,parseSaudiProductPage,SAUDI_PRODUCT_URL} from "../src/lib/simbye-saudi";
import {filterOffers,publishable,simbyePrice,type Provider} from "../src/lib/esim";

const now=Date.UTC(2026,11,25,19,45), checkedAt=new Date(now).toISOString();
const values=[
  [1,7,495,54820375396690],[3,30,895,54820375429458],[5,30,1395,54820375462226],
  [10,30,1995,54820375494994],[20,30,2995,54820375527762],
];
const group=()=>({"@context":"https://schema.org","@type":"ProductGroup",url:SAUDI_PRODUCT_URL,brand:{name:"Simbye"},
  name:"eSIM Arabie saoudite",productGroupID:"11172335026514",hasVariant:values.map(([gb,days,cents,id])=>{
    const url=SAUDI_PRODUCT_URL+"?variant="+id;
    return {"@type":"Product",sku:"SA_"+gb+"_"+days,name:"eSIM Arabie saoudite – Arabie saoudite "+gb+" Go "+days+" jours",url,
      offers:{"@type":"Offer",url,priceCurrency:"EUR",price:(cents/100).toFixed(2),seller:{"@id":"https://simbye.com/#organization"},availability:"https://schema.org/InStock"}};
  })});
const page=(g=group())=>'<script type="application/ld+json">'+JSON.stringify(g)+'</script> Sur le réseau STC, en 4G ou en 5G. Le partage de connexion est autorisé. Elle est en données seules.';
const snapshot=()=>parseSaudiProductPage(page(),checkedAt)!;

describe("Produit saoudien officiel Simbye",()=>{
  it("affiche les cinq variantes locales exactes, en EUR, avec liens affiliés et date réelle",()=>{
    const s=snapshot();
    expect(s).not.toBeNull();
    expect(s.provider.plans).toHaveLength(5);
    for(const [gb,days,cents,id] of values){
      const p=s.provider.plans.find(p=>p.dataGB===gb)!;
      expect(p).toMatchObject({days,priceCents:cents,countries:["SA"],checkedAt,verified:true});
      const link=new URL(p.url);
      expect(link.origin+link.pathname).toBe("https://www.awin1.com/cread.php");
      expect(link.searchParams.get("awinmid")).toBe("107814");
      expect(link.searchParams.get("awinaffid")).toBe("3184271");
      expect(link.searchParams.get("ued")).toBe("https://simbye.com/products/esim-saudi-arabia?variant="+id);
      expect(p.conditions).toContain("4G/5G");
    }
    expect(simbyePrice(895)).toBe(761);
    expect(simbyePrice(1395)).toBe(1186);
  });
  it("garde les offres régionales et les autres destinations, sans doublon avec les relevés locaux anciens",()=>{
    const direct=snapshot(), base=direct.provider.plans[1];
    const old={...base,priceCents:995,checkedAt:new Date(now-86400000).toISOString()};
    const regional={...base,id:"esim-middle-east-SKU",countries:["SA","AE"]}, japan={...base,id:"esim-japan-SKU",countries:["JP"]};
    const feed:Provider={...direct.provider,plans:[old,regional,japan]};
    const merged=mergeSaudiDirect(feed,direct,now);
    expect(merged).toHaveLength(1);
    expect(merged[0].plans).toHaveLength(7);
    expect(merged[0].plans.filter(x=>x.id===old.id)).toEqual([base]);
    expect(merged[0].plans).toContain(regional);
    expect(merged[0].plans).toContain(japan);
    expect(filterOffers(publishable(merged,now),{country:"SA",maxEUR:14,minGB:5,minDays:15}).map(o=>o.priceCents)).toEqual([1395]);
    expect(filterOffers(publishable(merged,now),{country:"SA",maxEUR:10,minGB:3,minDays:15}).some(o=>o.id===base.id)).toBe(true);
    expect(filterOffers(publishable(merged,now),{country:"SA",maxEUR:13,minGB:5,minDays:15})).toEqual([]);
  });
  it("retire les indisponibilités confirmées, mais conserve les autres sources",()=>{
    const g=group(); g.hasVariant[1].offers.availability="https://schema.org/OutOfStock";
    const direct=parseSaudiProductPage(page(g),checkedAt)!;
    const merged=mergeSaudiDirect(snapshot().provider,direct,now);
    expect(merged[0].plans.map(p=>p.dataGB)).toEqual([1,5,10,20]);
    expect(mergeSaudiDirect(null,direct,now)).toEqual([direct.provider]);
    expect(mergeSaudiDirect(snapshot().provider,direct,now+72*3600000)).toEqual([snapshot().provider]);
    expect(mergeSaudiDirect(snapshot().provider,null,now)).toEqual([snapshot().provider]);
  });
  it.each(["currency","price","wrong-url","wrong-seller","wrong-name","duplicate","missing","wrong-stock","wrong-group"])("refuse un produit incomplet ou incohérent (%s)",kind=>{
    const g=group(), v=g.hasVariant[0];
    switch(kind){
      case "currency":v.offers.priceCurrency="USD";break;
      case "price":v.offers.price="4.95 USD";break;
      case "wrong-url":v.offers.url+="&other=true";break;
      case "wrong-seller":v.offers.seller["@id"]="https://example.invalid";break;
      case "wrong-name":v.name="eSIM Arabie saoudite – Arabie saoudite 5 Go 7 jours";break;
      case "duplicate":g.hasVariant.push(v);break;
      case "missing":g.hasVariant.pop();break;
      case "wrong-stock":v.offers.availability="https://schema.org/PreOrder";break;
      case "wrong-group":g.productGroupID="autre";break;
    }
    expect(parseSaudiProductPage(page(g),checkedAt)).toBeNull();
  });
  it("ne relaie ni devise, ni conditions trompeuses, ni SKU inconnu",()=>{
    const g=group();g.hasVariant.push({...g.hasVariant[0],sku:"SA_999_30"});
    expect(parseSaudiProductPage('<script type="application/ld+json">'+JSON.stringify(g)+'</script>',checkedAt)?.provider.plans).toHaveLength(5);
    expect(parseSaudiProductPage('<script type="application/ld+json">'+JSON.stringify(g)+'</script>',checkedAt)?.provider.plans[0].conditions).toBe("Vérifie les conditions du forfait chez Simbye");
  });
});
