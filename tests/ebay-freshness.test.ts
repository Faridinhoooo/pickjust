import { describe, expect, it } from "vitest";
import { EBAY_MAX_AGE_MS, isEbayContent, mayDisplayEbay } from "../src/lib/ebay-freshness";
const now = new Date("2026-12-23T12:00:00Z");
const base = { source: "ebay-fr", id: "listing-fictif", available: true, checked_at: new Date(now.getTime() - 3_600_000).toISOString(), stock: "en_stock" };
describe("eBay : données fictives, source isolée, vieillissement strict", () => {
  it("reconnaît la source, le préfixe et la plateforme", () => {
    expect(isEbayContent(base)).toBe(true);
    expect(isEbayContent({ id: "ebay:123" })).toBe(true);
    expect(isEbayContent({ platform: "eBay" })).toBe(true);
    expect(isEbayContent({ sourceId: "ebay-fr" })).toBe(true);
    expect(isEbayContent({ source: "manuel", id: "vendeur-fictif", platform: null })).toBe(false);
  });
  it("n'autorise pas un contenu eBay sans droits confirmés", () => expect(mayDisplayEbay(base, now, false)).toBe(false));
  it("autorise un constat frais avec accord et ne modifie pas sa date", () => {
    const saved = base.checked_at;
    expect(mayDisplayEbay(base, now, true)).toBe(true);
    expect(base.checked_at).toBe(saved);
  });
  it("rejette a la borne des 6 h, date future ou invalide", () => {
    for (const checked_at of [new Date(now.getTime() - EBAY_MAX_AGE_MS).toISOString(), new Date(now.getTime() + 1).toISOString(), "inconnue"])
      expect(mayDisplayEbay({ ...base, checked_at }, now, true)).toBe(false);
  });
  it("ne ressuscite pas une rupture et ne mélange pas d'autre source", () => {
    expect(mayDisplayEbay({ ...base, stock: "rupture" }, now, true)).toBe(false);
    expect(mayDisplayEbay({ ...base, available: false }, now, true)).toBe(false);
    expect(mayDisplayEbay({ ...base, source: "manuel" }, now, true)).toBe(false);
  });
});
