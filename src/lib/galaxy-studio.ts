// Repère vu de dos, en centièmes de largeur depuis le coin supérieur gauche.
// Estimations visuelles d'après les vues de catalogue, pas des cotes constructeur.
export type Disc = [x: number, y: number, radius: number];
export type Studio = {
  height: number; corner: number; finish: string; accent: string;
  optics: Disc[]; flash: Disc; laser?: Disc;
  plate?: [x: number, y: number, width: number, height: number];
  rounding?: number; inset?: [number,number,number,number];
  second?: [number,number,number,number];
  lowerPanel?: boolean; notch?: boolean; halo?: boolean; rearScreen?: boolean; innerRing?: boolean;
  graphite?: boolean; flip?: boolean;
};
export const studio: Partial<Record<string, Studio>> = {
  "samsung-galaxy-s25": {
    height: 208, corner: 12, finish: "#ff797d", accent: "#fcada0",
    optics: [[18,18,10],[18,41,10],[18,64,10]], flash: [38,29,3.2],
  },
  "samsung-galaxy-s25-ultra": {
    height: 209, corner: 6, finish: "#555658", accent: "#aa987e",
    optics: [[18,19,10],[18,42,10],[18,65,10],[40,42,6.8]],
    laser: [40,19,6.6], flash: [40,30.5,3.1],
  },
  "samsung-galaxy-s25-edge": {
    height: 210, corner: 10, finish: "#dce6f4", accent: "#8da2dc",
    plate: [6,6,27,64], optics: [[19.5,19,10],[19.5,43,10]], flash: [19.5,61,3.4],
  },
  "samsung-galaxy-a56-5g": {
    height: 210, corner: 11, finish: "#4b4d50", accent: "#83ba76",
    plate: [7,6,24,64], graphite: true,
    optics: [[19,18,9.3],[19,38,9.3],[19,58,9.3]], flash: [39,28,3.2],
  },
  "samsung-galaxy-z-flip7": {
    height: 221, corner: 9, finish: "#383842", accent: "#797383", flip: true,
    optics: [[14,14,7.3],[32,14,7.3]], flash: [47,14,2.4],
  },
};
