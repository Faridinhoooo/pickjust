import { searchModels, type Searchable } from "./search";
import { normalize, type BrandAliasInfo } from "./text";
import type { Visual } from "./visual";

export type ComparePickerModel = Searchable & { release_date: string | null; visual: Visual };

export function comparePickerResults<T extends Searchable & { release_date: string | null }>(models: T[], brands: BrandAliasInfo[], ids: readonly string[], query: string): T[] {
  const selected = new Set(ids);
  const q = normalize(query.trim());
  const exact = (m: T) => Number(q !== "" && normalize(m.name) === q);
  const date = (m: T) => q ? (m.release_date ?? "").slice(0, 4) : (m.release_date ?? "");
  return searchModels(models, query, brands).filter((m) => !selected.has(m.id))
    .sort((a, b) => exact(b) - exact(a) || date(b).localeCompare(date(a)) || a.name.length - b.name.length || a.name.localeCompare(b.name, "fr"));
}
