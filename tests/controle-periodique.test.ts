// Veille quotidienne des prix relevés à la main (scripts/prix/controle-periodique.ts). Données fictives.
import { describe, expect, it } from "vitest";
import { controlList, controlReport, isControlDay } from "../scripts/prix/controle-periodique";
import type { PriceObservation } from "../src/lib/dated-prices";

const obs = (p: Partial<PriceObservation>): PriceObservation => ({
  id: "x", modelId: "test-phone", storageGb: 128, condition: "neuf", seller: "Boutique test", platform: null, url: "https://exemple.test/a",
  country: "FR", currency: "EUR", price: 300, shipping: 0, mandatoryFees: 0, stock: "en_stock", offerType: "comptant",
  observedAt: "2026-12-01T10:00:00Z", importedAt: "2026-12-01T10:00:00Z", method: "manuel", sourceId: "manuel-test", proof: "test", variantCheck: "ok",
  ...p,
} as PriceObservation);

describe("contrôle périodique des prix manuels", () => {
  it("a lieu chaque jour, sans état", () => {
    const days = Array.from({ length: 60 }, (_, i) => new Date(Date.UTC(2027, 0, 1 + i, 6)));
    const hits = days.filter((d) => isControlDay(d));
    expect(hits.length).toBe(60);
    expect((hits[1].getTime() - hits[0].getTime()) / 864e5).toBe(1);
  });

  it("liste le dernier constat à partir de 48 heures, sources approuvées et relevés manuels seulement", () => {
    const today = new Date("2026-12-25T12:00:00Z");
    const list = controlList([
      obs({ id: "a1", observedAt: "2026-12-01T10:00:00Z" }),
      obs({ id: "a2", observedAt: "2026-12-24T10:00:00Z" }), // plus récent : 26 h, pas encore à renouveler
      obs({ id: "b", url: "https://exemple.test/b", observedAt: "2026-11-20T10:00:00Z" }),
      obs({ id: "c", url: "https://exemple.test/c", observedAt: "2026-12-04T10:00:00Z" }),
      obs({ id: "d", url: "https://exemple.test/d", sourceId: "non-approuvee", observedAt: "2026-11-01T10:00:00Z" }),
      obs({ id: "e", url: "https://exemple.test/e", method: "collecteur", observedAt: "2026-11-01T10:00:00Z" }),
    ], new Set(["manuel-test"]), today);
    expect(list.map((x) => [x.url.slice(-1), x.state])).toEqual([["c", "a_reverifier"], ["b", "hors_delai"]]);
    expect(controlReport(list, today)).toContain("Rien n'a été publié ni modifié");
  });

  it("alerte exactement à 48 h et signale l'échéance réelle dans les 24 h suivantes", () => {
    const today = new Date("2026-12-25T12:00:00Z");
    const approved = new Set(["manuel-test"]);
    const due = controlList([
      obs({ id: "fresh", url: "https://exemple.test/fresh", observedAt: "2026-12-23T12:00:00.001Z" }),
      obs({ id: "due", url: "https://exemple.test/due", observedAt: "2026-12-23T12:00:00.000Z", shipping: null }),
      obs({ id: "last", url: "https://exemple.test/last", observedAt: "2026-12-22T12:00:00.000Z" }),
      obs({ id: "expired", url: "https://exemple.test/expired", observedAt: "2026-12-22T11:59:59.999Z" }),
      obs({ id: "future", url: "https://exemple.test/future", observedAt: "2026-12-26T00:00:00.000Z" }),
    ], approved, today);
    expect(due.map(x => [x.url.split("/").pop(), x.state, x.incomplete, x.expiresAt])).toEqual([
      ["last", "avant_expiration", false, "2026-12-25T12:00:00.000Z"],
      ["due", "avant_expiration", true, "2026-12-26T12:00:00.000Z"],
      ["expired", "a_reverifier", false, "2026-12-25T11:59:59.999Z"],
    ]);
    expect(controlReport(due, today)).toContain("2026-12-26T12:00:00.000Z");
    expect(controlReport(due, today)).toContain("inconnus");
    expect(controlReport(due, today, 1)).toContain("Les 2 autres lignes");
  });

  it("ne duplique pas un relevé ancien remplacé par le registre ou le collecteur et ignore les ruptures confirmées", () => {
    const today = new Date("2026-12-25T12:00:00Z");
    const old = obs({ observedAt: "2026-12-01T10:00:00Z", sourceId: "manuel-electro-depot" });
    const approved = new Set(["manuel-electro-depot", "collector-test"]);
    const cases = [
      { ...old, id: "new", observedAt: "2026-12-24T10:00:00Z" },
      { ...old, id: "collector", observedAt: "2026-12-24T10:00:00Z", method: "collecteur" as const, sourceId: "collector-test" },
      { ...old, id: "rupture", observedAt: "2026-12-10T10:00:00Z", stock: "rupture" as const },
    ];
    for (const newer of cases) expect(controlList([newer], approved, today, 2, [old])).toEqual([]);
    expect(controlList([{ ...old, id: "newer", observedAt: "2026-12-20T10:00:00Z" }], approved, today, 2, [old])).toHaveLength(1);
  });

  it("borne le résumé du ticket mais conserve toutes les lignes dans le rapport complet", () => {
    const today = new Date("2026-12-25T12:00:00Z");
    const list = controlList(Array.from({ length: 75 }, (_, i) => obs({ id: String(i), url: "https://exemple.test/" + i + "a".repeat(1500) })), new Set(["manuel-test"]), today);
    expect(list).toHaveLength(75);
    expect(controlReport(list, today).length).toBeGreaterThan(65536);
    expect(controlReport(list, today, 60).length).toBeLessThan(51000);
    expect(controlReport(list, today, 60)).toContain("rapport complet");
  });
});
