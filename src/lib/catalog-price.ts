import type { DatedPrice } from "./dated-prices";
import { validCompareVariant, type CompareVariant } from "./compareMeta";

type Prices = { minNew: number | null; minRefurb: number | null };

/** Sans filtre d'état, le prix le plus bas détermine une seule gamme par modèle. */
export function catalogPrice(model: Prices, state?: string): number {
  if (state === "neuf") return model.minNew ?? Infinity;
  if (state === "reconditionne") return model.minRefurb ?? Infinity;
  return Math.min(model.minNew ?? Infinity, model.minRefurb ?? Infinity);
}

export function inPriceBand(price: number, min: number, max: number): boolean {
  return Number.isFinite(price) && price > min && price <= max;
}

/** Le relevé daté désigne une configuration précise : ne pas déduire une capacité de la seule liste des capacités. */
export function datedCatalogVariant(model: { id: string; storages: number[]; dated?: Pick<DatedPrice, "configId" | "condition"> | null }): CompareVariant | undefined {
  const d = model.dated;
  if (!d || (d.condition !== "neuf" && d.condition !== "reconditionne")) return undefined;
  const storageGb = model.storages.find(gb => d.configId === `${model.id}-${gb}`);
  return storageGb === undefined ? undefined : validCompareVariant({ storageGb, condition: d.condition });
}
