/** Les filtres du catalogue conservent marque, gamme et recherche. La rubrique pliables garde son URL. */
export type CatalogParams = Record<string, string | undefined>;
export const CATALOG_FILTER_KEYS = ["os", "reseau", "segment", "forme", "offre", "annee", "min", "max", "tri"] as const;
export type CatalogFilterKey = typeof CATALOG_FILTER_KEYS[number];

export function catalogHref(sp: CatalogParams, patch: CatalogParams = {}) {
  const p = new URLSearchParams(Object.entries({ ...sp, ...patch }).filter(([, v]) => v) as [string, string][]);
  if (!("page" in patch)) p.delete("page");
  const path = p.get("forme") === "pliables" ? (p.delete("forme"), "/catalogue/pliables") : "/catalogue";
  const qs = p.toString();
  return qs ? `${path}?${qs}` : path;
}
