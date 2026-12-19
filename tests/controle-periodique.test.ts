// Contrôle des prix relevés à la main, tous les 20 jours (scripts/prix/controle-periodique.ts). Données fictives.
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
  it("a lieu un jour sur 20, sans état", () => {
    const days = Array.from({ length: 60 }, (_, i) => new Date(Date.UTC(2027, 0, 1 + i, 6)));
    const hits = days.filter((d) => isControlDay(d));
    expect(hits.length).toBe(3);
    expect((hits[1].getTime() - hits[0].getTime()) / 864e5).toBe(20);
  });

  it("liste le dernier constat de chaque offre à partir de 20 jours, sources approuvées et relevés manuels seulement", () => {
    const today = new Date("2026-12-25T12:00:00Z");
    const list = controlList([
      obs({ id: "a1", observedAt: "2026-12-01T10:00:00Z" }),
      obs({ id: "a2", observedAt: "2026-12-20T10:00:00Z" }), // plus récent : l'offre n'a que 5 jours
      obs({ id: "b", url: "https://exemple.test/b", observedAt: "2026-11-20T10:00:00Z" }),
      obs({ id: "c", url: "https://exemple.test/c", observedAt: "2026-12-04T10:00:00Z" }),
      obs({ id: "d", url: "https://exemple.test/d", sourceId: "non-approuvee", observedAt: "2026-11-01T10:00:00Z" }),
      obs({ id: "e", url: "https://exemple.test/e", method: "collecteur", observedAt: "2026-11-01T10:00:00Z" }),
    ], new Set(["manuel-test"]), today);
    expect(list.map((x) => [x.url.slice(-1), x.state])).toEqual([["b", "hors_delai"], ["c", "a_reverifier"]]);
    expect(controlReport(list, today)).toContain("Rien n'a été publié ni modifié");
  });
});
