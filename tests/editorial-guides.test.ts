import { describe, expect, it } from "vitest";
import { BUDGET_EDITORIAL, EDITORIAL_GUIDES, editorialExamples, editorialGuideHref, editorialResultHref, resolveEditorialGuide } from "../src/lib/editorial-guides";
import { parseAnswers } from "../src/lib/answers";
import { model, offer, TODAY } from "./fixtures";
import type { PriceObservation } from "../src/lib/dated-prices";

const photo = resolveEditorialGuide("smartphone-photo-moins-400-euros")!;
const id="google-pixel-8";
const obs = (p:Partial<PriceObservation>={}):PriceObservation=>({
  id:"fictif-releve",modelId:id,storageGb:128,condition:"reconditionne",seller:"Vendeur test",url:"https://example.test/fiche",country:"FR",currency:"EUR",price:320,shipping:5,mandatoryFees:0,stock:"en_stock",offerType:"comptant",observedAt:"2026-11-18T08:00:00Z",importedAt:TODAY.toISOString(),method:"manuel",sourceId:"src-test",proof:"test uniquement",variantCheck:"ok",...p,
});
const withPrice=(offers:ReturnType<typeof offer>[],observations:PriceObservation[]=[],mid=id)=>model({id:mid,configs:[{id:`${mid}-128`,storage_gb:128,ram_gb:8,offers,observations}]});

describe("Six guides éditoriaux utiles, URLs limitées",()=>{
  it("a les six slugs convenus, uniques, des titres et descriptions propres, pas d’alias",()=>{
    expect(EDITORIAL_GUIDES.map(g=>g.slug)).toEqual(["smartphone-photo-moins-400-euros","samsung-galaxy-a-ou-s","smartphone-autonomie-moins-500-euros","smartphone-compact","smartphone-video-moins-800-euros","neuf-ou-reconditionne"]);
    expect(new Set(EDITORIAL_GUIDES.map(g=>g.title)).size).toBe(6);
    expect(new Set(EDITORIAL_GUIDES.map(g=>g.description)).size).toBe(6);
    for(const g of EDITORIAL_GUIDES){
      expect(editorialGuideHref(g.slug)).toBe(`/guides/${g.slug}`);expect(g.sections.length).toBeGreaterThanOrEqual(3);expect(g.checklist.length).toBeGreaterThanOrEqual(3);
      expect(resolveEditorialGuide(g.slug.toUpperCase())).toBeNull();
      for(const link of g.links.filter(l=>l.href.startsWith("/guides/")))expect(resolveEditorialGuide(link.href.slice(8))).not.toBeNull();
    }
    expect(resolveEditorialGuide("smartphone-photo-moins-401-euros")).toBeNull();
    expect(Object.keys(BUDGET_EDITORIAL)).toEqual(["300","400","400-800"]);
  });
  it("liens directs : budget exact, priorité, neuf ou reconditionné, système libre",()=>{
    for(const g of EDITORIAL_GUIDES){const href=editorialResultHref(g);if(!g.budget){expect(href).toBeNull();continue;}
      const p=new URL(href!,"https://example.test");expect(p.pathname).toBe("/resultats");const a=parseAnswers(Object.fromEntries(p.searchParams));
      expect(a).toMatchObject({budget:g.budget,conditions:["neuf","reconditionne"],priorities:[g.priority],os:"any"});
    }
  });
});

describe("Exemples éditoriaux : pas de classement, prix fictifs en tests seulement",()=>{
  it("affiche uniquement un montant total récent avec variante exacte et avis relu",()=>{
    const e=editorialExamples(photo,[withPrice([offer({id:"o",price:385,shipping:10})])],TODAY)[0];
    expect(e.entry.model.id).toBe(id);expect(e.entry.total).toBe(395);expect(e.entry.config.storage_gb).toBe(128);expect(e.observation).toBe("2026-11-23T08:00:00Z");expect(e.sources.length).toBeGreaterThan(0);expect(e.text).toContain("capteur principal");
  });
  it("rejette prix au-delà du plafond avec frais, frais inconnus, départ, rupture, prix conditionnel et modèle hors exemples",()=>{
    const bad=[offer({id:"hors",price:400,shipping:1}),offer({id:"inconnu",price:300,shipping:null}),offer({id:"depart",price:300,capacity_status:"prix_de_depart"}),offer({id:"rupture",price:300,stock:"rupture"}),offer({id:"condition",price:300,price_conditions:"reprise"}),offer({id:"occasion",price:199,condition:"occasion"})];
    expect(editorialExamples(photo,[withPrice(bad),withPrice([offer({id:"a",price:200})],[],"fictif-inconnu")],TODAY)).toEqual([]);
  });
  it("un prix daté reste une trace non disponible ; une offre récente du même état au-delà du plafond interdit le repêchage",()=>{
    const dat=editorialExamples(photo,[withPrice([], [obs()])],TODAY)[0];
    expect(dat.entry).toMatchObject({kind:"date",total:325,offer:{available:false,condition:"reconditionne"}});expect(dat.observation).toBe("2026-11-18T08:00:00Z");
    const tooHigh=offer({id:"recent",price:450,condition:"reconditionne"});
    expect(editorialExamples(photo,[withPrice([tooHigh],[obs()])],TODAY)).toEqual([]);
    expect(editorialExamples(photo,[withPrice([], [obs({observedAt:"2026-10-01T08:00:00Z"})])],TODAY)).toEqual([]);
  });
  it("pas d’avis inventé et pas de podium dans les autres guides",()=>{
    expect(editorialExamples(resolveEditorialGuide("smartphone-autonomie-moins-500-euros")!,[withPrice([offer({id:"o",price:300})])],TODAY)).toEqual([]);
    expect(editorialExamples(photo,[],TODAY)).toEqual([]);
  });
});
