import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { compareSelectionKey, phoneVariantHref, repairCompareMeta, validCompareVariant, type CompareVariant } from "../src/lib/compareMeta";
import { cardVisual } from "../src/lib/visual";

const id="xiaomi-18-pro", visual=cardVisual([], "classique", "xiaomi", id);
describe("Miniature de comparaison depuis la fiche",()=>{
  it("utilise le visuel local du modèle exact même lorsque la galerie n'a pas de photo",()=>{
    expect(visual.src).toEqual("/illustrations/studio/xiaomi-18-pro.webp");
    expect(existsSync(`public${visual.src}`)).toBe(true);
  });
  it("répare une sélection ancienne sans vignette, sans toucher à une autre sélection",()=>{
    const meta={ [id]: { name:"Xiaomi 18 Pro" }, other:{name:"Autre"} };
    expect(repairCompareMeta([id,"other"],meta,id,"Xiaomi 18 Pro",visual)).toEqual({[id]:{name:"Xiaomi 18 Pro",visual},other:meta.other});
  });
  it("ne modifie ni une sélection déjà illustrée ni un modèle non sélectionné",()=>{
    expect(repairCompareMeta([id],{[id]:{name:"Xiaomi 18 Pro",visual}},id,"Xiaomi 18 Pro",visual)).toBeNull();
    expect(repairCompareMeta([],{},id,"Xiaomi 18 Pro",visual)).toBeNull();
  });
});

describe("Variante du panier de comparaison", () => {
  it("encode la capacité et l'état exacts dans les liens existants du comparateur et de la fiche", () => {
    const variant = { storageGb: 512, condition: "neuf" } as const;
    expect(compareSelectionKey("apple-iphone-18-pro", variant)).toBe("apple-iphone-18-pro:512:neuf");
    expect(phoneVariantHref("apple-iphone-18-pro", variant)).toBe("/telephone/apple-iphone-18-pro?go=512&etat=neuf");
    expect(compareSelectionKey(id, { storageGb: 1024 })).toBe(`${id}:1024`);
  });
  it("conserve l'ancien panier de modèles et n'invente pas de capacité pour un prix de départ", () => {
    expect(compareSelectionKey(id)).toBe(id);
    expect(phoneVariantHref(id)).toBe(`/telephone/${id}`);
    expect(compareSelectionKey(id, { storageGb: 0 })).toBe(id);
    expect(phoneVariantHref(id, { storageGb: NaN })).toBe(`/telephone/${id}`);
    expect(validCompareVariant({ storageGb: 256, condition: "occasion" } as unknown as CompareVariant)).toEqual({ storageGb: 256 });
  });
  it("la réparation d'une ancienne vignette ne change pas la variante choisie", () => {
    const variant = { storageGb: 512, condition: "neuf" } as const;
    const meta = { [id]: { name: "Xiaomi 18 Pro", variant }, other: { name: "Autre" } };
    expect(repairCompareMeta([id, "other"], meta, id, "Xiaomi 18 Pro", visual)).toEqual({ [id]: { name: "Xiaomi 18 Pro", variant, visual }, other: meta.other });
    expect(repairCompareMeta([id], { [id]: { name: "Xiaomi 18 Pro", variant, visual } }, id, "Xiaomi 18 Pro", visual)).toBeNull();
  });
});
