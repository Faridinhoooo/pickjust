import { describe, expect, it } from "vitest";
import { catalogPrice, datedCatalogVariant, inPriceBand } from "../src/lib/catalog-price";
import { phoneVariantHref } from "../src/lib/compareMeta";

describe("Prix du catalogue", () => {
  it.each([[400,0],[400.01,1],[800,1],[800.01,2]])("classe %s € dans une seule gamme", (price, expected) => {
    const bands = [[0,400],[400,800],[800,Infinity]];
    expect(bands.map(([min,max])=>inPriceBand(price,min,max))).toEqual(bands.map((_,i)=>i===expected));
  });
  it("applique le budget au seul état choisi", () => {
    const m = {minNew: 599, minRefurb: 349};
    expect(inPriceBand(catalogPrice(m,"neuf"),0,400)).toBe(false);
    expect(inPriceBand(catalogPrice(m,"neuf"),400,800)).toBe(true);
    expect(inPriceBand(catalogPrice(m,"reconditionne"),0,400)).toBe(true);
    expect(catalogPrice(m)).toBe(349);
  });
  it("exclut une offre manquante même sans plafond", () => {
    expect(inPriceBand(catalogPrice({minNew:null,minRefurb:999},"neuf"),800,Infinity)).toBe(false);
  });
});

describe("Variante du prix daté au catalogue", () => {
  const m = { id: "apple-iphone-12-mini", storages: [64, 128, 256] };
  it("ouvre la variante 128 Go liée au relevé, et non le 64 Go par défaut", () => {
    const dated = { configId: "apple-iphone-12-mini-128", condition: "reconditionne" } as const;
    const v = datedCatalogVariant({ ...m, dated });
    expect(v).toEqual({ storageGb: 128, condition: "reconditionne" });
    expect(phoneVariantHref(m.id, v)).toBe("/telephone/apple-iphone-12-mini?go=128&etat=reconditionne");
  });
  it("ne déduit aucune capacité d'un relevé dont la configuration n'est pas reconnue", () => {
    expect(datedCatalogVariant({ ...m })).toBeUndefined();
    expect(datedCatalogVariant({ ...m, dated: { configId: "apple-iphone-12-mini-1024", condition: "reconditionne" } })).toBeUndefined();
    expect(datedCatalogVariant({ ...m, storages: [0], dated: { configId: "apple-iphone-12-mini-0", condition: "neuf" } })).toBeUndefined();
    expect(datedCatalogVariant({ ...m, dated: { configId: "other-128", condition: "neuf" } })).toBeUndefined();
  });
});
