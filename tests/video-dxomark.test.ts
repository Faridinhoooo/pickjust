// Note vidéo : la mesure DXOMARK prime ; l'équipement annoncé d'un modèle non testé ne vaut jamais les meilleurs mesurés.
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { quality, topChoices } from "../src/lib/engine";
import { untestedVideo } from "../src/lib/weights";
import { parseAnswers } from "../src/lib/answers";
import { FIGE, fictif } from "./fixtures/classement/profils";

const a = parseAnswers({ budget: "1500", prio: "video", usages: "video", os: "any" })!;
const top = { chip_score: 95, chip_tier: 5, refresh_hz: 120, optical_zoom: 3, ois: true, cameras: "50 Mpx principal, 50 Mpx ultra grand-angle, 50 Mpx téléobjectif", video: "4K à 120 i/s", front_video: "4K à 60 i/s" };
const mesure = (id: string, price: number, score: number) => { const m = fictif({ id, price, specs: top, autonomy_h: 60 }); m.measured.video_dxomark = score; return m; };
const q = (m: ReturnType<typeof fictif>) => quality("video", { model: m, config: m.configs[0] as never, total: m.minNew ?? null }, a, FIGE);

describe("note vidéo DXOMARK", () => {
  it("le meilleur équipement non testé reste sous les meilleurs modèles mesurés", () => {
    const nonTeste = fictif({ id: "fictif-non-teste", price: 600, specs: top, reviews: { video: { verdict: "tres_bon", sources: [] } } as never, autonomy_h: 60 });
    const reference = mesure("fictif-reference", 1400, 176);
    expect(q(reference).coverage).toBe("mesure");
    expect(q(nonTeste).value!).toBeLessThan(q(reference).value!);
    expect(topChoices(a, [nonTeste, reference, mesure("fictif-bon", 1200, 160)], FIGE)[0].model.id).toBe("fictif-reference");
  });

  it("un jumeau testé (même caméra) compte comme fiche, jamais comme mesure", () => {
    const m = fictif({ id: "fictif-jumeau", price: 1500, specs: { ...top, video_dxomark_jumeau: 172 } });
    expect(q(m)).toEqual({ value: (172 - 90) / 90, coverage: "fiche" });
  });

  it("la projection des modèles non testés est croissante et ne s'écrase pas à zéro", () => {
    const xs = [0.1, 0.3, 0.5, 0.7, 1].map(untestedVideo);
    for (let i = 1; i < xs.length; i++) expect(xs[i]).toBeGreaterThan(xs[i - 1]);
    expect(xs[0]).toBeGreaterThan(0);
    expect(xs[4]).toBeLessThan((176 - 90) / 90);
  });

  it("le relevé DXOMARK est cohérent : identifiants uniques, scores plausibles, lien vers dxomark.com", () => {
    const d = JSON.parse(fs.readFileSync("data/sources/dxomark.json", "utf8")) as { mesures: { model_id: string; video: number; url: string }[] };
    expect(new Set(d.mesures.map((m) => m.model_id)).size).toBe(d.mesures.length);
    for (const m of d.mesures) {
      expect(m.video).toBeGreaterThanOrEqual(60);
      expect(m.video).toBeLessThanOrEqual(180);
      expect(m.url).toMatch(/^https:\/\/www\.dxomark\.com\/(?:smartphones\/|[a-z0-9-]+-camera-test\/$)/);
    }
  });
});

describe("note photo DXOMARK", () => {
  const ap = parseAnswers({ budget: "600", prio: "photo", usages: "photo", os: "any" })!;
  const milieu = { chip_score: 70, chip_tier: 3, refresh_hz: 120, optical_zoom: 1, ois: true, cameras: "50 Mpx principal, 8 Mpx ultra grand-angle", video: "4K à 30 i/s" };
  const qp = (m: ReturnType<typeof fictif>, ans = ap) => quality("photo", { model: m, config: m.configs[0] as never, total: m.minNew ?? null }, ans, FIGE);

  it("un milieu de gamme mesuré à 141 points passe devant un équivalent non testé", () => {
    const mesureM = fictif({ id: "fictif-mesure", price: 300, specs: milieu }); mesureM.measured.photo_dxomark = 141;
    const nonTeste = fictif({ id: "fictif-non-teste-photo", price: 300, specs: milieu });
    expect(qp(mesureM)).toEqual({ value: (141 - 90) / 90, coverage: "mesure" });
    expect(qp(nonTeste).value!).toBeLessThan(qp(mesureM).value!);
  });

  it("préférence zoom : l'équipement reste la référence, la mesure globale ne tranche pas", () => {
    const m = fictif({ id: "fictif-zoom", price: 900, specs: { ...top, optical_zoom: 5 } }); m.measured.photo_dxomark = 120;
    const zoom = { ...ap, preferZoom: true };
    expect(qp(m, zoom).coverage).not.toBe("mesure");
  });
});
