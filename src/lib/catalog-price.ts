import type { DatedPrice } from "./dated-prices";
import type { PriceKind } from "./price";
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

/** Un montant est indissociable de la configuration exacte retenue, sans modifier la règle de tri. */
export type CatalogOffer = { amount: number; kind: PriceKind; storageGb: number };

export function preferCatalogOffer(current: CatalogOffer | null, candidate: CatalogOffer): CatalogOffer {
  if (!current || candidate.amount < current.amount) return candidate;
  if (candidate.amount > current.amount) return current;
  if ((candidate.kind === "total") !== (current.kind === "total")) return candidate.kind === "total" ? candidate : current;
  // À montant et fiabilité égaux : ordre déterministe entre les capacités.
  return candidate.storageGb < current.storageGb ? candidate : current;
}

type CatalogPrices = Prices & { newKind: PriceKind | null; refurbKind: PriceKind | null; newStorageGb: number | null; refurbStorageGb: number | null };
export type CatalogCardPrice = { amount: number; kind: PriceKind | null; condition: "neuf" | "reconditionne"; variant?: CompareVariant };

/** Les deux états ont chacun leur prix et leur lien, même quand les capacités diffèrent. */
export function catalogCardPrices(m: CatalogPrices, offerState?: string): CatalogCardPrice[] {
  return [
    ...(offerState !== "reconditionne" && m.minNew !== null ? [{amount:m.minNew, kind:m.newKind, condition:"neuf" as const, variant:validCompareVariant(m.newStorageGb === null ? undefined : {storageGb:m.newStorageGb,condition:"neuf"})}] : []),
    ...(offerState !== "neuf" && m.minRefurb !== null ? [{amount:m.minRefurb, kind:m.refurbKind, condition:"reconditionne" as const, variant:validCompareVariant(m.refurbStorageGb === null ? undefined : {storageGb:m.refurbStorageGb,condition:"reconditionne"})}] : []),
  ];
}

/** Le clic du nom ou du fond de carte ouvre le prix qui détermine la gamme/le budget affichés. */
export function primaryCatalogPrice(prices: CatalogCardPrice[]): CatalogCardPrice | undefined {
  return [...prices].sort((a,b)=>a.amount-b.amount || Number(b.kind==="total")-Number(a.kind==="total"))[0];
}

/** Quand une fiche doit privilégier un total confirmé, ne pas masquer un prix hors frais inférieur vu au catalogue. */
export function lowerUnconfirmedPrice<T>(confirmed: T | null, unknown: T[], amount: (offer:T)=>number): T | undefined {
  if (!confirmed) return undefined;
  const best = [...unknown].sort((a,b)=>amount(a)-amount(b))[0];
  return best && amount(best)<amount(confirmed) ? best : undefined;
}
