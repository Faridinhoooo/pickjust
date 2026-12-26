import { isFresh, offerTotal, type OfferLite } from "./engine";
import { phoneVariantHref } from "./compareMeta";
import { storageLabel } from "./format";

type ProductOffer = OfferLite & { config_id: string; market?: string };
type ProductConfig = { id: string; storage_gb: number; offers: readonly ProductOffer[] };
type ProductModel = { id: string; name: string; brand_name: string };
type ProductCondition = "neuf" | "reconditionne";

/**
 * Extrait produit Google, sur la seule capacité affichée.
 * Les prix datés, historiques, sans total confirmé, ou sans preuve de stock/variante
 * n'ont pas la qualité d'offre actuelle. Sans offre éligible, aucun Product :
 * la fiche, le référencement ordinaire et les autres données structurées subsistent.
 * Uniquement l'offre principale déjà choisie par la fiche, jamais une autre offre
 * plus chère ou un reclassement SEO des offres. Le prix structuré correspond au héros.
 */
export function productJsonLd(
  model: ProductModel, image: string | null, config: ProductConfig | undefined,
  offer: ProductOffer | null | undefined, today: Date, base: string, requestedCondition: ProductCondition | null = null,
) {
  if (!config || !Number.isSafeInteger(config.storage_gb) || config.storage_gb <= 0 ||
      !offer || !config.offers.includes(offer) || offer.config_id !== config.id ||
      (offer.condition !== "neuf" && offer.condition !== "reconditionne") ||
      (requestedCondition && offer.condition !== requestedCondition) ||
      offer.capacity_status !== "confirmee" || offer.variant_check !== "ok" ||
      offer.stock !== "en_stock" || offer.currency !== "EUR" ||
      (offer.market !== undefined && offer.market !== "FR") ||
      !isFresh(offer, today) || new Date(offer.checked_at).getTime() > today.getTime() ||
      !offer.seller.trim() || !Number.isFinite(offer.price) || offer.price <= 0 ||
      offer.mandatory_fees === null || !Number.isFinite(offer.mandatory_fees) || offer.mandatory_fees < 0 ||
      offer.shipping === null || !Number.isFinite(offer.shipping) || offer.shipping < 0 ||
      (offer.shipping === 0 ? offer.shipping_status !== "gratuite_annoncee" : offer.shipping_status !== "payante")) return null;
  try {
    const target = new URL(offer.url);
    if (target.protocol !== "https:" || target.username || target.password || /(^|\.)ebay\./i.test(target.hostname)) return null;
  } catch { return null; }
  const price = offerTotal(offer);
  if (price === null || !Number.isFinite(price) || price <= 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${model.name} ${storageLabel(config.storage_gb)}`,
    brand: { "@type": "Brand", name: model.brand_name },
    url: `${base.replace(/\/$/, "")}${phoneVariantHref(model.id, { storageGb: config.storage_gb, ...(requestedCondition ? { condition: requestedCondition } : {}) })}`,
    ...(image ? { image } : {}),
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: "EUR",
      url: offer.url,
      availability: "https://schema.org/InStock",
      itemCondition: offer.condition === "neuf" ? "https://schema.org/NewCondition" : "https://schema.org/RefurbishedCondition",
      seller: { "@type": "Organization", name: offer.seller },
    },
  };
}
