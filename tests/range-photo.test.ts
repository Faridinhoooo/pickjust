import sharp from "sharp";
import { studioWebp } from "../scripts/photos-webp";
import { expect, test } from "vitest";
import { clearPhotoEdges, softenPhotoEdges } from "../src/lib/range-photo";

test("le détourage conserve le blanc intérieur et les bords du téléphone", () => {
  const data = new Uint8ClampedArray(5*5*4).fill(255);
  for (const i of [6,7,8,11,13,16,17,18]) data[i*4] = 210;
  expect(clearPhotoEdges({width:5,height:5,data})).toBe(16);
  expect(data[3]).toBe(0);
  expect(data[12*4+3]).toBe(255);
  expect(data[11*4+3]).toBe(255);
});

test.each(["s", "l"] as const)("la photo WebP %s garde un fond transparent et un écran blanc", async size => {
  const input = Buffer.from('<svg width="600" height="800"><rect width="600" height="800" fill="white"/><rect x="130" y="50" width="340" height="700" fill="white" stroke="black" stroke-width="20"/></svg>');
  const { data, info } = await sharp(await studioWebp(input, size)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  expect(info.height).toBe(size === "s" ? 480 : 800);
  expect(data[3]).toBe(0);
  expect(data[(info.height/2*info.width + info.width/2)*4+3]).toBe(255);
});

test("le bord du détourage ne laisse pas de liseré blanc autour d'un téléphone sombre", () => {
  // Téléphone noir de 5 px au centre d'une image de 9 px, entouré d'un pixel gris clair de transition.
  const w = 9, h = 9, data = new Uint8ClampedArray(w*h*4).fill(255);
  const set = (x: number, y: number, v: number) => { const i = (y*w+x)*4; data[i] = data[i+1] = data[i+2] = v; };
  for (let y = 1; y < 8; y++) for (let x = 1; x < 8; x++) set(x, y, 200);
  for (let y = 2; y < 7; y++) for (let x = 2; x < 7; x++) set(x, y, 20);
  set(0, 4, 235); data[(4*w)*4+3] = 255; // point presque blanc isolé
  clearPhotoEdges({ width: w, height: h, data });
  softenPhotoEdges({ width: w, height: h, data });
  const at = (x: number, y: number) => [data[(y*w+x)*4], data[(y*w+x)*4+3]];
  expect(at(1, 4)[1]).toBeLessThan(255);   // bord devenu semi-transparent
  expect(at(1, 4)[0]).toBeLessThan(60);    // et sombre, sans le blanc mêlé
  expect(at(4, 4)).toEqual([20, 255]);      // intérieur intact
});
