import { EBAY_MAX_AGE_MS, mayDisplayEbay } from "./ebay-freshness";

/** Projection minimale autorisée à l'affichage public, jamais une offre du moteur. */
export interface EbayListing {
  id: string;
  source: "ebay-fr";
  configId: string;
  storageGb: number;
  condition: "neuf" | "reconditionne" | "occasion";
  price: number;
  shipping: number | null;
  mandatoryFees: number | null;
  checked_at: string;
  available: boolean;
  stock: "en_stock" | "rupture" | "inconnu";
  currency: "EUR";
  url: string;
}
export interface EbayListingProvider {
  /** Stockage privé approuvé : jamais un appel Browse déclenché par un visiteur. */
  read(configId: string): Promise<unknown>;
}
export const EBAY_LISTING_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0, must-revalidate",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
} as const;
const isRecord = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);
const positiveAmount = (x: unknown): x is number => typeof x === "number" && Number.isFinite(x) && x > 0 && x < 10000;
const fee = (x: unknown): x is number | null => x === null || (typeof x === "number" && Number.isFinite(x) && x >= 0 && x < 10000);
const validIso = (x: unknown): x is string => typeof x === "string" && Number.isFinite(Date.parse(x)) && new Date(x).toISOString() === x;

/** Liens de fiche eBay France seulement; ne conserve ni traceur ni donnée de compte.
 * Le paramètre var, lorsqu'il existe, identifie la variante de l'annonce.
 */
export function publicEbayItemUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || !["www.ebay.fr", "ebay.fr"].includes(url.hostname)
      || url.username || url.password || url.port) return null;
    const match = url.pathname.match(/^\/itm\/(?:[^/]+\/)?(\d{9,16})\/?$/);
    if (!match) return null;
    const vars = url.searchParams.getAll("var");
    if (vars.length > 1 || (vars.length === 1 && !/^\d{1,16}$/.test(vars[0]))) return null;
    return "https://www.ebay.fr/itm/" + match[1] + (vars.length ? "?var=" + vars[0] : "");
  } catch { return null; }
}

export function selectPublicEbayListings(raw: unknown, configId: string, storageGb: number, now: Date, permission: boolean): EbayListing[] {
  if (!permission || !Array.isArray(raw) || !Number.isInteger(storageGb) || storageGb <= 0) return [];
  // Conserver d'abord le constat le plus récent par annonce. Une rupture ou donnée devenue
  // incertaine doit invalider le précédent prix, même si ce prix est encore dans les 6 heures.
  const evidence = new Map<string, Record<string, unknown> & { checked_at: string }>();
  for (const x of raw.slice(0, 100)) {
    if (!isRecord(x) || x.source !== "ebay-fr" || x.configId !== configId || x.storageGb !== storageGb
      || typeof x.id !== "string" || !/^[a-zA-Z0-9|:_-]{1,128}$/.test(x.id) || !validIso(x.checked_at)
      || Date.parse(x.checked_at) > now.getTime()) continue;
    const prev = evidence.get(x.id);
    // À date égale, une contradiction ferme l'affichage par prudence.
    if (!prev || x.checked_at > prev.checked_at || x.checked_at === prev.checked_at) {
      if (prev && x.checked_at === prev.checked_at) {
        const relevant = ["condition", "currency", "price", "shipping", "mandatoryFees", "available", "stock", "url"];
        if (relevant.some(k => prev[k] !== x[k])) evidence.set(x.id, { ...prev, available: false, stock: "rupture" });
      } else evidence.set(x.id, { ...x, checked_at: x.checked_at });
    }
  }
  const selected = new Map<string, EbayListing>();
  for (const x of evidence.values()) {
    if ((x.condition !== "neuf" && x.condition !== "reconditionne" && x.condition !== "occasion")
      || x.currency !== "EUR" || !positiveAmount(x.price) || !fee(x.shipping) || !fee(x.mandatoryFees)
      || x.available !== true || x.stock !== "en_stock") continue;
    const listing: EbayListing = {
      id: String(x.id), source: "ebay-fr", configId, storageGb, condition: x.condition,
      price: x.price, shipping: x.shipping, mandatoryFees: x.mandatoryFees, checked_at: x.checked_at,
      available: true, stock: "en_stock", currency: "EUR", url: publicEbayItemUrl(x.url) ?? "",
    };
    if (!listing.url || !mayDisplayEbay(listing, now, permission)) continue;
    const previous = selected.get(listing.url);
    if (!previous || listing.checked_at > previous.checked_at) selected.set(listing.url, listing);
  }
  return [...selected.values()].sort((a, b) => b.checked_at.localeCompare(a.checked_at) || a.id.localeCompare(b.id)).slice(0, 12);
}

export async function readPublicEbayListings(configId: string, storageGb: number, provider: EbayListingProvider | null, permission: boolean, clock = () => new Date()): Promise<EbayListing[]> {
  if (!permission || !provider) return [];
  try {
    const raw = await provider.read(configId);
    return selectPublicEbayListings(raw, configId, storageGb, clock(), permission);
  } catch { return []; }
}

export const ebayExpiryMs = (o: Pick<EbayListing, "checked_at">) => Date.parse(o.checked_at) + EBAY_MAX_AGE_MS;
