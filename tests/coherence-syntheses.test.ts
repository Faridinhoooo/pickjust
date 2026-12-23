import { describe, expect, it } from "vitest";
import { summary, type DuelPhone } from "../src/lib/duelSummary";
import { decisiveSentence, quality, whyOneLiner, type Answers, type Entry } from "../src/lib/engine";
import { model, offer, TODAY } from "./fixtures";
import type { PressReviews } from "../src/lib/reviews";

const answers: Answers = { budget: 500, priorities: ["photo", "video", "fluidite"], conditions: ["neuf"], os: "any" };
const config = { id: "test-128", storage_gb: 128, ram_gb: 6, offers: [offer({ id: "test", price: 250 })] };
const reviews: PressReviews = { photo: { verdict: "correct", count: 2, sources: [
  { source: "Test A", url: "https://example.test/a", level: "correct" },
  { source: "Test B", url: "https://example.test/b", level: "correct" },
] } };
function entry(specs: Record<string, unknown>, measured: Record<string, unknown> = {}, hasReview = true): Entry {
  return { model: model({ id: "fictif", configs: [config], specs, measured, reviews: hasReview ? reviews : {} }), config, offer: config.offers[0], total: 250 };
}
function duel(id: string, name: string, release: string, specs: Record<string, unknown>): DuelPhone {
  return { id, name, release, specs, months: null, reviews: {}, price: null, storage: null, condition: null };
}

describe("Synthèse du duel et prise en main", () => {
  const compact = duel("apple-iphone-12-mini", "iPhone 12 mini", "2020-11", { weight_g: 133, width_mm: 64.2, chip_score: 55 });
  const recent = duel("apple-iphone-17", "iPhone 17", "2025-09", { weight_g: 177, width_mm: 71.5, chip_score: 92, refresh_hz: 120 });
  it("n'oublie pas les 44 g gagnés même face à un téléphone plus puissant", () => {
    const r = summary(compact, recent, "general", false);
    expect(r.rows.find(row => row.key === "une_main")?.win).toBe("iPhone 12 mini");
    expect(r.advice).toContain("44 g de moins");
    expect(r.advice).not.toContain("iPhone 12 mini n’a pas d’avantage net");
    expect(r.gains.a.join(" ")).toContain("format plus compact et léger");
    expect(summary(recent, compact, "general", false).gains.b.join(" ")).toContain("44 g de moins");
  });
  it("ne déclare pas de gagnant ergonomique quand largeur et poids se contredisent", () => {
    const wider = { ...compact, specs: { ...compact.specs, width_mm: 80 } };
    expect(summary(wider, recent, "general", false).gains.a.join(" ")).not.toMatch(/compact|léger|moins large/);
  });
  it("ne met pas en avant un écart de poids négligeable", () => {
    const close = { ...recent, specs: { ...recent.specs, width_mm: 65, weight_g: 140 } };
    expect(summary(compact, close, "general", false).gains.a.join(" ")).not.toMatch(/compact|léger|moins large/);
  });
});

describe("Explications photo cohérentes avec les données utilisées", () => {
  for (const [label, e, text] of [
    ["caractéristiques et tests", entry({ cameras: "50 Mpx principal", optical_zoom: 1, ois: false }), /caractéristiques disponibles et des avis/],
    ["tests sans données techniques comparables", entry({}), /Des avis photo sont disponibles, mais les caractéristiques nécessaires/],
    ["mesure directe", entry({}, { photo_dxomark: 150 }), /rendu photo mesuré par DXOMARK/],
    ["mesure du jumeau", entry({ video_dxomark_jumeau: 150, photo_dxomark_jumeau: 150 }), /modèle jumeau/],
    ["aucune donnée", entry({}, {}, false), /ne permettent pas de comparer/],
    ["caractéristiques seules", entry({ optical_zoom: 1, ois: false }, {}, false), /caractéristiques disponibles, sans avantage/],
  ] as const) {
    it(label, () => {
      const concise = whyOneLiner(e, answers, 0, TODAY);
      expect(concise).toMatch(text);
      expect(decisiveSentence("photo", e, answers, TODAY)).toBe(concise);
      expect(quality("photo", e, answers, TODAY).value === null).toBe(label === "tests sans données techniques comparables" || label === "aucune donnée");
    });
  }
  it("ne présente pas un score photo global comme une mesure de zoom", () => {
    const e = entry({}, { photo_dxomark: 150 });
    const requested = { ...answers, preferZoom: true };
    expect(decisiveSentence("photo", e, requested, TODAY)).not.toContain("DXOMARK");
    expect(whyOneLiner(e, requested, 0, TODAY)).toContain("caractéristiques nécessaires");
  });
});
