import { expect, it } from "vitest";
import { explainChoices } from "../src/lib/explain";
import { parseAnswers } from "../src/lib/answers";
import type { Choice, Answers, CandidateModel } from "../src/lib/engine";
import { summarize, type ReviewSource } from "../src/lib/reviews";
import { model, offer, support } from "./fixtures";
import reviews from "../data/sources/reviews.json";
// Regression fixtures: exact model IDs and published specs from the observed 369 € profiles,
// with synthetic offers and the observed score contributions. Not a current offer import.
const records = {
  "samsung-galaxy-s24-fe": {
    "id": "samsung-galaxy-s24-fe",
    "name": "Galaxy S24 FE",
    "brand_id": "samsung",
    "brand_name": "Samsung",
    "release_date": "2024-09-26",
    "specs": {
      "battery_mah": 4700,
      "cameras": "50 Mpx + 12 Mpx + 8 Mpx",
      "charge_w": 25,
      "chip": "Exynos 2400e",
      "chip_gaming": 80,
      "chip_score": 75,
      "chip_tier": 4,
      "ip": "IP68",
      "ltpo": false,
      "ois": true,
      "optical_zoom": 3,
      "peak_nits": 1900,
      "ppi": 385,
      "ram_gb": 8,
      "refresh_hz": 120,
      "screen_in": 6.7,
      "screen_tech": "Dynamic AMOLED 2X",
      "video": "8K à 30 i/s, 4K à 60 i/s",
      "weight_g": 213,
      "width_mm": 77.3
    },
    "measured": {
      "photo_dxomark": 136,
      "video_dxomark": 125
    },
    "security_end": "2031-10-31"
  },
  "google-pixel-8a": {
    "id": "google-pixel-8a",
    "name": "Pixel 8a",
    "brand_id": "google",
    "brand_name": "Google",
    "release_date": "2024-05",
    "specs": {
      "battery_mah": 4492,
      "cameras": "64 Mpx principal, 13 Mpx ultra grand-angle",
      "charge_w": 18,
      "chip": "Tensor G3",
      "chip_gaming": 68,
      "chip_score": 65,
      "chip_tier": 4,
      "ip": "IP67",
      "ltpo": false,
      "ois": true,
      "optical_zoom": 1,
      "peak_nits": 2000,
      "ppi": 431,
      "ram_gb": 8,
      "refresh_hz": 120,
      "screen_in": 6.1,
      "screen_tech": "OLED Actua",
      "video": "4K à 60 i/s",
      "weight_g": 188,
      "width_mm": 72.7
    },
    "measured": {
      "photo_dxomark": 141,
      "video_dxomark": 128
    },
    "security_end": "2031-05-01"
  },
  "google-pixel-8": {
    "id": "google-pixel-8",
    "name": "Pixel 8",
    "brand_id": "google",
    "brand_name": "Google",
    "release_date": "2023-10",
    "specs": {
      "battery_mah": 4575,
      "cameras": "50 Mpx principal, 12 Mpx ultra grand-angle",
      "charge_w": 27,
      "chip": "Tensor G3",
      "chip_gaming": 68,
      "chip_score": 65,
      "chip_tier": 4,
      "ip": "IP68",
      "ltpo": false,
      "ois": true,
      "optical_zoom": 1,
      "peak_nits": 2000,
      "ppi": 424,
      "ram_gb": 8,
      "refresh_hz": 120,
      "screen_in": 6.2,
      "screen_tech": "OLED Actua",
      "video": "4K à 60 i/s",
      "weight_g": 187,
      "width_mm": 70.8
    },
    "measured": {
      "photo_dxomark": 152,
      "video_dxomark": 148
    },
    "security_end": "2030-10-01"
  }
} as const;
type Id = keyof typeof records;
const TODAY = new Date("2026-12-26T00:57:53.656Z");
const base = { budget: "369", etat: "neuf,reconditionne,occasion", os: "any" };
function choice(id:Id, price:number, norms:Choice["norms"], contrib:Choice["contrib"], role:Choice["role"]):Choice {
  const {security_end, ...facts}=records[id];
  const config={id:id+"-128",storage_gb:128,ram_gb:8,offers:[]};
  const m:CandidateModel=model({...facts,specs:{...facts.specs},measured:{...facts.measured},configs:[config],
    support:support({security_end,security_end_precision:"jour",security_end_confirmed:1}),
    reviews:summarize(reviews.models[id] as ReviewSource[])});
  return {model:m,config,offer:offer({id:id+"-fixture",price,capacity_status:"confirmee",variant_check:"ok"}),shown:price,total:price,kind:"date",
    role,why:"fixture",norms,contrib,score:Object.values(contrib??{}).reduce((n,v)=>n+(v??0),0)};
}
const selected = (prio:string):Answers=>parseAnswers({...base,prio})!;
it("369 €, fluidité puis photo puis autonomie : le S24 FE en retrait photo ne prétend pas faire mieux hors critères",()=>{
  const answers=selected("fluidite,photo,autonomie");
  const a=choice("samsung-galaxy-s24-fe",359.98,{fluidite:.825,photo:.5111111111,autonomie:.3},{fluidite:.495,photo:.1533333333,autonomie:.03},"principal");
  const b=choice("google-pixel-8",325,{fluidite:.755,photo:.6888888889,autonomie:.1},{fluidite:.453,photo:.2066666667,autonomie:.01},"avantage");
  const ex=explainChoices([a,b],answers,TODAY);
  expect(ex.items[0].versus).toContain("En retrait sur la photo");
  expect(ex.items[0].others).not.toMatch(/photo|autonomie|puce|fluidit/i);
  expect(ex.items[1].others).not.toMatch(/autonomie|photo|puce|fluidit/i);
  expect(ex.items[0].others).not.toMatch(/meilleure vidéo/i); // DXOMARK 125 vs 148 : ne pas affirmer l’avantage contraire.
  expect(ex.items[0].others).toMatch(/mises à jour/i);
});
it("369 €, photo puis fluidité puis autonomie : exclut les gains autonomie à égalité et selfie photo",()=>{
  const answers=selected("photo,fluidite,autonomie");
  const a=choice("google-pixel-8",325,{photo:.6888888889,fluidite:.755,autonomie:.1},{photo:.4133333333,fluidite:.2265,autonomie:.01},"principal");
  const b=choice("google-pixel-8a",285,{photo:.5666666667,fluidite:.755,autonomie:.1},{photo:.34,fluidite:.2265,autonomie:.01},"piste");
  const ex=explainChoices([a,b],answers,TODAY);
  expect(ex.items[0].lead).toMatch(/DXOMARK/);
  expect(ex.items[0].others).not.toMatch(/autonomie|photo|selfie|puce|fluidit/i);
  expect(ex.items[1].others).not.toMatch(/autonomie|photo|selfie|puce|fluidit/i);
  expect(ex.items[0].others).toMatch(/meilleure note vidéo chez DXOMARK/);
});
it("ne pas qualifier le stockage demandé ou le suivi compté de « hors critères »",()=>{
  const answers={...selected("photo"),keepYears:4,minStorage:128};
  const a=choice("google-pixel-8",325,{photo:.6888888889},{photo:.4,duree:0.1},"principal");
  const b=choice("google-pixel-8a",285,{photo:.5666666667},{photo:.3,duree:0.1},"piste");
  b.config={...b.config,storage_gb:256};
  const ex=explainChoices([a,b],answers,TODAY);
  expect(ex.items[1].others ?? "").not.toMatch(/stockage|mises à jour|correctifs/i);
});
