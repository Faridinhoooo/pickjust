import { expect, it } from "vitest";
import { telephotoStatus, topChoices, type Answers, type CandidateModel } from "../src/lib/engine";
import { explainChoices } from "../src/lib/explain";
import { reviewChoices } from "../src/lib/review";
import { model, offer, support, TODAY } from "./fixtures";
const a: Answers = { budget: 500, priorities: ["photo", "fluidite", "autonomie"], preferZoom: true, conditions: ["reconditionne"], os: "any" };
const phone = (id: string, specs: CandidateModel["specs"], extra: Partial<CandidateModel> = {}, price = 400) => model({
  id, specs, ...extra, configs: [{ id, storage_gb: 128, ram_gb: 8, offers: [offer({ id, price, condition: "reconditionne" })] }],
});
const tele = { optical_zoom: 3, cameras: "50 Mpx principal, 8 Mpx téléobjectif", ois: true, chip_score: 40, battery_mah: 3500 };
const highNoTele = { optical_zoom: 1, cameras: "50 Mpx principal, 12 Mpx ultra grand-angle", ois: true, chip_score: 100, chip_tier: 5, refresh_hz: 120, battery_mah: 9000 };

it("départage les téléobjectifs publiés des absences et des inconnues, sans filtre rigide", () => {
  expect(telephotoStatus(tele)).toBe("oui");
  expect(telephotoStatus(highNoTele)).toBe("non");
  expect(telephotoStatus({})).toBe("inconnu");
  expect(telephotoStatus({ cameras: "Sans téléobjectif" })).toBe("non");
  expect(telephotoStatus({ cameras: "Téléobjectif périscopique" })).toBe("oui");
  expect(telephotoStatus({ optical_zoom: 2, cameras: "Capteur principal, sans téléobjectif" })).toBe("inconnu");
  expect(telephotoStatus({ optical_zoom: 1, cameras: "Téléobjectif périscopique" })).toBe("inconnu");
  const pool = [phone("sans",highNoTele),phone("iOS",{...highNoTele},{os:"ios"}),phone("tele1",tele),phone("tele2",tele),phone("tele3",tele)];
  const c = topChoices(a,pool,TODAY);
  expect(c.map(x=>x.model.id)).toEqual(["tele1","tele2","tele3"]);
  expect(topChoices({...a,os:"ios"},pool,TODAY).map(x=>x.model.id)).toEqual(["iOS"]);
  expect(topChoices({...a,preferZoom:false},pool,TODAY)[0].model.id).not.toBe("tele1");
  const partial = topChoices(a,[pool[0],pool[2]],TODAY);
  expect(partial.map(x=>x.model.id)).toEqual(["tele1","sans"]);
  expect(reviewChoices(partial,a,TODAY)[1].cons[0]).toContain("Sans téléobjectif dédié");
  expect(reviewChoices(partial,a,TODAY)[1].cons[0]).toContain("l’image du capteur principal");
  expect(explainChoices(partial,a,TODAY).items[1].behind).toContain("téléobjectif optique");
  const out = phone("hors-budget",tele,{},501);
  expect(topChoices(a,[pool[0],out],TODAY)[0].model.id).toBe("sans");
});
it("zoom photo n°1 : une autonomie secondaire à peine sous le plancher ne renverse pas un meilleur score global", () => {
  const best = phone("cinq-x", {...tele,optical_zoom:5,chip_score:91}, {measured:{autonomy_h:47}});
  const rivals = [1,2,3].map(i=>phone("trois-x-"+i, {...tele,optical_zoom:3,chip_score:70}, {measured:{autonomy_h:48}}));
  const result = topChoices(a,[best,...rivals],TODAY);
  expect(result[0].model.id).toBe("cinq-x");
  expect(result[0].norms?.autonomie).toBeCloseTo(0.24);
  expect(result[0].score!).toBeGreaterThan(result[1].score!);
  // Même protection de la priorité principale sans zoom explicite : pas de veto de la 3e priorité.
  expect(topChoices({...a,preferZoom:false},[best,...rivals],TODAY)[0].model.id).toBe("cinq-x");
});
it("place un suivi documenté devant un score élevé sans durée restante connue, sans inventer la date", () => {
  const unknown=phone("inconnu",highNoTele,{support:null});
  const known=phone("date",tele,{support:support({security_end:"2030-01-01",security_end_precision:"jour",security_end_confirmed:1})});
  const b: Answers = {...a, priorities:["longevite","fluidite","autonomie"], preferZoom:false};
  const c=topChoices(b,[unknown,known],TODAY);
  expect(c.map(x=>x.model.id)).toEqual(["date","inconnu"]);
  expect(explainChoices(c,b,TODAY).items[0].versus).toContain("documentée");
});
it("ne présente pas d'économie chiffrée entre deux totaux incomparables", () => {
  const p=phone("frais",tele,{},300);p.configs[0].offers[0].shipping=null;
  const q=phone("livraison", {...tele,optical_zoom:5}, {},450);
  const c=topChoices(a,[p,q],TODAY);
  const reviews=reviewChoices(c,a,TODAY);
  expect(reviews.flatMap(x=>[x.verdict,...x.cons]).join(" ")).not.toMatch(/de moins|de plus|moins cher|plus cher/);
});
