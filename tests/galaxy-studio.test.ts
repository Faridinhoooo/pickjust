import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { studio } from "../src/lib/galaxy-studio";
import { illustrationFor, illustrationTint } from "../src/lib/visual";

describe("Aperçus et géométrie des Galaxy", () => {
  for (const [id, design] of Object.entries(studio)) {
    if (!design) continue;
    it(id, () => {
      const file = illustrationFor(null, "samsung", id);
      expect(file).toBe(`/illustrations/studio/${id}.webp`);
      expect(existsSync("public" + file)).toBe(true);
      expect(illustrationTint("samsung", id)).toBeUndefined();
      const parts = [...design.optics, design.flash];
      if (design.laser) parts.push(design.laser);
      parts.forEach(([x,y,r], i) => {
        expect(Math.min(x,100-x,y,design.height/(design.flip ? 2 : 1)-y)).toBeGreaterThan(r);
        for (const [a,b,s] of parts.slice(i+1)) {
          expect(Math.hypot(x-a,y-b)).toBeGreaterThan(r+s);
        }
      });
    });
  }
});
