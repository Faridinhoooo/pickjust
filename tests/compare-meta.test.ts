import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { repairCompareMeta } from "../src/lib/compareMeta";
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
