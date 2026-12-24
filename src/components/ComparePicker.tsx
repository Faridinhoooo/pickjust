"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, type RefObject } from "react";
import { comparePickerResults, type ComparePickerModel } from "@/lib/comparePicker";
import type { BrandAliasInfo } from "@/lib/text";
import { PhoneVisual } from "@/components/PhoneVisual";

type PickerData = { models: ComparePickerModel[]; brands: BrandAliasInfo[] };
let cache: Promise<PickerData> | null = null;
const load = () => (cache ??= fetch("/api/modeles?visuels=1").then((response) => {
  if (!response.ok) throw new Error("Catalogue indisponible");
  return response.json() as Promise<PickerData>;
}).catch((error: unknown) => { cache = null; throw error; }));
const LIMIT = 18;

/** Choisir le deuxième modèle directement dans la barre VS, sans quitter la page. */
export function ComparePicker({ ids, input, onSelect, onClose }: {
  ids: readonly string[];
  input: RefObject<HTMLInputElement | null>;
  onSelect: (model: ComparePickerModel) => void;
  onClose: () => void;
}) {
  const [data, setData] = useState<PickerData | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const listId = useId();
  const options = useRef<HTMLUListElement>(null);
  const results = useMemo(() => data ? comparePickerResults(data.models, data.brands, ids, query) : [], [data, ids, query]);
  const shown = results.slice(0, LIMIT);
  const request = useCallback(() => { setFailed(false); load().then(setData).catch(() => setFailed(true)); }, []);
  useEffect(() => { request(); }, [request]);
  useEffect(() => {
    const list = options.current;
    const option = list?.children[active];
    if (!list || !option) return;
    const a = option.getBoundingClientRect(), b = list.getBoundingClientRect();
    if (a.bottom > b.bottom) list.scrollTop += a.bottom - b.bottom;
    else if (a.top < b.top) list.scrollTop -= b.top - a.top;
  }, [active]);

  return (
    <div className="grid grid-cols-1 gap-1.5 min-w-0">
      <div className="flex min-w-0 items-center gap-2">
        <label className="sr-only" htmlFor={`${listId}-input`}>Rechercher un deuxième smartphone</label>
        <input ref={input} id={`${listId}-input`} type="search" autoComplete="off"
          placeholder="Rechercher un modèle…"
          value={query} onChange={(e) => { setQuery(e.target.value); setActive(-1); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && shown.length) { e.preventDefault(); setActive((i) => Math.min(i + 1, shown.length - 1)); }
            else if (e.key === "ArrowUp" && shown.length) { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
            else if (e.key === "Enter" && (shown[active] || shown.length === 1)) { e.preventDefault(); onSelect(shown[active] ?? shown[0]); }
            else if (e.key === "Escape") { e.preventDefault(); onClose(); }
          }}
          role="combobox" aria-autocomplete="list" aria-expanded={shown.length > 0}
          aria-controls={shown.length ? listId : undefined} aria-activedescendant={active >= 0 && shown[active] ? `${listId}-${active}` : undefined}
          className="w-0 min-w-0 flex-1 h-11 rounded-xl bg-panel-2 border border-line px-3 text-base sm:text-sm placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red"
        />
        <button type="button" onClick={onClose} className="shrink-0 w-11 h-11 grid place-items-center rounded-xl border border-line bg-panel text-muted hover:text-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red" aria-label="Fermer la recherche">✕</button>
      </div>
      {failed ? (
        <p role="status" className="text-sm text-muted px-1 py-2">Catalogue indisponible. <button type="button" onClick={request} className="text-red underline font-semibold min-h-[36px]">Réessayer</button></p>
      ) : !data ? (
        <p role="status" className="text-sm text-muted px-1 py-2">Chargement…</p>
      ) : !shown.length ? (
        <p role="status" className="text-sm text-muted px-1 py-2">Aucun autre modèle pour cette recherche.</p>
      ) : (
        <>
          <p role="status" className="text-xs text-muted px-1">{query.trim() ? `${results.length} modèle${results.length > 1 ? "s" : ""} trouvé${results.length > 1 ? "s" : ""}` : "Modèles récents"}{results.length > LIMIT ? " · Précise ta recherche" : ""}</p>
          <ul ref={options} id={listId} role="listbox" aria-label="Smartphones disponibles" className="max-h-[min(26dvh,220px)] overflow-y-auto overscroll-contain rounded-xl border border-line bg-panel">
            {shown.map((m, i) => (
              <li key={m.id} id={`${listId}-${i}`} role="option" aria-selected={i === active}
                onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => setActive(i)} onClick={() => onSelect(m)}
                className={`cursor-pointer flex items-center gap-2.5 px-2.5 py-2 min-h-[48px] border-b border-line last:border-b-0 ${i === active ? "bg-panel-2" : ""}`}>
                <span className="w-7 h-9 shrink-0 rounded-md overflow-hidden bg-panel-2" aria-hidden>
                  <PhoneVisual visual={m.visual} alt="" caption={false} stage bare className="w-full h-full" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold leading-tight">{m.name}</span>
                  <span className="block text-xs text-muted mt-0.5">{m.brand_name}{m.release_date ? ` · ${m.release_date.slice(0, 4)}` : ""}</span>
                </span>
                <span aria-hidden className="text-red font-semibold text-lg leading-none">+</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
