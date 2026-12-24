import { describe, expect, it } from "vitest";
import { addCompareModel, compareSelectionKey, type CompareMeta } from "../src/lib/compareMeta";
import { comparePickerResults } from "../src/lib/comparePicker";
import type { BrandAliasInfo } from "../src/lib/text";
import type { Visual } from "../src/lib/visual";

const visual: Visual = { type: "illustration", src: "/illustrations/smartphone-face.webp" };
const brands: BrandAliasInfo[] = [
  { id: "apple", name: "Apple", parent_id: null, aliases: [] },
  { id: "xiaomi", name: "Xiaomi", parent_id: null, aliases: [] },
  { id: "redmi", name: "Redmi", parent_id: "xiaomi", aliases: [] },
  { id: "poco", name: "POCO", parent_id: "xiaomi", aliases: ["pocco"] },
];
const models = [
  { id: "apple-iphone-duo", name: "iPhone Duo", brand_id: "apple", brand_name: "Apple", series_name: "iPhone", release_date: "2026-10" },
  { id: "apple-iphone-18", name: "iPhone 18", brand_id: "apple", brand_name: "Apple", series_name: "iPhone", release_date: "2026-09" },
  { id: "apple-iphone-18-pro", name: "iPhone 18 Pro", brand_id: "apple", brand_name: "Apple", series_name: "iPhone", release_date: "2026-09" },
  { id: "redmi-note-16", name: "Redmi Note 16", brand_id: "redmi", brand_name: "Redmi", series_name: "Note", release_date: "2025-01" },
  { id: "poco-f9", name: "POCO F9", brand_id: "poco", brand_name: "POCO", series_name: "F", release_date: "2026-04" },
];

describe("Recherche du deuxième smartphone dans le comparateur", () => {
  it("n'inclut jamais le modèle déjà sélectionné, même si son nom correspond", () => {
    expect(comparePickerResults(models, brands, ["apple-iphone-duo"], "iphone duo")).toEqual([]);
    expect(comparePickerResults(models, brands, ["apple-iphone-duo"], "").map(m => m.id)).not.toContain("apple-iphone-duo");
  });
  it("réutilise les alias et sous-marques, et place le modèle exact avant les variantes", () => {
    expect(comparePickerResults(models, brands, [], "pocco").map(m => m.id)).toEqual(["poco-f9"]);
    expect(comparePickerResults(models, brands, [], "xiaomi").map(m => m.id)).toEqual(["poco-f9", "redmi-note-16"]);
    expect(comparePickerResults(models, brands, [], "iPhone 18").map(m => m.id)).toEqual(["apple-iphone-18", "apple-iphone-18-pro"]);
  });
  it("renvoie les modèles récents sans recherche et aucun résultat quand le texte ne correspond pas", () => {
    expect(comparePickerResults(models, brands, [], "")[0].id).toBe("apple-iphone-duo");
    expect(comparePickerResults(models, brands, [], "zzzz")).toEqual([]);
  });
});

describe("Ajout direct d'un deuxième modèle", () => {
  const first = "apple-iphone-duo";
  const second = "apple-iphone-18";
  const meta: CompareMeta = {
    [first]: { name: "iPhone Duo", visual, variant: { storageGb: 512, condition: "reconditionne" } },
    [second]: { name: "iPhone 18", visual, variant: { storageGb: 128, condition: "neuf" } },
  };
  it("garde la variante exacte du premier et laisse le comparateur choisir la variante du second", () => {
    const added = addCompareModel([first], meta, second, "iPhone 18", visual)!;
    expect(added.ids).toEqual([first, second]);
    expect(added.meta[first]).toEqual(meta[first]);
    expect(added.meta[second]).toEqual({ name: "iPhone 18", visual });
    expect(added.ids.map(id => compareSelectionKey(id, added.meta[id].variant)).join(",")).toBe("apple-iphone-duo:512:reconditionne,apple-iphone-18");
    expect(meta[second].variant).toEqual({ storageGb: 128, condition: "neuf" });
  });
  it("ne retire ni ne duplique un modèle déjà sélectionné, et garde la limite de trois", () => {
    expect(addCompareModel([first], meta, first, "iPhone Duo", visual)).toBeNull();
    expect(addCompareModel([first, "a", "b"], meta, second, "iPhone 18", visual)).toBeNull();
    expect(addCompareModel([first, "a"], meta, second, "iPhone 18", visual)?.ids).toEqual([first, "a", second]);
  });
});
