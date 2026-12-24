import { describe, expect, it, vi } from "vitest";
import { EBAY_MAX_AGE_MS } from "../src/lib/ebay-freshness";
import { EBAY_LISTING_HEADERS, ebayExpiryMs, publicEbayItemUrl, readPublicEbayListings, selectPublicEbayListings, type EbayListing } from "../src/lib/ebay-listings";

const now = new Date("2026-12-24T12:00:00Z");
const base: EbayListing = {
  id: "fictif:123", source: "ebay-fr", configId: "fictif-128", storageGb: 128,
  condition: "neuf", currency: "EUR", price: 250, shipping: 10, mandatoryFees: null,
  checked_at: "2026-12-24T10:00:00.000Z", stock: "en_stock", available: true,
  url: "https://www.ebay.fr/itm/123456789012?var=12345678&nocache=fictif",
};
const select = (rows: unknown, permission = true) => selectPublicEbayListings(rows, "fictif-128", 128, now, permission);

describe("offres eBay isolées, stockage fictif", () => {
  it("projection minimale avec date originale, variante et frais; retire données étrangères", () => {
    const raw = [{ ...base, seller: "donnée-fictive", title: "donnée-fictive" }];
    expect(select(raw)).toEqual([{ ...base, url: "https://www.ebay.fr/itm/123456789012?var=12345678" }]);
    expect(raw[0].checked_at).toBe(base.checked_at);
    expect(ebayExpiryMs(base)).toBe(Date.parse(base.checked_at) + EBAY_MAX_AGE_MS);
  });
  it("rejette toute source/variante/devise/condition/stock/date non conformes", () => {
    for (const patch of [
      { source: "manuel" }, { configId: "fictif-256" }, { storageGb: 256 }, { currency: "USD" }, { condition: "autre" },
      { available: false }, { stock: "rupture" }, { stock: "inconnu" }, { price: 0 }, { shipping: -1 }, { mandatoryFees: NaN },
      { checked_at: new Date(now.getTime() - EBAY_MAX_AGE_MS).toISOString() },
      { checked_at: new Date(now.getTime() + 1).toISOString() }, { checked_at: "inconnue" },
      { url: "https://ebay.fr.example.test/itm/123456789012" },
    ]) expect(select([{ ...base, ...patch }])).toEqual([]);
  });
  it("une rupture récente ferme l'affichage, ne ressuscite pas l'ancien montant", () => {
    expect(select([base, { ...base, stock: "rupture", available: false, checked_at: "2026-12-24T11:00:00.000Z" }])).toEqual([]);
    expect(select([base, { ...base, price: 0, checked_at: "2026-12-24T11:00:00.000Z" }])).toEqual([]);
    expect(select([base, { ...base, stock: "rupture" }])).toEqual([]);
    expect(select([base, base])).toHaveLength(1);
    expect(select([{ ...base, checked_at: "2026-12-24T09:00:00.000Z", stock: "rupture" }, base])).toHaveLength(1);
  });
  it("ne transmet que des liens directs eBay France; préserve identifiant variante", () => {
    expect(publicEbayItemUrl(base.url)).toBe("https://www.ebay.fr/itm/123456789012?var=12345678");
    for (const url of ["https://www.ebay.fr@evil.test/itm/123456789012", "https://www.ebay.fr/redirect?url=evil.test",
      "http://www.ebay.fr/itm/123456789012", "https://www.ebay.fr/itm/123456789012?var=bad", "https://www.ebay.fr/itm/123456789012?var=1&var=2"])
      expect(publicEbayItemUrl(url)).toBeNull();
  });
  it("sans autorisation ou fournisseur, aucun appel de lecture", async () => {
    const provider = { read: vi.fn(async () => [base]) };
    expect(await readPublicEbayListings(base.configId, 128, provider, false)).toEqual([]);
    expect(await readPublicEbayListings(base.configId, 128, null, true)).toEqual([]);
    expect(provider.read).not.toHaveBeenCalled();
    expect(select([base], false)).toEqual([]);
  });
  it("un échec, un cache absent ou un relevé expirant pendant la lecture ne produit aucun prix", async () => {
    const fail = { read: vi.fn(async () => { throw new Error("Indisponible"); }) };
    expect(await readPublicEbayListings(base.configId, 128, fail, true, () => now)).toEqual([]);
    expect(await readPublicEbayListings(base.configId, 128, { read: async () => null }, true, () => now)).toEqual([]);
    expect(await readPublicEbayListings(base.configId, 128, { read: async () => [base] }, true,
      () => new Date(ebayExpiryMs(base)))).toEqual([]);
  });
  it("le fournisseur ne reçoit que l'identifiant de la capacité (pas d'informations utilisateur)", async () => {
    const provider = { read: vi.fn(async () => [base]) };
    expect(await readPublicEbayListings(base.configId, 128, provider, true, () => now)).toHaveLength(1);
    expect(provider.read).toHaveBeenCalledOnce();
    expect(provider.read).toHaveBeenCalledWith(base.configId);
    expect(Object.values(EBAY_LISTING_HEADERS).every(x => x.includes("no-store"))).toBe(true);
  });
});
