import {describe,expect,it} from "vitest";
import {autonomyPressEstimate,effectiveWeights,quality,topChoices,verifiedAlternatives,type Answers,type CandidateModel} from "../src/lib/engine";
import {notesFor} from "../src/lib/review";
import {AUTONOMY_PRESS_SCORE} from "../src/lib/weights";
import {model,offer,support,TODAY} from "./fixtures";

const base: Answers = {budget:369,conditions:["neuf","reconditionne","occasion"],priorities:["photo","fluidite","autonomie"],os:"any"};
function phone(id:string, p: {photo:number;video:number;chip:number;hours?:number;battery?:number;price?:number;condition?:"neuf"|"reconditionne";os?:"android"|"ios";end?:string}) {
  return model({id,name:id,os:p.os??"android",specs:{chip_score:p.chip,refresh_hz:120,ram_gb:8,battery_mah:p.battery??5000},
    measured:{photo_dxomark:p.photo,video_dxomark:p.video,...(p.hours?{autonomy_h:p.hours}:{})},
    support:support({security_end:p.end??"2031-01-01",security_end_precision:"jour"}),
    configs:[{id,storage_gb:128,ram_gb:8,offers:[offer({id,price:p.price??300,condition:p.condition??"neuf"})]}]});
}
const pro = phone("photophone-reconditionne",{photo:151,video:155,chip:73,hours:40,condition:"reconditionne"});
const mid = [1,2,3].map(n=>phone(`milieu-${n}`,{photo:110,video:111,chip:80,hours:79}));
const ids=(a:Answers,models:CandidateModel[])=>topChoices(a,models,TODAY).map(x=>x.model.id);

describe("priorités : conseil proportionné au besoin",()=>{
  it("donne 60/30/10, pas un veto sur la troisième priorité",()=>{
    expect(effectiveWeights(base).quality).toEqual({photo:0.6,fluidite:0.3,autonomie:0.1});
    expect(ids(base,[pro,...mid])[0]).toBe(pro.id);
    expect(ids({...base,priorities:["video","photo","autonomie"]},[pro,...mid])[0]).toBe(pro.id);
    expect(ids({...base,priorities:["autonomie","photo","fluidite"]},[pro,...mid])[0]).not.toBe(pro.id);
  });
  it("respecte budget, état, système et stockage même avec un meilleur photophone",()=>{
    expect(ids({...base,conditions:["neuf"]},[pro,...mid])).not.toContain(pro.id);
    expect(ids({...base,budget:299},[pro,...mid])).toEqual([]);
    expect(ids({...base,os:"ios"},[pro,...mid])).toEqual([]);
    expect(ids({...base,minStorage:256},[pro,...mid])).toEqual([]);
  });
  it("ne déclassifie pas un excellent produit sur une autonomie estimée et ne transforme pas les avis en mesure",()=>{
    const p=phone("ancien",{photo:151,video:155,chip:73,battery:3900,condition:"reconditionne"});
    const rated=(source:string,url:string)=>({source,url,level:"correct" as const});
    p.reviews={autonomie:{verdict:"correct",count:2,sources:[rated("Test A","https://example.test/a"),rated("Test B","https://example.test/b")]}};
    expect(autonomyPressEstimate(p)).toBe(AUTONOMY_PRESS_SCORE.correct);
    const c=topChoices(base,[p,...mid],TODAY)[0];
    expect(c.model.id).toBe(p.id);
    expect(quality("autonomie",{model:p,config:p.configs[0],total:300},base,TODAY)).toEqual({value:0.3,coverage:"estimation"});
    expect(notesFor(c,base,TODAY).find(x=>x.key==="autonomie")?.value).toBeNull();
    p.reviews.autonomie!.sources[1]=rated("Test A · Autonomie","https://example.test/b");
    expect(autonomyPressEstimate(p)).toBeNull();
    p.measured.autonomy_h=52;
    expect(autonomyPressEstimate(p)).toBeNull();
    expect(quality("autonomie",{model:p,config:p.configs[0],total:300},base,TODAY).coverage).toBe("mesure");
  });
  it("conserve le garde-fou sécurité : soutien expiré derrière trois appareils encore suivis",()=>{
    const old=phone("sans-correctifs",{photo:175,video:175,chip:95,hours:75,end:"2025-01-01"});
    expect(ids(base,[old,...mid])).not.toContain(old.id);
  });
  it("si tout le podium est daté, une alternative vérifiée est proposée sans présenter le montant ancien comme actuel",()=>{
    const dated=[1,2,3].map(n=>{
      const p=phone(`date-${n}`,{photo:170,video:170,chip:90,hours:60});
      p.configs[0].offers=[];
      p.configs[0].observations=[{id:`observation-${n}`,modelId:p.id,storageGb:128,condition:"neuf",seller:"Vendeur test",url:"https://example.test/fiche",country:"FR",currency:"EUR",price:300,shipping:0,mandatoryFees:0,stock:"en_stock",offerType:"comptant",observedAt:"2026-11-18T12:00:00Z",importedAt:TODAY.toISOString(),method:"manuel",sourceId:"test",proof:"test uniquement",variantCheck:"ok"}];
      return p;
    });
    const available=phone("reco-verifie",{photo:130,video:134,chip:75,hours:50,condition:"reconditionne",price:290});
    const podium=topChoices(base,[...dated,available],TODAY);
    expect(podium.every(c=>c.kind==="date"&&!c.offer.available)).toBe(true);
    expect(verifiedAlternatives(base,[...dated,available],TODAY,podium).map(c=>[c.model.id,c.kind,c.total])).toEqual([[available.id,"verifie",290]]);
  });
  it("ne réserve pas de place à un état mais montre une alternative pertinente et vérifiée quand il manque",()=>{
    const pool=[phone("neuf-1",{photo:150,video:150,chip:75,hours:55}),phone("neuf-2",{photo:148,video:150,chip:75,hours:55}),phone("neuf-3",{photo:147,video:150,chip:75,hours:55}),phone("reco",{photo:145,video:150,chip:75,hours:55,condition:"reconditionne",price:280})];
    const podium=topChoices(base,pool,TODAY);
    expect(podium.every(c=>c.offer.condition==="neuf")).toBe(true);
    expect(verifiedAlternatives(base,pool,TODAY,podium).map(c=>c.model.id)).toEqual(["reco"]);
    expect(verifiedAlternatives({...base,conditions:["neuf"]},pool,TODAY,podium)).toEqual([]);
    expect(verifiedAlternatives({...base,budget:275},pool,TODAY,podium)).toEqual([]);
  });
});
