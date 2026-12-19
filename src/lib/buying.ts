import links from "../../data/sources/liens-boutiques.json";
import { DATED_RULES } from "./dated-prices";
import type { History, HistCondition } from "./price-history";
import { shopLinks } from "./shop-links";

export function directListing(id: string, gb?: number | null, condition?: string | null) {
  if (!gb || gb <= 0 || (condition && condition !== "neuf")) return null;
  const url = (links as Record<string, string>)[id + "-" + gb];
  if (!url) return null;
  if (/^https:\/\/www\.boulanger\.com\/ref\/\d+$/.test(url))
    return { url, label: "Voir la fiche sur Boulanger", direct: true };
  if (url.startsWith("https://www.cdiscount.com/telephonie/telephone-mobile/"))
    return { url, label: "Voir la fiche sur Cdiscount", direct: true };
  return null;
}

/** Un lien éditorial seul ne constitue jamais une offre, un prix ou une preuve de stock. */
export function buyingLink(id: string, brand: string, name: string, gb?: number | null, condition?: string | null) {
  const direct = directListing(id, gb, condition);
  if (direct) return direct;
  const options = shopLinks(brand, name, gb);
  const target = options.find(l => l.id === (condition === "reconditionne" ? "backmarket" : "google"))!;
  return { url: target.url, label: target.label, direct: false };
}

/** Repère sans attribution marchand. Jamais un prix de classement, de suivi ou de balisage produit. */
export function lastReference(history: History, configId: string, today: Date, condition?: string | null) {
  if (!configId || configId.endsWith("-0")) return null;
  const now = Date.parse(today.toISOString().slice(0, 10));
  const options: HistCondition[] = ["neuf", "reconditionne"];
  for (const kind of options) {
    if (condition && kind !== condition) continue;
    const series = history[configId]?.[kind];
    if (!series?.points.length) continue;
    const [day, amount] = series.points[series.points.length - 1];
    const age = (now - Date.parse(series.last)) / 86400000;
    if (Number.isFinite(age) && age >= 0 && age <= DATED_RULES.displayMaxDays && day <= series.last && Number.isFinite(amount) && amount > 0)
      return { amount, day: series.last, kind };
  }
  return null;
}
