import { details } from "../src/lib/studio-details";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import models from "../src/lib/studio-models.json";
import { cameraLayout } from "../src/lib/camera-layout";
import { phoneShape } from "../src/lib/phone-shape";
import { lensCount, phoneStudio } from "../src/lib/phone-studio";
import { cardVisual, detailIllustration } from "../src/lib/visual";

describe("Illustrations du catalogue", () => {
  it("préfère la photo détourée et garde une illustration locale par référence", () => {
    const source={url:"https://example.org/studio.jpg",quality:"detoure",thumb_url:null};
    for (const id of models) {
      const expected="/illustrations/studio/"+id+".webp";
      const photo=cardVisual(source,null,null,id);
      expect(photo).toMatchObject({type:"photo",src:source.url,fallback:expected});
      expect(cardVisual(null,null,null,id)).toMatchObject({type:"illustration",src:expected});
      expect(readFileSync("public"+expected).toString("ascii",8,12)).toBe("WEBP");
    }
  });
  it("réserve les images haute définition aux fiches et conserve le repli SVG", () => {
    for (const id of models) {
      const path = detailIllustration(null,null,id);
      expect(path).toBe("/illustrations/studio/detail/"+id+".webp");
      expect(readFileSync("public"+path).toString("ascii",8,12)).toBe("WEBP");
    }
    expect(detailIllustration("clapet",null,"inconnu")).toMatch(/\.svg$/);
  });
  it("utilise les dispositions revues même si la fiche ne précise pas les objectifs",()=>{
    for (const [id,layout] of Object.entries(details)) {
      expect(models).toContain(id);
      expect(layout,id).toBeDefined();
      const shape=phoneShape(id,cameraLayout(id));
      expect(phoneStudio(shape,1,null),id).toMatchObject(layout!);
    }
    expect(details["google-pixel-9-pro-fold"]?.second).toBeDefined();
    expect(details["apple-iphone-17-pro"]?.lowerPanel).toBe(true);
    expect(details["oppo-reno15"]?.flash).not.toEqual(details["oppo-reno16"]?.flash);
  });
  it("conserve un repli pour une nouvelle référence sans rendu",()=>{
    expect(cardVisual(null,"classique","test","test-inconnu").src).toContain("/fonds/");
  });
  it("garde les objectifs, le flash et le télémètre séparés sur chaque profil",()=>{
    for (const id of models) {
      const shape=phoneShape(id,cameraLayout(id));
      const d=phoneStudio(shape,lensCount(shape,null),null);
      const parts=[...d.optics,d.flash,...(d.laser?[d.laser]:[])];
      parts.forEach(([x,y,r],i)=>{
        expect(Math.min(x,100-x,y,d.height-y),id).toBeGreaterThanOrEqual(r);
        for(const [a,b,s] of parts.slice(i+1)) {
          expect(Math.hypot(x-a,y-b),id).toBeGreaterThanOrEqual(r+s);
        }
      });
    }
  });
});
