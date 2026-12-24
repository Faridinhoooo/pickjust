import listings from "../data/sources/liens-boutiques.json";
import { describe, expect, it } from "vitest";
import { buyingLink, lastReference } from "../src/lib/buying";
import { shopLinks } from "../src/lib/shop-links";
import { toFeedRow } from "../scripts/feeds";
import { latestDated, type PriceObservation } from "../src/lib/dated-prices";
import type { History } from "../src/lib/price-history";

const now = new Date("2026-12-19T10:00:00Z");
describe("recherche d'une offre et référence historique", () => {
  it("résout chaque lien pour son état et sa capacité, sans redirection de recherche", () => {
    for (const [key, url] of Object.entries(listings)) {
      const match = /^(.+)-(\d+)(-reconditionne)?$/.exec(key)!;
      const link = buyingLink(match[1], "", "", Number(match[2]), match[3] ? "reconditionne" : "neuf");
      expect(link.direct).toBe(true);
      expect(link.url).toBe(url);
      expect(new URL(url).protocol).toBe("https:");
    }
  });
  it("associe un lien direct uniquement à la bonne capacité et au bon état", () => {
    const get = (gb: number, condition = "neuf") => buyingLink("nothing-phone-4b", "Nothing", "Nothing Phone (4b)", gb, condition);
    expect(get(128).direct).toBe(true);
    expect(get(256).direct).toBe(false);
    expect(get(128, "reconditionne").direct).toBe(false);
    expect(get(0).direct).toBe(false);
  });
  it("ouvre la fiche du vendeur tiers pour la seule variante référencée", () => {
    const get = (gb: number, condition?: string) => buyingLink("samsung-galaxy-s25-plus", "Samsung", "Galaxy S25+", gb, condition);
    expect(get(256).url).toBe("https://www.boulanger.com/ref/1217263");
    expect(get(256, "reconditionne").url).toBe("https://www.ldlc.com/fiche/PB00663107.html");
    expect(get(512).direct).toBe(false);
  });
  it("ne présente jamais une fiche reconditionnée comme du neuf", () => {
    const get = (condition?: string) => buyingLink("google-pixel-7", "Google", "Pixel 7", 128, condition);
    expect(get("neuf").direct).toBe(false);
    expect(get("reconditionne").direct).toBe(true);
    expect(get().label).toBe("Voir le reconditionné sur Electro Dépôt");
  });
  it("garde le bon état et écarte les données datées de plus de 30 jours", () => {
    const data: History = { "test-128": { neuf: { points: [["2026-11-18", 399]], last: "2026-11-19" } } };
    expect(lastReference(data, "test-128", now)?.amount).toBe(399);
    expect(lastReference(data, "test-128", now, "reconditionne")).toBeNull();
    expect(lastReference(data, "test-256", now)).toBeNull();
    expect(lastReference(data, "test-128", new Date("2026-12-20"))).toBeNull();
    expect(lastReference(data, "test-128", new Date("2026-11-17"))).toBeNull();
  });
  it("distingue le vendeur du marchand hébergeur et garde les frais inconnus", () => {
    const row = toFeedRow({ title: "Test", price: "359.99", link: "https://example.test/item", merchant_name: "Plateforme", seller: "Boutique", availability: "in stock", condition: "new" });
    expect(row?.seller).toBe("Boutique");
    expect(row?.platform).toBe("Plateforme");
    expect(row?.shipping).toBeNull();
    expect(row?.inStock).toBe(true);
  });
  it("ne ressuscite pas le vendeur précédent après un changement de prix sur la même URL", () => {
    const first: PriceObservation = { id: "a", modelId: "test", storageGb: 128, platform: "Place", seller: "A", condition: "neuf",
      url: "https://example.test/produit", country: "FR", currency: "EUR", price: 199, stock: "en_stock", shipping: 0, mandatoryFees: 0,
      offerType: "comptant", observedAt: "2026-12-10T00:00:00Z", importedAt: "2026-12-10T00:00:00Z", sourceId: "place", method: "manuel", proof: "test", variantCheck: "ok" };
    const next: PriceObservation = { ...first, id: "b", seller: "B", price: 230, observedAt: "2026-12-12T00:00:00Z" };
    const allowed = new Set(["place"]);
    expect(latestDated([next, first], now, allowed)?.seller).toBe("B");
    expect(latestDated([first, { ...next, stock: "rupture" }], now, allowed)).toBeNull();
  });
});

// Le bouton de secours réutilise la même recherche neutre, jamais une offre ou un prix.
describe("Recherche de prix externe idealo", () => {
  it.each([[256, "256 Go"], [512, "512 Go"], [1024, "1 To"]] as const)("préserve la capacité exacte %s", (gb, label) => {
    const link = shopLinks("Samsung", "Galaxy S23 Ultra", gb).find(l => l.id === "idealo")!;
    const url = new URL(link.url);
    expect(url.origin).toBe("https://www.idealo.fr");
    expect(url.pathname).toBe("/prechcat.html");
    expect(url.searchParams.get("q")).toBe(`Samsung Galaxy S23 Ultra ${label}`);
    expect([...url.searchParams.keys()]).toEqual(["q"]);
  });
  it("ne duplique pas la marque et n’invente pas une capacité inconnue", () => {
    const link = shopLinks("Google", "Google Pixel Fold", null).find(l => l.id === "idealo")!;
    expect(new URL(link.url).searchParams.get("q")).toBe("Google Pixel Fold");
  });
});
