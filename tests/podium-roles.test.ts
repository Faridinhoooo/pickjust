
import { expect, it } from "vitest";
import { podiumChoices, rangeEvidence, technicalRangeEvidence, topChoices, type Answers, type CandidateModel } from "../src/lib/engine";
import { model, offer, support, TODAY } from "./fixtures";
const a: Answers = { budget: 3000, priorities: ["ecran","autonomie","fluidite"], conditions:["neuf","reconditionne","occasion"], os:"any" };
const aValue: Answers = { ...a, priorities:["fluidite","autonomie","ecran"] };
const specs = { chip_score: 97, screen_tech: "LTPO AMOLED", refresh_hz: 120, optical_zoom: 5, ois: true, video: "4K à 60 i/s", weight_g: 210, width_mm: 75 };
const phone = (id: string, price: number, patch: Partial<CandidateModel> = {}, condition: Answers["conditions"][number] = "neuf", storage=256) => model({
  id, specs, measured: { autonomy_h: 70 }, support: support({ security_end:"2032-01-01",security_end_precision:"jour",security_end_confirmed:1 }),
  configs:[{id:id+"-"+storage,storage_gb:storage,ram_gb:12,offers:[offer({id:id+"-offer",price,condition,stock:"en_stock",capacity_status:"confirmee",variant_check:"ok"})]}], ...patch,
});
it("haut de gamme vérifié : contexte de lancement ET repères techniques, pas le prix", () => {
  const premium=phone("oneplus-15",1300);
  const t=phone("xiaomi-17t-pro",679);
  const moto=phone("motorola-edge-70-pro",599);
  const unknown=phone("indetermine",2000);
  expect(technicalRangeEvidence(t,TODAY).level).toBe("haut");
  expect(rangeEvidence(t,TODAY).level).toBe("non");
  expect(rangeEvidence(moto,TODAY).level).toBe("non");
  expect(rangeEvidence(unknown,TODAY).level).toBe("incertain");
  expect(rangeEvidence(premium,TODAY).level).toBe("haut");
  expect(podiumChoices(a,[t,moto,premium,unknown],TODAY)[0].model.id).toBe(premium.id);
  expect(podiumChoices({...a,range:"haut"},[t,moto,unknown],TODAY)).toEqual([]);
});
it("préserve le haut de gamme ancien si les preuves techniques demeurent", () => {
  const old=phone("samsung-galaxy-s23-ultra",350, {release_date:"2023-02-01"}, "reconditionne");
  expect(rangeEvidence(old,TODAY).level).toBe("haut");
  expect(podiumChoices({...a,budget:369,range:"haut"},[old],TODAY)[0].model.id).toBe(old.id);
});
it("meilleur rapport qualité-prix : économie réelle, même capacité et état, alternative techniquement proche", () => {
  const best=phone("oneplus-15",1300);
  const cheaper=phone("xiaomi-17t-pro",679, {specs:{...specs,chip_score:91},measured:{autonomy_h:67}});
  const cheapWeak=phone("redmi-15",150,{specs:{...specs,screen_tech:"LCD",refresh_hz:60,chip_score:35}});
  const result=podiumChoices(aValue,[best,cheaper,cheapWeak],TODAY);
  expect(result.map(c=>c.role)).toEqual(["principal","valeur"]);
  expect(result[1].model.id).toBe(cheaper.id);
  expect(result[1].roleReason).toContain("621 € de moins");
  expect(result[1].roleReason).toContain("Hors sélection premium");
  expect(podiumChoices({...aValue,range:"haut"},[best,cheaper],TODAY).map(c=>c.model.id)).toEqual([best.id]);
});
it("aucun rapport qualité-prix affirmé avec frais manquants, état ou capacité différents", () => {
  const best=phone("oneplus-15",1300);
  const state=phone("xiaomi-17t-pro",679,{},"reconditionne");
  const storage=phone("motorola-edge-70-pro",599,{},"neuf",128);
  const missing=phone("xiaomi-17t",650);missing.configs[0].offers[0].shipping=null;
  expect(podiumChoices(aValue,[best,state,storage,missing],TODAY).map(c=>c.role)).toEqual(["principal"]);
});
it("le prix explicite et le mode économie préservent le classement moteur, sans imposer du haut de gamme", () => {
  const best=phone("oneplus-15",1300);
  const cheaper=phone("xiaomi-17t-pro",679);
  for (const answers of [{...a,range:"eco" as const},{...a,priorities:["prix","ecran"] as Answers["priorities"]}]){
    expect(podiumChoices(answers,[best,cheaper],TODAY).map(x=>x.model.id)).toEqual(topChoices(answers,[best,cheaper],TODAY).map(x=>x.model.id));
    expect(podiumChoices(answers,[best,cheaper],TODAY)[0].model.id).toBe(cheaper.id);
  }
});
it("aucun troisième choix forcé : seuls les avantages réellement distincts et documentés ajoutent une option", () => {
  const best=phone("oneplus-15",1300);
  const other=phone("samsung-galaxy-s26",1300);
  const identical=phone("google-pixel-11-pro",1300);
  expect(podiumChoices(a,[best,other,identical],TODAY).length).toBe(1);
  // Tel autre écran et endurance : autonomie secondaire davantage documentée, mais score global plus faible.
  const first=phone("oneplus-15",1300,{specs:{...specs,chip_score:100},measured:{autonomy_h:54}});
  const alt=phone("samsung-galaxy-s26",1300,{specs:{...specs,chip_score:90},measured:{autonomy_h:66}});
  const result=podiumChoices({...a,priorities:["fluidite","ecran","autonomie"]},[first,alt],TODAY);
  // Le premier choix doit toujours être le vrai gagnant du moteur, et tout avantage affiché doit être chiffré.
  expect(result[0].model.id).toBe(topChoices({...a,priorities:["fluidite","ecran","autonomie"]},[first,alt],TODAY)[0].model.id);
  expect(result[1]?.roleReason).toContain("h sur l'étiquette énergie européenne");
});

it("prix datés : piste conditionnelle uniquement pour deux relevés exacts du même jour", () => {
  const best=phone("oneplus-15",1300);
  const c=phone("xiaomi-17t-pro",679);
  for(const x of [best,c]){
    const cfg=x.configs[0], price=cfg.offers[0].price; cfg.offers=[];
    cfg.observations=[{id:x.id+"-date",modelId:x.id,storageGb:256,condition:"neuf",seller:"Test",url:"https://example.test/produit",
      country:"FR",currency:"EUR",price,shipping:0,mandatoryFees:0,stock:"en_stock",offerType:"comptant",
      observedAt:"2026-11-18T10:00:00Z",importedAt:"2026-11-18T12:00:00Z",method:"manuel",sourceId:"test",proof:"lecture test",variantCheck:"ok"}];
  }
  const both=podiumChoices(aValue,[best,c],TODAY);
  expect(both.map(x=>x.role)).toEqual(["principal","piste"]);
  expect(both[1].roleReason).toContain("aucune économie garantie");
  expect(both[1].roleReason).not.toContain("de moins");
  c.configs[0].observations![0].observedAt="2026-11-17T10:00:00Z";
  expect(podiumChoices(aValue,[best,c],TODAY).map(x=>x.role)).toEqual(["principal"]);
  expect(podiumChoices({...aValue,verifiedOnly:true},[best,c],TODAY)).toEqual([]);
});

it("n'utilise pas un appareil au suivi de sécurité terminé comme meilleur rapport qualité-prix", () => {
  const best = phone("oneplus-15",1300);
  const expired = phone("xiaomi-17t-pro",500,{support:support({security_end:"2025-01-01",security_end_precision:"jour",security_end_confirmed:1})});
  expect(podiumChoices(aValue,[best,expired],TODAY).map(x=>x.role)).toEqual(["principal"]);
});


it("compare le reconditionné seulement à grade, garantie et indication de batterie équivalents", () => {
  const first=phone("oneplus-15",1300,{},"reconditionne");
  const other=phone("xiaomi-17t-pro",679,{},"reconditionne");
  first.configs[0].offers[0].grade="Excellent";
  other.configs[0].offers[0].grade="Correct";
  expect(podiumChoices(aValue,[first,other],TODAY).map(x=>x.role)).toEqual(["principal"]);
  other.configs[0].offers[0].grade="Excellent";
  first.configs[0].offers[0].battery_note="Batterie neuve";
  expect(podiumChoices(aValue,[first,other],TODAY).map(x=>x.role)).toEqual(["principal"]);
  other.configs[0].offers[0].battery_note="Batterie neuve";
  expect(podiumChoices(aValue,[first,other],TODAY).map(x=>x.role)).toEqual(["principal"]);
  first.configs[0].offers[0].warranty = other.configs[0].offers[0].warranty = "12 mois";
  expect(podiumChoices(aValue,[first,other],TODAY)[1]?.roleReason).toContain("même grade annoncé");
});


it("permet un photophone économique documenté même si la troisième priorité manque de mesure", () => {
  const pixel=phone("google-pixel-8",325,{measured:{photo_dxomark:152},specs:{...specs,chip_score:80,battery_mah:4300}});
  const economical=phone("google-pixel-8a",285,{measured:{photo_dxomark:141},specs:{...specs,chip_score:80,battery_mah:4300}});
  const result=podiumChoices({...a,budget:369,priorities:["photo","fluidite","autonomie"]},[pixel,economical],TODAY);
  expect(result.map(x=>x.role)).toEqual(["principal","valeur"]);
  expect(result[0].model.id).toBe(pixel.id);
  expect(result[1].roleReason).toContain("Comparaison incertaine pour l'autonomie");
});


it("calibre la tolérance d'une option économique mesurée pour plusieurs usages, sans assouplir les exigences", () => {
  const profiles: [Answers["priorities"],CandidateModel,CandidateModel][] = [
    [["video","fluidite","autonomie"], phone("apple-iphone-18-pro",700,{measured:{video_dxomark:176},specs:{...specs,battery_mah:4300}}), phone("apple-iphone-16-pro-max",500,{measured:{video_dxomark:165},specs:{...specs,battery_mah:4300}})],
    [["autonomie","fluidite","photo"], phone("xiaomi-17t-pro",700,{measured:{autonomy_h:65},specs:{...specs,cameras:undefined,optical_zoom:undefined,ois:undefined}}), phone("motorola-edge-70-pro",500,{measured:{autonomy_h:59},specs:{...specs,cameras:undefined,optical_zoom:undefined,ois:undefined}})],
    [["fluidite","ecran","autonomie"], phone("oneplus-15",700,{measured:{},specs:{...specs,chip_score:100,battery_mah:4300}}), phone("xiaomi-17t-pro",500,{measured:{},specs:{...specs,chip_score:80,battery_mah:4300}})],
  ];
  for(const [priorities,first,other] of profiles){
    const answers={...a,budget:800,priorities};
    const c=podiumChoices(answers,[first,other],TODAY);
    expect(c[0].model.id).toBe(first.id);
    if (priorities.includes("ecran") && priorities.indexOf("ecran")<2) {
      expect(c.some(x=>x.role==="valeur")).toBe(false);
      expect(c[0].roleReason).toContain("luminosité, reflets");
    } else {
      expect(c[1]?.role).toBe("valeur");
      expect(c[1]?.roleReason).toContain("Comparaison incertaine");
    }
    first.specs.esim=true;other.specs.esim=false;
    expect(podiumChoices({...answers,esim:true},[first,other],TODAY).map(x=>x.model.id)).toEqual([first.id]);
  }
});

it("signale une endurance estimée plutôt que de présenter un premier choix comme entièrement prouvé", () => {
  const oneplus=phone("oneplus-15",820,{measured:{},specs:{...specs,battery_mah:7300}});
  expect(podiumChoices(a,[oneplus],TODAY)[0].roleReason).toContain("Données comparables insuffisantes ou estimées pour l'autonomie");
});


it("ne certifie pas un rapport qualité-prix écran à partir de la seule dalle et fréquence", () => {
 const flagship=phone("oneplus-15",1400); const cheap=phone("realme-14-pro-5g",390);
 const c=podiumChoices(a,[flagship,cheap],TODAY);expect(c.some(x=>x.role==="valeur"||x.role==="piste")).toBe(false);
 expect(c[0].roleReason).toContain("luminosité, reflets");
});
it("un fort avantage de prix ne certifie pas une photo de qualité égale sans mesure réelle",()=>{
 const x=phone("phone-x",700,{measured:{}}),y=phone("phone-y",300,{measured:{}});
 const c=podiumChoices({...a,budget:800,priorities:["photo","fluidite"]},[x,y],TODAY);
 expect(c.some(x=>x.role==="valeur"||x.role==="piste")).toBe(false);
});
it("un téléphone encore admissible mais au suivi court est signalé, pas silencieusement promu",()=>{
 const x=phone("phone-x",250,{support:support({security_end:"2027-03-01",security_end_precision:"jour",security_end_confirmed:1})},"reconditionne");
 const c=podiumChoices({...a,budget:300,priorities:["photo","fluidite"],conditions:["reconditionne"]},[x],TODAY);
 expect(c[0].roleReason).toContain("Moins de 12 mois");
});

it("vidéo : conserve le choix principal et propose une mesure directe sans certifier une économie", () => {
  const answers: Answers = {...a, budget:800, priorities:["video","photo","autonomie"]};
  const twin = phone("twin",460,{specs:{...specs,battery_mah:5000,video_dxomark_jumeau:155,photo_dxomark_jumeau:163},measured:{}});
  const direct = phone("direct",799,{measured:{video_dxomark:159,photo_dxomark:157,autonomy_h:37}});
  const weak = phone("weak",200,{measured:{video_dxomark:100,photo_dxomark:164}});
  const excluded = phone("over",801,{measured:{video_dxomark:170}});
  const result = podiumChoices(answers,[twin,direct,weak,excluded],TODAY);
  expect(result.map(c=>[c.model.id,c.role])).toEqual([["twin","principal"],["direct","alternative"]]);
  expect(result[0].roleReason).toContain("jumeau");
  expect(result[1].roleReason).toContain("159 points");
  expect(result[1].roleReason).toContain("incertaine");
});

it("ne complète pas avec un profil identique ou un stock inconnu", () => {
  const answers: Answers = {...a, budget:850, priorities:["video","autonomie","fluidite"]};
  const same = {measured:{video_dxomark:155}};
  const first = phone("first",600,same);
  const clone = phone("clone",650,same);
  const unknown = phone("unknown",700,{measured:{video_dxomark:150}});
  unknown.configs[0].offers[0].stock = "inconnu";
  expect(podiumChoices(answers,[first,clone,unknown],TODAY).map(x=>x.model.id)).toEqual(["first"]);
});

it("signale le compromis quand le seul choix vidéo reste sous le plancher", () => {
  const c = podiumChoices({...a, budget:150, priorities:["video","photo","autonomie"]},
    [phone("limited",145,{measured:{video_dxomark:100}})], TODAY);
  expect(c[0].weakPrimary).toBe(true);
  expect(c[0].roleReason).toContain("reste limité");
});

it("départage un prix daté sur jumeau par une meilleure mesure vidéo à prix récent et en stock", () => {
  const answers: Answers = {...a, budget:800, priorities:["video","photo","autonomie"]};
  const twin = phone("dated",460,{specs:{...specs,battery_mah:5000,video_dxomark_jumeau:155,photo_dxomark_jumeau:163},measured:{}});
  const cfg = twin.configs[0];
  cfg.offers = [];
  cfg.observations = [{id:"dated-obs",modelId:twin.id,storageGb:256,condition:"neuf",seller:"Test",url:"https://example.test/produit",
    country:"FR",currency:"EUR",price:460,shipping:0,mandatoryFees:0,stock:"en_stock",offerType:"comptant",
    observedAt:"2026-11-18T10:00:00Z",importedAt:"2026-11-18T12:00:00Z",method:"manuel",sourceId:"test",proof:"test",variantCheck:"ok"}];
  const direct = phone("direct",799,{measured:{video_dxomark:159,photo_dxomark:157,autonomy_h:37}});
  const pool = [twin,direct];
  expect(topChoices(answers,pool,TODAY)[0].model.id).toBe("dated");
  const podium = podiumChoices(answers,pool,TODAY);
  expect(podium.map(c=>c.model.id)).toEqual(["direct","dated"]);
  expect(podium[0].roleReason).toContain("37 h");
  expect(podium[1].roleReason).toContain("jumeau");
  expect(podiumChoices({...answers,budget:798},pool,TODAY).map(c=>c.model.id)).toEqual(["dated"]);
  direct.configs[0].offers[0].stock = "inconnu";
  expect(podiumChoices(answers,pool,TODAY)[0].model.id).toBe("dated");
});

it("ne recommande pas une variante plus chère et moins bonne en vidéo sans avantage significatif", () => {
  const answers: Answers = { ...a, budget: 850, priorities: ["video", "autonomie", "fluidite"] };
  const best = phone("best", 600, { measured: { video_dxomark: 155, autonomy_h: 70 } });
  const weaker = phone("costly", 799, { specs: { ...specs, chip_score: 99 }, measured: { video_dxomark: 150, autonomy_h: 70 } });
  expect(topChoices(answers, [best, weaker], TODAY)).toHaveLength(2);
  expect(podiumChoices(answers, [best, weaker], TODAY).map(c => c.model.id)).toEqual(["best"]);
});

it("distingue un prix récent moins élevé sans prétendre au même état de batterie", () => {
  const answers: Answers = { ...a, budget: 800, priorities: ["video", "photo", "autonomie"], conditions: ["reconditionne"] };
  const top = phone("top", 799, { measured: { video_dxomark: 159, photo_dxomark: 157, autonomy_h: 65 } }, "reconditionne");
  const near = phone("near", 620, { measured: { video_dxomark: 158, photo_dxomark: 156, autonomy_h: 65 } }, "reconditionne");
  const picks = podiumChoices(answers, [top, near], TODAY);
  expect(picks.map(c => c.role)).toEqual(["principal", "alternative"]);
  expect(picks[1].roleReason).toContain("Batterie réelle à contrôler");
  near.configs[0].offers[0].stock = "rupture";
  expect(podiumChoices(answers, [top, near], TODAY)).toHaveLength(1);
});

it.each([
  ["État correct", "Excellent état", 2],
  ["Bon état", "Excellent état", 2],
  ["Excellent état", "État correct", 2],
  ["Bon état", " bon état ", 1],
  ["Excellent état", "Excellent état", 1],
  ["État correct", "État correct", 1],
  [null, null, 2],
  ["Bon état", null, 2],
  [null, "Excellent état", 2],
  [" ", " ", 2],
  ["Inconnu", "Inconnu", 2],
  ["Sans grade esthétique publié", "Sans grade esthétique publié", 2],
] as const)("surcoût reconditionné : %s face à %s, %i choix", (gradeA, gradeB, count) => {
  const answers: Answers = { ...a, budget: 850, priorities: ["video", "autonomie", "fluidite"], conditions: ["reconditionne"] };
  const make = (id: string, price: number, score: number, grade: string | null) => {
    const m = phone(id, price, { measured: { video_dxomark: score, autonomy_h: 70 } }, "reconditionne");
    Object.assign(m.configs[0].offers[0], { grade, battery_note: "90 %", warranty: "12 mois" });
    return m;
  };
  const best = make("best", 600, 155, gradeA);
  const other = make("other", 799, 150, gradeB);
  const picks = () => podiumChoices(answers, [best, other], TODAY).map(c => c.model.id);
  expect(picks()).toEqual(count === 1 ? ["best"] : ["best", "other"]);
  if (count === 1) {
    other.configs[0].offers[0].battery_note = null;
    expect(picks()).toEqual(["best", "other"]);
    other.configs[0].offers[0].battery_note = "90 %";
    other.configs[0].offers[0].warranty = null;
    expect(picks()).toEqual(["best", "other"]);
  }
});
