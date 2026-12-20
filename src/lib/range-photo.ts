/** Retire uniquement le fond blanc accessible depuis les bords de la photo.
 * Les zones blanches entourées (écran, flash, logos) restent intactes. */
export function clearPhotoEdges({ data, width, height }: Pick<ImageData, "data" | "width" | "height">) {
  const queue = new Uint32Array(width * height);
  let count = 0;
  function visit(pixel: number) {
    const i = pixel * 4;
    if (!data[i+3] || Math.min(data[i], data[i+1], data[i+2]) < 241) return;
    data[i+3] = 0;
    queue[count++] = pixel;
  }
  for (let x = 0; x < width; x++) {
    visit(x);
    visit((height-1)*width+x);
  }
  for (let y = 0; y < height; y++) {
    visit(y*width);
    visit((y+1)*width-1);
  }
  for (let head = 0; head < count; head++) {
    const i = queue[head];
    if (i % width) visit(i-1);
    if (i % width !== width-1) visit(i+1);
    if (i >= width) visit(i-width);
    if (i < width*(height-1)) visit(i+width);
  }
  return count;
}

/**
 * Bord du détourage : les pixels de transition entre le téléphone et le fond blanc restaient opaques et gris clair,
 * d'où un liseré blanc visible en mode nuit. Chaque pixel du bord reçoit une transparence partielle estimée
 * d'après la couleur intérieure voisine (pixel = couleur du téléphone mêlée de blanc), et sa couleur sans le blanc ;
 * les restes presque blancs et les points isolés deviennent transparents. Deux passes : le bord, puis le pixel suivant.
 * Un bord clair sur un téléphone clair (pas de contraste avec l'intérieur) est laissé tel quel.
 */
export function softenPhotoEdges({ data, width, height }: Pick<ImageData, "data" | "width" | "height">) {
  const alpha = (p: number) => data[p * 4 + 3];
  const low = (p: number) => Math.min(data[p * 4], data[p * 4 + 1], data[p * 4 + 2]);
  let changed = 0;
  for (let pass = 0; pass < 2; pass++) {
    const edits: [number, number, number, number, number][] = [];
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const p = y * width + x;
      if (alpha(p) < 255) continue;
      const near = [x > 0 ? p - 1 : -1, x < width - 1 ? p + 1 : -1, y > 0 ? p - width : -1, y < height - 1 ? p + width : -1];
      const open = near.filter((q) => q < 0 || alpha(q) === 0).length;
      if (!open) continue;
      if (open === 4) { edits.push([p, 0, 0, 0, 0]); continue; }
      const m = low(p);
      if (m >= 228) { edits.push([p, data[p * 4], data[p * 4 + 1], data[p * 4 + 2], 0]); continue; }
      // Couleur intérieure : moyenne des voisins opaques qui ne touchent pas le fond.
      let r = 0, g = 0, b = 0, n = 0;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        const xx = x + dx, yy = y + dy;
        if ((!dx && !dy) || xx < 1 || yy < 1 || xx >= width - 1 || yy >= height - 1) continue;
        const q = yy * width + xx;
        if (alpha(q) < 255 || !alpha(q - 1) || !alpha(q + 1) || !alpha(q - width) || !alpha(q + width)) continue;
        r += data[q * 4]; g += data[q * 4 + 1]; b += data[q * 4 + 2]; n++;
      }
      if (!n) continue;
      const inner = Math.min(r, g, b) / n;
      if (inner > m - 12) continue;
      const a = Math.min(1, Math.max(0, (255 - m) / (255 - inner)));
      const un = (c: number) => Math.round(Math.min(255, Math.max(0, a ? (c - (1 - a) * 255) / a : c)));
      edits.push([p, un(data[p * 4]), un(data[p * 4 + 1]), un(data[p * 4 + 2]), Math.round(a * 255)]);
    }
    for (const [p, r, g, b, a] of edits) { data[p * 4] = r; data[p * 4 + 1] = g; data[p * 4 + 2] = b; data[p * 4 + 3] = a; }
    changed += edits.length;
  }
  return changed;
}
