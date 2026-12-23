import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { approvedReview } from "../src/lib/approvedReviews";

// Une recommandation comparant deux appareils doit rester compréhensible
// indépendamment du titre de la fiche. Éviter les références raccourcies
// qui ont fait croire que le 13 standard offrait le zoom du 13 Pro.
const raw = readFileSync(new URL("../src/lib/approvedReviews.ts", import.meta.url), "utf8");
const ids = [...raw.matchAll(/^    "([a-z0-9-]+)",\n    \{/gm)].map((m) => m[1]);
// Majuscules intentionnelles : ne pas confondre « le plus », « la 4G »,
// « la 4K » ou une date avec une variante de téléphone.
const shorthand = /\b(?:[Ll]e|[Aa]u|[Dd]u|[Uu]n|[Ll]es|[Ll]’|[Ll]')\s*(?:\d{1,2}(?:[a-z]|\s+(?:Pro|Plus|Ultra|Max|mini))?|[SAG]\d{2}(?:\+|\s+(?:Ultra|Plus|FE|Power))?|[FX]\d\s+(?:Pro|Ultra)|Pro(?: Max)?|Plus|Ultra|Max|XL|FE|FS|Flip\s*\d|Fold\s*\d|Reno\s*\d|Note\s*\d|GT\s*\d|Edge\s*\d|Razr\s*\d)\b(?!\s*(?:%|€|Go|GB|To|TB|Mpx|MP|W|Hz|h\b|min|mois|jours?|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|heures?|ans?))/u;

describe("clarté des conseils éditoriaux", () => {
  it("repère une référence ambiguë, sans confondre les dates et les formats réseau", () => {
    for (const text of ["Choisis-le plutôt que le 13", "Compare au Pro", "Regarde le XL", "Compare au S23"]) expect(text).toMatch(shorthand);
    for (const text of ["Vérifie la 4G", "Le programme prend fin le 8 juillet", "Privilégie l’iPhone 13 Pro", "La charge la plus rapide"]) expect(text).not.toMatch(shorthand);
  });
  it("contrôle tous les conseils approuvés et leurs références abrégées", () => {
    expect(ids.length).toBeGreaterThanOrEqual(295);
    expect(new Set(ids).size).toBe(ids.length);
    const ambiguous = ids.flatMap((id) => {
      const advice = approvedReview(id)?.advice;
      expect(advice, id).toBeTruthy();
      const match = advice!.match(shorthand);
      return match ? [`${id}: ${match[0]}`] : [];
    });
    expect(ambiguous).toEqual([]);
  });
  it("désigne clairement le modèle qui dispose du zoom, de la macro et de l’écran fluide", () => {
    const advice = approvedReview("apple-iphone-13-pro")!.advice;
    expect(advice).toContain("Privilégie l’iPhone 13 Pro plutôt que l’iPhone 13 classique");
    expect(advice).toContain("photo macro");
    expect(advice).toContain("En reconditionné, vérifie l’état de la batterie");
  });
  it("distingue l’iPhone 16e de l’iPhone 16 et les variantes 4G/5G du Redmi", () => {
    expect(approvedReview("apple-iphone-16e")!.advice).toMatch(/iPhone 16e.*iPhone 16 classique/u);
    expect(approvedReview("redmi-note-15-pro")!.advice).toMatch(/Redmi Note 15 Pro 4G.*Redmi Note 15 Pro 5G/u);
  });
  it("ne confond pas le sens du changement de Galaxy S23 Ultra vers S24 Ultra", () => {
    expect(approvedReview("samsung-galaxy-s24-ultra")!.advice).toContain("Si tu possèdes déjà un Galaxy S23 Ultra, ne passe pas au Galaxy S24 Ultra uniquement dans l’espoir de gagner en autonomie");
  });
});
