import type { Visual } from "./visual";

export type CompareVariant = { storageGb: number; condition?: "neuf" | "reconditionne" };
export type CompareMeta = Record<string, { name: string; visual?: Visual; variant?: CompareVariant }>;
export const MAX_COMPARE_MODELS = 3;

/** Ajouter sans jamais retirer une sélection déjà présente ni modifier ses variantes. */
export function addCompareModel(ids: readonly string[], meta: CompareMeta, id: string, name: string, visual: Visual, variant?: CompareVariant): { ids: string[]; meta: CompareMeta } | null {
  if (ids.includes(id) || ids.length >= MAX_COMPARE_MODELS) return null;
  const valid = validCompareVariant(variant);
  return { ids: [...ids, id], meta: { ...meta, [id]: { name, visual, ...(valid ? { variant: valid } : {}) } } };
}

/** Une sélection historique reste un identifiant de modèle ; seule la métadonnée précise éventuellement la variante. */
export function validCompareVariant(variant?: CompareVariant): CompareVariant | undefined {
  if (!variant || !Number.isSafeInteger(variant.storageGb) || variant.storageGb <= 0) return undefined;
  const condition = variant.condition === "neuf" || variant.condition === "reconditionne" ? variant.condition : undefined;
  return { storageGb: variant.storageGb, ...(condition ? { condition } : {}) };
}

/** Format déjà compris par /comparer (utilisé par les résultats du questionnaire). */
export function compareSelectionKey(id: string, variant?: CompareVariant): string {
  const valid = validCompareVariant(variant);
  return valid ? [id, valid.storageGb, valid.condition].filter(v => v !== undefined).join(":") : id;
}

export function phoneVariantHref(id: string, variant?: CompareVariant): string {
  const valid = validCompareVariant(variant);
  if (!valid) return `/telephone/${id}`;
  const params = new URLSearchParams({ go: String(valid.storageGb), ...(valid.condition ? { etat: valid.condition } : {}) });
  return `/telephone/${id}?${params}`;
}

/** Répare les anciennes sélections enregistrées depuis une fiche sans toucher aux autres modèles ni à leur variante. */
export function repairCompareMeta(ids: readonly string[], meta: CompareMeta, id: string, name: string, visual: Visual): CompareMeta | null {
  if (!ids.includes(id) || meta[id]?.visual) return null;
  return { ...meta, [id]: { ...meta[id], name, visual } };
}
