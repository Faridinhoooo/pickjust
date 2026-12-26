import { travelGuides } from "@/lib/travel-guides";
import type { MetadataRoute } from "next";
import { allModels } from "@/lib/queries";
import { siteConfig } from "@/lib/site-config";
import { GUIDE_BUDGETS, GUIDE_RANGES } from "@/lib/budget-guide";
import { EDITORIAL_GUIDES, editorialGuideHref } from "@/lib/editorial-guides";
import { altPool } from "@/lib/alt-pool";
import { duelPairs, duelSlug } from "@/lib/insights";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig().url.replace(/\/$/, "");
  const now = new Date();
  const pages = ["", "/esim", ...travelGuides.map(g=>"/esim/"+g.slug), "/trouver", "/catalogue", "/catalogue/pliables", "/couverture", "/classement", "/a-propos", "/contact", "/mentions-legales", "/confidentialite"].map((p) => ({
    url: `${base}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.6,
  }));
  const models = allModels().map((m) => ({ url: `${base}/telephone/${m.id}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.8 }));
  // Pas de lastModified artificiellement renouvelé à chaque visite : la date de modification
  // significative d’un guide ne se déduit pas de l’heure de génération du sitemap.
  const guides = ["/meilleurs-smartphones", ...GUIDE_BUDGETS.map((b) => `/meilleurs-smartphones/${b}`), ...GUIDE_RANGES.map((r) => `/meilleurs-smartphones/${r.slug}`)].map((p) => ({
    url: `${base}${p}`, changeFrequency: "daily" as const, priority: 0.9,
  }));
  // Duels « X vs Y » : chaque modèle face à ses alternatives (pas toutes les paires possibles).
  const duels = duelPairs(altPool()).map(([a, b]) => ({ url: `${base}/duel/${duelSlug(a, b)}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.5 }));
  const advice = EDITORIAL_GUIDES.map(g => ({ url: `${base}${editorialGuideHref(g.slug)}`, changeFrequency:"weekly" as const, priority:0.7 }));
  return [...pages, ...guides, ...advice, ...models, ...duels];
}
