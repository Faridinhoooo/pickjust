// Avis court sous chaque choix (review.ts) : verdict, ce qu'on aime, ce qui peut gêner, notes sur 10.
import { describe, expect, it } from "vitest";
import { quality, topChoices } from "../src/lib/engine";
import { reviewChoices } from "../src/lib/review";
import { parseAnswers } from "../src/lib/answers";
import { catalogueFige, FIGE } from "./fixtures/classement/profils";

const answers = (q: string) => parseAnswers(Object.fromEntries(new URLSearchParams(q).entries()))!;
const PROFILS = [
  "budget=400&etat=neuf&prio=photo,autonomie&usages=photo&os=android",
  "budget=1000&usage=intensif&usages=jeux&prio=jeux,fluidite,autonomie",
  "budget=1300&prio=photo,video,autonomie&os=ios",
  "budget=200&prio=prix,autonomie",
];

describe("avis sous chaque choix", () => {
  for (const q of PROFILS) {
    it(`reste court, distinct et fondé sur les données (${q})`, () => {
      const a = answers(q);
      const podium = topChoices(a, catalogueFige(), FIGE);
      const reviews = reviewChoices(podium, a, FIGE);
      expect(reviews).toHaveLength(podium.length);
      // Un verdict par carte, jamais deux cartes avec le même titre « le meilleur… ».
      const best = reviews.map((r) => r.verdict).filter((v) => /^Le (meilleur|plus)|^Celui/.test(v));
      expect(new Set(best).size).toBe(best.length);
      reviews.forEach((r, i) => {
        const c = podium[i];
        expect(r.verdict.length).toBeGreaterThan(0);
        expect(r.pros.length).toBeLessThanOrEqual(3);
        expect(r.cons.length).toBeLessThanOrEqual(2);
        // Aucun symbole tapé ni majuscules espacées : la mise en forme passe par les icônes.
        for (const t of [...r.pros, ...r.cons]) expect(t).not.toMatch(/[✓✗→↗≈]/);
        for (const n of r.notes) {
          const v = quality(n.key, { model: c.model, config: c.config, total: c.total }, a, FIGE);
          // Une estimation ou une donnée absente n'est jamais chiffrée.
          if (v.value === null || v.coverage === "estimation") expect(n.value).toBeNull();
          else expect(n.value).toBe(Math.round(v.value * 10));
        }
      });
    });
  }

  it("ne dit pas « grosse autonomie » sans mesure de l'étiquette énergie", () => {
    const a = answers("budget=1000&usage=intensif&usages=jeux&prio=jeux,fluidite,autonomie");
    const podium = topChoices(a, catalogueFige(), FIGE);
    reviewChoices(podium, a, FIGE).forEach((r, i) => {
      const measured = typeof podium[i].model.measured.autonomy_h === "number";
      if (!measured) expect(r.pros.join(" ")).not.toMatch(/autonomie : \d/);
    });
  });

  it("ne reproche pas à un pliable d'être large ou lourd à une main", () => {
    const a = answers("budget=2500&taille=pliable&prio=photo,autonomie");
    const podium = topChoices(a, catalogueFige(), FIGE);
    expect(podium.length).toBeGreaterThan(0);
    for (const r of reviewChoices(podium, a, FIGE)) expect(r.cons.join(" ")).not.toMatch(/main|Lourd|Large|Grand format/);
  });
});

describe("cohérence des notes et des avis", () => {
  const a = answers("budget=1200&prio=photo&taille=grand");
  const base = topChoices(a, catalogueFige(), FIGE)[0];
  const sources = ["A", "B"].map(source => ({ source, url: source, level: "tres_bon" as const }));
  const avis = { verdict: "tres_bon" as const, count: 2, sources };
  const model = { ...base.model, form_factor: null, reviews: { photo: avis, autonomie: avis },
    measured: { autonomy_h: 40 }, specs: { screen_in: 6.77, width_mm: 74.92, weight_g: 179,
      optical_zoom: 1, cameras: "50 Mpx principal", ois: true, chip_tier: 3 } };
  const c = { ...base, model, total: 300 };
  it("explique le compromis du Realme 14 Pro et respecte le poids du zoom", () => {
    const [r] = reviewChoices([c], a, FIGE);
    expect(r.notes[0].value).toBe(5);
    expect(r.photoContext).toMatch(/téléobjectif/);
    expect(r.pros.join(" ")).not.toMatch(/photo|autonomie/i);
    const [zoom] = reviewChoices([c], { ...a, preferZoom: true }, FIGE);
    expect(zoom.notes[0]).toMatchObject({ label: "Photo (zoom)", value: 4 });
  });
  it("distingue grand écran, poids et priorité à une main", () => {
    const phone = { ...c, model: { ...model, measured: {}, reviews: {}, specs: { screen_in: 6.9, width_mm: 79, weight_g: 220 } } };
    expect(reviewChoices([phone], a, FIGE)[0].cons.join(" ")).toMatch(/Ses 220 g/);
    expect(reviewChoices([phone], { ...a, priorities: ["une_main"] }, FIGE)[0].cons.join(" ")).toMatch(/fatiguer la main/);
    phone.model.specs.weight_g = 180;
    expect(reviewChoices([phone], a, FIGE)[0].cons.join(" ")).not.toMatch(/Large|Grand format|main/);
  });
  it("ne proclame pas un gagnant face à une mesure absente", () => {
    const good = { ...c, model: { ...model, measured: { autonomy_h: 80 } } };
    const unknown = { ...c, model: { ...model, measured: {} } };
    expect(reviewChoices([good, unknown], { ...a, priorities: ["autonomie"] }, FIGE)[0].verdict).not.toMatch(/endurant/);
  });
});
