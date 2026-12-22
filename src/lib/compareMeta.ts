import type { Visual } from "./visual";
export type CompareMeta = Record<string, { name: string; visual?: Visual }>;

/** Répare les anciennes sélections enregistrées depuis une fiche sans toucher aux autres modèles. */
export function repairCompareMeta(ids: readonly string[], meta: CompareMeta, id: string, name: string, visual: Visual): CompareMeta | null {
  if (!ids.includes(id) || meta[id]?.visual) return null;
  return { ...meta, [id]: { name, visual } };
}
