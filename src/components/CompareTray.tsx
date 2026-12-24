"use client";

import { IconCheck, IconPlus } from "@/components/Icons";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ComparePicker } from "@/components/ComparePicker";
import type { ComparePickerModel } from "@/lib/comparePicker";
import { PhoneVisual } from "@/components/PhoneVisual";
import type { Visual } from "@/lib/visual";
import { localPhoto } from "@/lib/photo-path";
import { addCompareModel, compareSelectionKey, MAX_COMPARE_MODELS as MAX, phoneVariantHref, repairCompareMeta, validCompareVariant, type CompareMeta, type CompareVariant } from "@/lib/compareMeta";
import { storageLabel } from "@/lib/format";

const KEY = "cadran-comparer";
const META = "cadran-comparer-meta";
const EVT = "cadran-comparer-change";

type Meta = CompareMeta;

function readIds(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}
function readMeta(): Meta {
  try {
    return JSON.parse(localStorage.getItem(META) ?? "{}");
  } catch {
    return {};
  }
}
function write(ids: string[], meta?: Meta) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
    if (meta) localStorage.setItem(META, JSON.stringify(meta));
  } catch {}
  window.dispatchEvent(new Event(EVT));
}

function useSelection() {
  const [state, setState] = useState<{ ids: string[]; meta: Meta }>({ ids: [], meta: {} });
  useEffect(() => {
    const sync = () => setState({ ids: readIds(), meta: readMeta() });
    sync();
    window.addEventListener(EVT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return state;
}

function toggle(id: string, name: string, visual: Visual, variant?: CompareVariant) {
  const ids = readIds();
  const meta = readMeta();
  if (ids.includes(id)) return write(ids.filter((x) => x !== id));
  const next = addCompareModel(ids, meta, id, name, visual, variant);
  if (next) write(next.ids, next.meta);
}

const GULP = "cadran-comparer-gulp";
/** Téléphones en vol vers la barre : leur vignette y reste cachée jusqu'à l'arrivée. */
const flying = new Set<string>();

/**
 * Animation d'ajout : une copie de la vignette du téléphone ([data-fly] de la carte) est « aspirée » par la barre VS :
 * elle se soulève, s'étire en filant vers la barre, rétrécit jusqu'à disparaître, puis la barre « avale » (événement GULP).
 */
function suck(src: HTMLElement | null | undefined, id: string, flightVisual?: Visual) {
  let finished = false;
  const done = () => { if (finished) return; finished = true; flying.delete(id); window.dispatchEvent(new CustomEvent(GULP, { detail: id })); };
  if (!src || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
  flying.add(id);
  const from = src.getBoundingClientRect();
  // Sur une fiche, la galerie peut être une maquette 3D : faire voler la vignette du catalogue, pas son canvas.
  const clone = flightVisual ? document.createElement("img") : src.cloneNode(true) as HTMLElement;
  if (flightVisual && clone instanceof HTMLImageElement) {
    clone.alt = "";
    clone.src = flightVisual.type === "photo" ? localPhoto(flightVisual.src, "s") ?? flightVisual.src : flightVisual.src;
    clone.onerror = () => {
      if (flightVisual.type === "photo" && clone.getAttribute("src") !== flightVisual.src && clone.getAttribute("src") !== flightVisual.fallback) clone.src = flightVisual.src;
      else if (flightVisual.type === "photo" && clone.getAttribute("src") !== flightVisual.fallback) clone.src = flightVisual.fallback;
      else clone.onerror = null;
    };
    clone.style.objectFit = "contain";
    if (flightVisual.type === "illustration" && flightVisual.tint) clone.style.filter = flightVisual.tint;
  }
  Object.assign(clone.style, { position: "fixed", left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`,
    margin: "0", zIndex: "60", pointerEvents: "none", borderRadius: "14px", overflow: "hidden", transformOrigin: "50% 50%",
    boxShadow: "0 24px 50px -12px rgba(0,0,0,.6)", willChange: "transform, opacity" });
  document.body.appendChild(clone);
  // Deux images plus tard, la barre est affichée (ou dépliée) : on vise le « VS ».
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const t = (document.getElementById(`compare-slot-${id}`) ?? document.getElementById("compare-tray-vs"))?.getBoundingClientRect();
    const tx = t ? t.left + t.width / 2 : window.innerWidth - 60, ty = t ? t.top + t.height / 2 : window.innerHeight - 40;
    const dx = tx - (from.left + from.width / 2), dy = ty - (from.top + from.height / 2);
    const anim = clone.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1, offset: 0 },
      { transform: "translate(0,-16px) scale(1.08)", opacity: 1, offset: 0.18 },
      { transform: `translate(${dx * 0.4}px, ${dy * 0.4 - 30}px) scale(.62, .8) rotate(-8deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx * 0.85}px, ${dy * 0.85}px) scale(.22, .32) rotate(6deg)`, opacity: 0.9, offset: 0.82 },
      { transform: `translate(${dx}px, ${dy}px) scale(.04)`, opacity: 0, offset: 1 },
    ], { duration: 850, easing: "cubic-bezier(.45,0,.8,.35)" });
    const end = () => { clone.remove(); done(); };
    setTimeout(end, 1600); // filet de sécurité si l'onglet est en arrière-plan
    anim.onfinish = end;
    anim.oncancel = end;
  }));
}

/**
 * Bouton d'ajout au comparateur. `round` : pastille « + » posée sur les cartes du catalogue (devient ✓ une fois ajouté).
 */
export function CompareToggle({ id, name, visual, variant, className, round = false, animationSourceId }: { id: string; name: string; visual: Visual; variant?: CompareVariant; className?: string; round?: boolean; animationSourceId?: string }) {
  const { ids } = useSelection();
  const on = ids.includes(id);
  useEffect(() => {
    if (!on) return;
    const stored = readIds();
    const repaired = repairCompareMeta(stored, readMeta(), id, name, visual);
    if (repaired) write(stored, repaired);
  }, [on, id, name, visual]);
  const full = !on && ids.length >= MAX;
  const [pop, setPop] = useState(0);
  const click = (e: React.MouseEvent<HTMLButtonElement>) => {
    const source = animationSourceId ? document.getElementById(animationSourceId) : null;
    const rect = source?.getBoundingClientRect();
    const inView = rect && rect.width > 0 && rect.height > 0 && rect.top < innerHeight && rect.bottom > 0;
    const src = animationSourceId ? (source && inView ? source : e.currentTarget) : e.currentTarget.closest("li, article, section")?.querySelector<HTMLElement>("[data-fly]");
    if (!on && !full) suck(src, id, animationSourceId ? visual : undefined); // marque le téléphone « en vol » avant que la barre ne l'affiche
    toggle(id, name, visual, variant);
    setPop((n) => n + 1);
  };
  if (round) {
    return (
      <button
        type="button"
        aria-pressed={on}
        disabled={full}
        onClick={click}
        title={on ? "Retirer du comparateur" : full ? "Comparateur plein (3 au maximum)" : "Ajouter au comparateur"}
        className={`${className ?? ""} grid place-items-center w-9 h-9 rounded-full text-lg font-bold leading-none shadow-md transition-colors disabled:opacity-30 ${on ? "bg-[#aa01ff] text-white" : "bg-text text-page hover:bg-[#aa01ff] hover:text-white"}`}
      >
        <span key={pop} aria-hidden className={`pj-round-ico${pop ? " pj-pop" : ""}`}>{on ? <IconCheck /> : <IconPlus />}</span>
        <span className="sr-only">{on ? "Retirer du comparateur : " : "Ajouter au comparateur : "}{name}</span>
      </button>
    );
  }
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={full}
      onClick={click}
      className={`${className ?? "text-sm font-semibold px-4 py-2 min-h-[44px] border rounded-full"} ${on ? "border-[#aa01ff] text-text bg-[#aa01ff]/15" : "border-line text-muted hover:text-text"} disabled:opacity-40`}
    >
      {on ? <><IconCheck /> Dans le comparateur</> : full ? "Comparateur plein (3)" : "+ Comparer"}
      <span className="sr-only"> {name}</span>
    </button>
  );
}

/** Barre flottante « VS | N éléments sélectionnés » : s'anime à chaque ajout, se déplie sur la liste. */
export function CompareTray() {
  const { ids, meta } = useSelection();
  const [open, setOpen] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const [viewport, setViewport] = useState<{ bottom: number; height: number } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const chooseButton = useRef<HTMLButtonElement>(null);
  const compareButton = useRef<HTMLAnchorElement>(null);
  const choosingSecond = choosing && ids.length === 1;
  const [bump, setBump] = useState(0);
  const prev = useRef(ids.length);
  // Un téléphone ajouté n'apparaît dans la barre qu'à l'arrivée de son image aspirée (GULP) ; retrait : simple rebond.
  const [landed, setLanded] = useState<string | null>(null);
  useEffect(() => {
    if (ids.length < prev.current) setBump((n) => n + 1);
    prev.current = ids.length;
  }, [ids.length]);
  useEffect(() => {
    const g = (e: Event) => {
      setLanded((e as CustomEvent<string>).detail);
      setBump((n) => n + 1);
    };
    window.addEventListener(GULP, g);
    return () => window.removeEventListener(GULP, g);
  }, []);
  useEffect(() => {
    if (ids.length !== 1) setChoosing(false);
  }, [ids.length]);
  // Les claviers virtuels mobiles réduisent parfois seulement le viewport visuel (Safari iOS).
  useEffect(() => {
    const vv = window.visualViewport;
    if (!choosingSecond || !vv) return;
    const sync = () => setViewport({ bottom: Math.max(0, window.innerHeight - vv.offsetTop - vv.height), height: vv.height });
    sync();
    vv.addEventListener("resize", sync);
    vv.addEventListener("scroll", sync);
    return () => { vv.removeEventListener("resize", sync); vv.removeEventListener("scroll", sync); };
  }, [choosingSecond]);
  const closePicker = () => {
    flushSync(() => setChoosing(false));
    chooseButton.current?.focus();
  };
  const selectModel = (model: ComparePickerModel) => {
    // Relire la sélection au clic : un modèle ajouté ailleurs ne peut ni être retiré ni dupliqué.
    const currentIds = readIds();
    if (currentIds.length !== 1) return;
    const next = addCompareModel(currentIds, readMeta(), model.id, model.name, model.visual);
    if (!next) return;
    flushSync(() => { setChoosing(false); setOpen(true); write(next.ids, next.meta); });
    compareButton.current?.focus();
  };
  if (!ids.length) return null;
  const label = `${ids.length} élément${ids.length > 1 ? "s" : ""} sélectionné${ids.length > 1 ? "s" : ""}`;
  return (
    <div className="fixed z-40 bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:w-[340px]"
      style={choosingSecond && viewport ? { bottom: 16 + viewport.bottom } : undefined}>
      <div id="compare-tray" key={choosingSecond ? "picker" : bump} className={`rounded-3xl border border-line bg-panel/95 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] ${choosingSecond ? "overflow-y-auto overscroll-contain" : "overflow-hidden"} ${bump && !choosingSecond ? "pj-gulp" : ""}`} style={choosingSecond && viewport ? { maxHeight: Math.max(100, viewport.height - 32) } : undefined}>
        <button type="button" onClick={() => { setChoosing(false); setOpen((o) => !o); }} aria-expanded={open}
          className="w-full flex items-center gap-3 px-4 py-3 min-h-[52px] bg-white text-black">
          <span id="compare-tray-vs" className="display text-lg leading-none">VS</span>
          <span className="w-px self-stretch bg-black/15" aria-hidden />
          <span className="flex items-center -space-x-2" aria-hidden>
            {ids.map((id) => (
              <span key={id} id={`compare-slot-${id}`}
                className={`w-7 h-9 rounded-md overflow-hidden bg-white ring-1 ring-black/10 shadow ${flying.has(id) ? "opacity-0" : landed === id ? "pj-land" : ""}`}>
                {meta[id]?.visual && <PhoneVisual visual={meta[id].visual!} alt="" caption={false} stage bare className="w-full h-full" />}
              </span>
            ))}
          </span>
          <span className="font-bold text-sm flex-1 text-left leading-tight">{label}</span>
          <span aria-hidden className={`transition-transform ${open ? "" : "rotate-180"}`}>⌄</span>
        </button>
        {(open || ids.length === 1) && (
          <div className="p-3 grid grid-cols-1 gap-2">
            {open && <ul className="grid gap-1">
              {ids.map((id) => {
                const variant = validCompareVariant(meta[id]?.variant);
                return (
                  <li key={id} className="flex items-center gap-3 rounded-2xl px-2 py-1.5 hover:bg-panel-2">
                    <span className="w-8 h-11 shrink-0 rounded-lg overflow-hidden bg-panel-2">
                      {meta[id]?.visual && <PhoneVisual visual={meta[id].visual!} alt="" caption={false} stage bare className="w-full h-full" />}
                    </span>
                    <Link href={phoneVariantHref(id, variant)} className="flex-1 min-w-0 text-sm font-semibold hover:underline">
                      <span className="block truncate">{meta[id]?.name ?? id}</span>
                      {variant && <span className="block text-xs font-normal text-muted">{storageLabel(variant.storageGb)}{variant.condition ? ` · ${variant.condition === "neuf" ? "Neuf" : "Reconditionné"}` : ""}</span>}
                    </Link>
                    <button type="button" onClick={() => write(ids.filter((x) => x !== id))} className="w-8 h-8 grid place-items-center rounded-full text-muted hover:text-text hover:bg-panel-2" aria-label={`Retirer ${meta[id]?.name ?? id}`}>✕</button>
                  </li>
                );
              })}
            </ul>}
            {choosingSecond && <ComparePicker ids={ids} input={input} onClose={closePicker} onSelect={selectModel} />}
            <div className="flex items-center gap-2 pt-1">
              {ids.length >= 2 ? (
                <Link ref={compareButton} href={`/comparer?ids=${ids.map(id => compareSelectionKey(id, meta[id]?.variant)).join(",")}`} className="btn btn-primary min-h-[44px] text-sm flex-1 justify-center">Comparer</Link>
              ) : (
                !choosingSecond && <button ref={chooseButton} type="button" className="btn btn-primary min-h-[44px] min-w-0 !px-2 !text-sm !whitespace-normal flex-1 justify-center gap-1.5"
                  onClick={() => {
                    // Focus dans le geste utilisateur : ouverture possible du clavier sur mobile.
                    flushSync(() => { setOpen(true); setChoosing(true); });
                    input.current?.focus();
                  }}><IconPlus /> Choisir un 2ᵉ smartphone</button>
              )}
              {open && <button type="button" onClick={() => write([])} className="text-sm text-muted underline px-2 min-h-[44px]">Vider</button>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
