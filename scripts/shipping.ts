// Conditions de livraison publiées par les boutiques officielles (data/sources/shipping-policies.json).
// Une offre dont la livraison est inconnue devient « livraison gratuite » seulement si la boutique est le vendeur
// et si le prix atteint le seuil publié ; le coût total livré devient alors connu. Sinon rien ne change.
import type { PriceObservation } from "../src/lib/dated-prices";
import fs from "node:fs";
import path from "node:path";

export interface ShippingPolicy {
  seller: string; freeFrom: number; quote: string; url: string; checked_at: string;
  /** « supérieur à » (strict) plutôt que « dès » : un prix égal au seuil ne suffit pas. */
  strictlyAbove?: boolean;
  /** Extension explicite aux relevés manuels directs, jamais aux places de marché. */
  manualUrlPrefix?: string;
}
type Offer = { seller: string; price: number; shipping: number | null; shippingStatus: string; shippingNote: string | null };

export function loadShippingPolicies(root = process.cwd()): Record<string, ShippingPolicy> {
  const f = path.join(root, "data", "sources", "shipping-policies.json");
  if (!fs.existsSync(f)) return {};
  const j = JSON.parse(fs.readFileSync(f, "utf8")) as Record<string, unknown>;
  return Object.fromEntries(Object.entries(j).filter(([k]) => !k.startsWith("_"))) as Record<string, ShippingPolicy>;
}

export function applyShippingPolicy<T extends Offer>(o: T, policy: ShippingPolicy | undefined): T {
  const reaches = policy ? (policy.strictlyAbove ? o.price > policy.freeFrom : o.price >= policy.freeFrom) : false;
  if (!policy || o.shipping !== null || o.seller !== policy.seller || !reaches) return o;
  const rule = policy.freeFrom > 0 ? `${policy.strictlyAbove ? "au-dessus de" : "dès"} ${policy.freeFrom} €` : "sans minimum d'achat";
  const note = `Livraison standard gratuite ${rule} en France métropolitaine selon ${policy.url} (relu le ${policy.checked_at})`;
  return { ...o, shipping: 0, shippingStatus: "gratuite_annoncee", shippingNote: o.shippingNote ? `${note} ; ${o.shippingNote}` : note };
}

/** Projection pour la base uniquement. Le registre conserve la preuve et les frais tels que lus.
 * Le barème doit avoir été vérifié le jour du relevé. Ne jamais le rétroappliquer à un ancien prix. */
export function withManualShipping(o: PriceObservation, policy?: ShippingPolicy): PriceObservation {
  if (!policy?.manualUrlPrefix || o.method !== "manuel" || o.platform || o.condition !== "neuf"
    || o.stock !== "en_stock" || o.variantCheck !== "ok" || o.country !== "FR" || o.currency !== "EUR"
    || o.conditions || o.offerType !== "comptant" || o.shipping !== null || o.mandatoryFees === null
    || !Number.isFinite(o.price) || o.price <= 0 || !Number.isFinite(Date.parse(o.observedAt))
    || new Date(o.observedAt).toISOString().slice(0, 10) !== policy.checked_at) return o;
  let url: URL;
  try { url = new URL(o.url); } catch { return o; }
  if (url.protocol !== "https:" || url.username || url.password || !url.href.startsWith(policy.manualUrlPrefix)) return o;
  const result = applyShippingPolicy<Offer>({ seller: o.seller, price: o.price, shipping: null, shippingStatus: "inconnue", shippingNote: null }, policy);
  if (result.shipping !== 0) return o;
  return { ...o, shipping: 0, proof: o.proof + " | Port déduit du barème, hors panier. " + result.shippingNote };
}
