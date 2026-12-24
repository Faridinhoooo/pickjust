import { describe, expect, it } from "vitest";
import { summary, type DuelPhone } from "../src/lib/duelSummary";
import { evidence } from "../src/lib/duelEvidence";

function phone(id: string, name: string): DuelPhone {
  return { id, name, release:"2026-09", specs: { video:"4K à 60 i/s" }, months:null, price:null, storage:null, condition:null, reviews:{}, evidence:evidence(id,null) };
}
const pro = phone("apple-iphone-18-pro", "iPhone 18 Pro");
const pixel = phone("google-pixel-11-pro", "Pixel 11 Pro");
const max = phone("apple-iphone-18-pro-max", "iPhone 18 Pro Max");
const xl = phone("google-pixel-11-pro-xl", "Pixel 11 Pro XL");

describe("préférence vidéo d'une paire exacte, distincte du score", () => {
  it("rend les scores proches et conseille le 18 Pro d'après des essais précis, dans les deux sens", () => {
    for (const [a,b] of [[pro,pixel],[pixel,pro]]) {
      const result = summary(a,b,"video",false);
      expect(result.advice).toContain("préférence va à l’iPhone 18 Pro");
      expect(result.advice).toContain("150 contre 149");
      expect(result.advice).toContain("Tweakers");
      expect(result.rows.find(row=>row.key==="video")).toMatchObject({label:"Très proches",win:""});
      const note=result.headToHead.find(note=>note.topic==="video");
      expect(note?.links).toContain("https://www.phonearena.com/reviews/iphone-18-pro-vs-pixel-11-pro_id8028");
      expect(note?.links.some(url=>url.includes("tweakers.net"))).toBe(true);
      expect(summary(a,b,"general",false).rows.map(r=>r.body).join(" ")).not.toContain("Aucun test ne montre");
      expect(summary(a,b,"photo",false).advice).not.toContain("Tweakers");
    }
  });
  it("ne transpose pas le duel des grands modèles à une autre taille", () => {
    for (const [a,b] of [[max,xl],[xl,max]]) {
      const result=summary(a,b,"video",false);
      expect(result.advice).toContain("préférence va à l’iPhone 18 Pro Max");
      expect(result.advice).toContain("GSMArena");
      expect(result.advice).not.toContain("Tweakers");
    }
    for (const [a,b] of [[pro,xl],[max,pixel]]) {
      const result=summary(a,b,"video",false);
      expect(result.headToHead.some(note=>note.topic==="video")).toBe(false);
      expect(result.advice).not.toMatch(/Tweakers|GSMArena/);
    }
  });
  it("ne substitue pas la préférence au score si un écart net est mesuré ultérieurement", () => {
    const changed = {...pixel,evidence:{...pixel.evidence!,scores:[163,165,23,28,79,22,21]}};
    expect(summary(pro,changed,"video",false).advice).not.toContain("préférence va à l’iPhone");
  });
});
