import finishes from "./studio-finishes.json";

// Nuances indicatives du verre, distinctes des offres et des données techniques.
const palettes: Partial<Record<string,Record<string,string>>> = finishes;
export function studioFinishes(id:string) {
  return palettes[id];
}
