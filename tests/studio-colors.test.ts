import { expect, test } from "vitest";
import { GENERIC_SWATCHES, MIDNIGHT, studioPalette, swatches } from "../src/lib/colors";
import models from "../src/lib/studio-models.json";
import { appleFinishes } from "../src/lib/apple-finishes";
import { details } from "../src/lib/studio-details";
import finishes from "../src/lib/studio-finishes.json";
import { phoneStudio } from "../src/lib/phone-studio";
import { phoneShape, drawingGeometry } from "../src/lib/phone-shape";
import { cameraLayout } from "../src/lib/camera-layout";

test("Le verre Minuit remplace le noir générique uniquement sur les iPhone compatibles", () => {
  for (const model of ["se-2022", "13", "13-mini", "14", "14-plus"]) {
    expect(studioPalette("apple-iphone-"+model, GENERIC_SWATCHES, false)).toContainEqual({name:"Minuit", hex:MIDNIGHT,approx:true});
  }
  expect(studioPalette("apple-iphone-15", GENERIC_SWATCHES, false).map(s=>s.name)).toContain("Noir");
  expect(studioPalette("modele-sans-palette", GENERIC_SWATCHES, false)).toEqual(GENERIC_SWATCHES);
  expect(GENERIC_SWATCHES[0].name).toBe("Noir");
});

test("Les teintes du studio conservent les noms et l’ordre des finitions relevées", () => {
  const names = ["Noir", "Midnight", "Blanc"];
  const {list,official} = swatches(names);
  const palette = studioPalette("apple-iphone-13", list, official);
  expect(palette.map(s => s.name)).toEqual(names);
  expect(palette[0].hex).not.toEqual(palette[1].hex);
  expect(palette[2]).toEqual(list[2]);
});

test("Chaque iPhone a une miniature assortie à sa palette et des objectifs dans le bloc photo", () => {
  for (const id of models.filter(id=>id.startsWith("apple-iphone-"))) {
    const colors = appleFinishes(id);
    expect(colors,id).toBeDefined();
    const d = details[id]!;
    expect(d.finish,id).toBe(Object.values(colors!)[0]);
    const swatches = studioPalette(id, GENERIC_SWATCHES, false);
    expect(swatches.map(s=>s.name),id).toEqual(Object.keys(colors!));
    for (const {hex} of swatches) expect(hex,id).toMatch(/^#[a-f0-9]{6}$/i);
    if (!d.plate) continue;
    const [left,top,width,height] = d.plate;
    for (const [x,y,r] of d.optics) {
      expect(Math.min(x-left,y-top,left+width-x,top+height-y),id).toBeGreaterThanOrEqual(r-.001);
    }
  }
});

test("Le studio présente des nuances distinctes et une miniature assortie pour chaque palette",()=>{
  for (const [id,colors] of Object.entries(finishes)) {
    expect(models,id).toContain(id);
    const list = studioPalette(id,GENERIC_SWATCHES,false);
    expect(list.map(s=>s.name),id).toEqual(Object.keys(colors));
    expect(new Set(list.map(s=>s.hex)).size,id).toBe(list.length);
    for(const s of list) expect(s.hex,id).toMatch(/^#[a-f0-9]{6}$/i);
    const shape=phoneShape(id,cameraLayout(id));
    expect(phoneStudio(shape,2,null).finish,id).toBe(list[0].hex);
  }
});

test("Le TriFold utilise la largeur dépliée et le S26 FE conserve trois objectifs",()=>{
  const shape=(id:string)=>phoneShape(id,cameraLayout(id));
  expect(drawingGeometry(shape("samsung-galaxy-z-trifold"),{},"pliable")).toMatchObject({widthMm:214.1,heightMm:159.2});
  expect(phoneStudio(shape("samsung-galaxy-s26-fe"),3,null).optics).toHaveLength(3);
});
