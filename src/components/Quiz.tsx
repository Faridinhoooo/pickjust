"use client";

import { IconBack, IconCheck, IconCross, IconDown } from "@/components/Icons";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { localCount } from "./LocalStats";
import type { Answers, Condition, Priority, RangeChoice, SizePref, Usage, UseCase } from "@/lib/engine";
import { PREMIUM_AUTO_FROM, PRIORITY_RANK_WEIGHTS } from "@/lib/weights";
import { toParams } from "@/lib/answers";
import { SIZE_HELP } from "@/lib/size";
import { budgetInput, parseBudget } from "@/lib/money";

/** Montants proposés quand le visiteur arrive sans budget (mêmes repères que l’accueil). */
const QUICK_BUDGETS = [200, 300, 400, 600, 800];

const KEY = "pickjust-questionnaire-v4";
const ALL_CONDITIONS: Condition[] = ["neuf", "reconditionne", "occasion"];

const INTENSITY: { id: Usage; label: string; help: string }[] = [
  { id: "leger", label: "Léger", help: "Appels, messages, un peu de réseaux sociaux. Moins de 3 h d'écran par jour." },
  { id: "moyen", label: "Régulier", help: "Réseaux sociaux, vidéos, photos et GPS tous les jours. 3 à 5 h d'écran par jour." },
  { id: "intensif", label: "Intensif", help: "Jeux, longues vidéos, partage de connexion… Plus de 5 h d'écran par jour." },
];

const CONDITIONS: { id: Condition; label: string; help: string }[] = [
  { id: "neuf", label: "Neuf", help: "Jamais utilisé, avec la garantie légale de 2 ans." },
  { id: "reconditionne", label: "Reconditionné par un professionnel", help: "Testé et remis en état par une entreprise, avec une garantie." },
  { id: "occasion", label: "Occasion entre particuliers", help: "Souvent moins cher, sans garantie professionnelle." },
];

const USES: { id: UseCase; label: string }[] = [
  { id: "photo", label: "Prendre des photos" },
  { id: "video", label: "Filmer" },
  { id: "jeux", label: "Jouer" },
  { id: "media", label: "Vidéos et réseaux sociaux" },
  { id: "travail", label: "Travailler" },
  { id: "appels", label: "Surtout appels et messages" },
];

const PRIORITIES: { id: Priority; label: string; help?: string }[] = [
  { id: "autonomie", label: "Une batterie qui tient" },
  { id: "fluidite", label: "Un téléphone fluide" },
  { id: "photo", label: "Un bon appareil photo", help: "Pour les photos en intérieur, les sujets en mouvement ou le zoom." },
  { id: "video", label: "Une bonne qualité vidéo", help: "Pour filmer en marchant, changer de zoom pendant un plan ou filmer en intérieur." },
  { id: "jeux", label: "Des performances en jeu", help: "Pour jouer plus confortablement, surtout sur les jeux exigeants." },
  { id: "ecran", label: "La qualité d'écran" },
  { id: "longevite", label: "Le garder longtemps" },
  { id: "resistance", label: "Résistant aux chutes et à l'eau" },
  { id: "prix", label: "Le prix le plus bas" },
];

const PRIORITY_LOOK: Record<Priority, { short: string; tone: string; path: string }> = {
  autonomie: { short: "Autonomie", tone: "mint", path: "M3 7h15v10H3z M18 10h3v4h-3 M11 9l-3 4h3l-1 2" },
  fluidite: { short: "Fluidité", tone: "sky", path: "M3 7h10 M3 12h17 M3 17h9 M17 5l4 4-4 4" },
  photo: { short: "Photo", tone: "peach", path: "M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0" },
  video: { short: "Vidéo", tone: "lilac", path: "M3 5h12v14H3z M15 10l6-4v12l-6-4z" },
  jeux: { short: "Jeux", tone: "lilac", path: "M7 8h10a4 4 0 0 1 4 4l1 5a2 2 0 0 1-3 2l-4-3H9l-4 3a2 2 0 0 1-3-2l1-5a4 4 0 0 1 4-4z M6 12h4 M8 10v4 M16 12h.1 M19 14h.1" },
  ecran: { short: "Écran", tone: "sky", path: "M4 3h16v16H4z M9 22h6 M8 8l8 6 M8 13l4 3" },
  longevite: { short: "Longévité", tone: "mint", path: "M3 12a9 9 0 1 0 9-9 M3 5v7h7 M12 7v5l4 2" },
  resistance: { short: "Résistance", tone: "sky", path: "M12 2l8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M8 12l3 3 5-5" },
  prix: { short: "Prix", tone: "peach", path: "M3 3h8l10 10-8 8L3 11z M7 7h.01" },
  une_main: { short: "Prise en main", tone: "sky", path: "M7 3h10v18H7z M10 17h4" },
};

const SIZES: { id: SizePref | null; label: string; help: string }[] = [
  { id: "compact", label: "Compact", help: SIZE_HELP.compact },
  { id: "standard", label: "Standard", help: SIZE_HELP.standard },
  { id: "grand", label: "Grand écran", help: SIZE_HELP.grand },
  { id: "pliable", label: "Pliable", help: SIZE_HELP.pliable + " On ne te proposera que des pliables." },
  { id: null, label: "Sans préférence", help: "La taille ne compte pas pour moi." },
];
const SIZE_LABEL: Record<SizePref, string> = { compact: "compact", standard: "standard", grand: "grand écran", pliable: "pliable" };

type OsKey = Answers["os"];
const OS: { id: OsKey; label: string; help: string }[] = [
  { id: "ios", label: "iPhone", help: "Seuls les iPhone seront proposés." },
  { id: "android", label: "Android", help: "Seuls les téléphones Android seront proposés." },
  { id: "any", label: "Peu importe", help: "La comparaison reste ouverte." },
];

const STEPS = ["intensite", "etat", "usages", "priorites", "taille", "os", "exigences"] as const;
type Step = (typeof STEPS)[number];
const QUICK_STEPS: readonly Step[] = ["etat", "priorites", "os"];
const REFINE_STEPS: readonly Step[] = ["intensite", "usages", "taille", "exigences"];
type Mode = "quick" | "full" | "refine";
const stepsFor = (mode: Mode): readonly Step[] => mode === "quick" ? QUICK_STEPS : mode === "refine" ? REFINE_STEPS : STEPS;
function restoreMode(value: unknown): Mode {
  // Les anciennes sessions du questionnaire à sept étapes restent dans ce parcours.
  return value === "quick" || value === "refine" ? value : "full";
}
/** Navigation clavier des groupes de choix uniques, avec activation au déplacement. */
function radioKeys(e: KeyboardEvent<HTMLDivElement>) {
  if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
  const radios = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
  const index = radios.indexOf(e.target as HTMLButtonElement);
  if (index < 0 || !radios.length) return;
  e.preventDefault();
  const next = e.key === "Home" ? 0 : e.key === "End" ? radios.length - 1
    : (index + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1) + radios.length) % radios.length;
  radios[next].focus();
  radios[next].click();
}
const TITLES: Record<Step, string> = {
  intensite: "Comment utilises-tu ton téléphone ?",
  etat: "Dans quel état ?",
  usages: "Tu t'en sers surtout pour…",
  priorites: "Tes priorités",
  taille: "Quel format préfères-tu ?",
  os: "iPhone ou Android ?",
  exigences: "Des exigences indispensables ?",
};
const HINTS: Record<Step, string> = {
  intensite: "Ça nous aide à viser la bonne puissance et la bonne batterie.",
  etat: "Plusieurs réponses possibles.",
  usages: "Coche ce qui te correspond. Tu peux aussi passer cette question.",
  priorites: "Choisis d’abord ce qui compte le plus pour toi, puis jusqu’à deux autres priorités.",
  taille: "On mettra en avant les téléphones de ce format. Si tu ne veux que ce format, tu pourras l'exiger à la dernière question.",
  os: "Choisis ton système ou compare les deux avec « Peu importe ».",
  exigences: "Coche ce qui est indispensable pour toi. On te proposera uniquement les modèles qui répondent à ces critères.",
};
const KIND: Record<Step, string> = {
  intensite: "Un seul choix", etat: "Plusieurs choix", usages: "Plusieurs choix", priorites: "Classement · 3 maximum",
  taille: "Un seul choix", os: "Un seul choix", exigences: "Plusieurs choix",
};

interface State {
  budget: number;
  usage: Usage | null;
  conditions: Condition[];
  anyCondition: boolean;
  usages: UseCase[];
  priorities: Priority[];
  preferZoom?: boolean;
  preferOis?: boolean;
  size: SizePref | null;
  osKey: OsKey | null;
  need5g: boolean;
  minStorage: number | null;
  needWireless: boolean;
  needWater: boolean;
  esim: boolean;
  needDualSim: boolean;
  sizeStrict: boolean;
  noRequirement: boolean;
  /** Questions à choix unique déjà répondues (« Sans préférence » est une réponse). */
  answered: Step[];
  includeBrands: string[];
  excludeBrands: string[];
  /** Intention de gamme (null = automatique). */
  range: RangeChoice | null;
  mode: Mode;
  step: number;
  // Paramètres anciens ou de la page des résultats, non représentés par une question.
  verifiedOnly?: boolean;
  keepYears?: Answers["keepYears"];
  forWho?: Answers["forWho"];
}

function restoreSystem(value: unknown): OsKey | null {
  if (value === "pref_ios") return "ios";
  if (value === "pref_android") return "android";
  return value === "ios" || value === "android" || value === "any" ? value : null;
}

function Tick({ on, text, round }: { on: boolean; text?: string; round?: boolean }) {
  return (
    <span className="tick" aria-hidden style={{ borderRadius: round ? "999px" : "6px" }}>
      {/* La marque reste dans le DOM pour apparaître et disparaître en douceur (voir .tick > span). */}
      <span>{on && text ? text : <IconCheck />}</span>
    </span>
  );
}

export function Quiz({ initial, brands, budgetRaw }: { initial: Partial<Answers> & { budget?: number }; brands: { id: string; name: string }[]; budgetRaw?: string }) {
  const router = useRouter();
  const fromResults = !!initial.conditions;
  const [s, setS] = useState<State>(() => {
    const req = !!(initial.need5g || initial.minStorage || initial.needWireless || initial.needWater || initial.esim || initial.needDualSim || initial.sizeStrict);
    return {
      budget: initial.budget ?? 0,
      usage: initial.usage ?? null,
      conditions: initial.conditions ?? [],
      anyCondition: initial.conditions?.length === 3,
      preferZoom: initial.preferZoom,
      preferOis: initial.preferOis,
      usages: initial.usages ?? [],
      priorities: initial.priorities?.filter((p) => p !== "une_main").slice(0, 3) ?? [],
      size: initial.size ?? (initial.priorities?.includes("une_main") ? "compact" : null),
      osKey: fromResults ? restoreSystem(initial.os) : null,
      need5g: !!initial.need5g,
      minStorage: initial.minStorage ?? null,
      needWireless: !!initial.needWireless,
      needWater: !!initial.needWater,
      esim: !!initial.esim,
      needDualSim: !!initial.needDualSim,
      sizeStrict: !!initial.sizeStrict,
      noRequirement: fromResults && !req,
      answered: fromResults ? (["intensite", "taille", "os"] as Step[]).filter((x) => x !== "intensite" || !!initial.usage) : [],
      includeBrands: initial.includeBrands ?? [],
      excludeBrands: initial.excludeBrands ?? [],
      range: initial.range ?? null,
      verifiedOnly: initial.verifiedOnly,
      keepYears: initial.keepYears,
      forWho: initial.forWho,
      mode: fromResults ? "full" : "quick",
      step: 0,
    };
  });
  const [budgetText, setBudgetText] = useState(() => budgetRaw ?? budgetInput(initial.budget ?? 0));
  const budgetCheck = parseBudget(budgetText);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  // Le navigateur peut conserver :focus-visible après une saisie au clavier puis un toucher.
  // La modality sert seulement au repère du titre, jamais à masquer le focus des commandes.
  const navigationOrigin = useRef<"keyboard" | "pointer">("keyboard");
  const previousStep = useRef(`${s.mode}:${s.step}`);
  const loaded = useRef(false);
  // Sans budget au départ, on le demande en premier dans une carte bien visible, jusqu'à la première validation.
  const [askBudget, setAskBudget] = useState(!initial.budget && !budgetRaw);
  const budgetField = useRef<HTMLInputElement>(null);

  // Reprise de la saisie (retour arrière, rechargement) sans écraser un budget fourni dans l'URL.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as State | null;
      if (saved && !fromResults) {
        const mode = restoreMode(saved.mode);
        const sameBudget = (!initial.budget || initial.budget === saved.budget) && !budgetRaw;
        const step = saved.mode && sameBudget && Number.isInteger(saved.step) ? Math.max(0, Math.min(saved.step, stepsFor(mode).length - 1)) : 0;
        setS((cur) => ({ ...cur, ...saved, osKey: restoreSystem(saved.osKey), budget: initial.budget ?? saved.budget, mode, step }));
        // Un montant explicite (même invalide) dans l’URL prime sur la saisie mémorisée.
        if (!initial.budget && !budgetRaw && saved.budget) { setBudgetText(budgetInput(saved.budget)); setAskBudget(false); }
      }
    } catch {}
    loaded.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(s));
    } catch {}
  }, [s]);

  const steps = stepsFor(s.mode);
  const step = Math.max(0, Math.min(s.step, steps.length - 1));
  const current = steps[step];
  const isLast = step === steps.length - 1;
  const stepIdentity = `${s.mode}:${step}`;
  useEffect(() => {
    if (previousStep.current === stepIdentity) return;
    previousStep.current = stepIdentity;
    setError("");
    // Safari peut garder le focus sur le même titre et la position de la question précédente.
    if (heading.current) {
      heading.current.dataset.focusOrigin = navigationOrigin.current;
      heading.current.focus({ preventScroll: true });
    }
    const reset = () => window.scrollTo({ top: 0, behavior: "instant" });
    reset();
    // Recaler après la mise en page et la fermeture éventuelle du clavier iOS.
    const frame = requestAnimationFrame(reset);
    const viewport = window.visualViewport;
    const stop = () => viewport?.removeEventListener("resize", reset);
    viewport?.addEventListener("resize", reset);
    const timer = window.setTimeout(stop, 450);
    window.addEventListener("touchstart", stop, { once: true, passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      stop();
      window.removeEventListener("touchstart", stop);
    };
  }, [stepIdentity]);

  /** Mise à jour fonctionnelle : deux appuis rapprochés ne s'écrasent jamais. */
  const set = (patch: Partial<State> | ((cur: State) => Partial<State>)) => {
    setError("");
    setS((cur) => ({ ...cur, ...(typeof patch === "function" ? patch(cur) : patch) }));
  };
  // L'utilisateur peut corriger sa sélection avant de valider.
  const pick = (patch: Partial<State>) => {
    setError("");
    setS((cur) => ({ ...cur, ...patch, answered: [...new Set([...cur.answered, current])] }));
  };

  const hasRequirement = s.need5g || !!s.minStorage || s.needWireless || s.needWater || s.esim || s.needDualSim || (s.sizeStrict && !!s.size);
  const answeredOk: Record<Step, boolean> = {
    intensite: !!s.usage,
    etat: s.conditions.length > 0,
    usages: true,
    priorites: s.priorities.length > 0,
    taille: s.answered.includes("taille"),
    os: !!s.osKey,
    exigences: hasRequirement || s.noRequirement,
  };
  const MISSING: Record<Step, string> = {
    intensite: "Choisis une intensité pour continuer.",
    etat: "Choisis au moins un état, ou « Peu importe ».",
    usages: "",
    priorites: "Choisis au moins une priorité.",
    taille: "Choisis un format, ou « Sans préférence ».",
    os: "Choisis une réponse pour continuer.",
    exigences: "Coche au moins une exigence, ou « Aucune ».",
  };

  function toggleCondition(c: Condition) {
    set((cur) => {
      const base = cur.anyCondition ? [] : cur.conditions;
      return { conditions: base.includes(c) ? base.filter((x) => x !== c) : [...base, c], anyCondition: false };
    });
  }
  function togglePriority(p: Priority) {
    if (!s.priorities.includes(p) && s.priorities.length >= 3) return setError("3 priorités maximum : retire-en une pour en choisir une autre.");
    set((cur) => ({
      priorities: cur.priorities.includes(p) ? cur.priorities.filter((x) => x !== p) : cur.priorities.length >= 3 ? cur.priorities : [...cur.priorities, p],
    }));
  }
  /** Exigences : « Aucune » est exclusive ; cocher une exigence décoche « Aucune ». */
  function requirement(patch: Partial<State> | ((cur: State) => Partial<State>)) {
    set((cur) => ({ ...(typeof patch === "function" ? patch(cur) : patch), noRequirement: false }));
  }

  function submit() {
    if (!budgetCheck.ok || !s.conditions.length || !s.priorities.length || !s.osKey) return;
    const osKey = s.osKey;
    const answers: Answers = {
      budget: budgetCheck.value,
      conditions: s.conditions,
      priorities: s.priorities,
      os: osKey,
      usage: s.usage,
      preferZoom: s.preferZoom,
      preferOis: s.preferOis,
      usages: s.usages,
      size: s.size,
      sizeStrict: s.sizeStrict && !!s.size,
      need5g: s.need5g,
      minStorage: s.minStorage,
      needWireless: s.needWireless,
      needWater: s.needWater,
      esim: s.esim,
      needDualSim: s.needDualSim,
      includeBrands: s.includeBrands,
      excludeBrands: s.excludeBrands,
      range: s.range,
      // Réponses venues des résultats que le questionnaire ne repose pas : conservées telles quelles.
      keepYears: s.keepYears ?? null,
      forWho: s.forWho ?? null,
      verifiedOnly: s.verifiedOnly,
    };
    if (process.env.NODE_ENV === "development") localCount({ kind: "quiz", budget: answers.budget, brands: answers.includeBrands ?? [] });
    router.push(`/resultats?${toParams(answers).toString()}`);
  }

  function next() {
    if (!budgetCheck.ok) { budgetField.current?.focus(); return; }
    if (!answeredOk[current]) return setError(MISSING[current]);
    setAskBudget(false);
    if (isLast) submit();
    else set({ step: step + 1 });
  }

  function switchToFull() {
    set({ mode: "full", step: 0 });
  }

  function refine() {
    if (!budgetCheck.ok) { budgetField.current?.focus(); return; }
    if (!answeredOk[current]) return setError(MISSING[current]);
    setAskBudget(false);
    set({ mode: "refine", step: 0 });
  }

  const hasSavedDetails = !!(s.usage || s.usages.length || s.size || hasRequirement || s.range ||
    s.includeBrands.length || s.excludeBrands.length || s.keepYears || s.forWho || s.verifiedOnly);
  // Affinage : les choix de la première partie restent modifiables via le parcours complet.
  const card = "choice cut-sm";
  const Help = ({ text }: { text: string }) => <span className="block text-muted text-sm mt-0.5">{text}</span>;

  return (
    <div className="pj-quiz pj-quiz-flow mx-auto max-w-3xl px-4 sm:px-6 py-8" data-quiz-mode={s.mode} data-quiz-step={current}
      onPointerDownCapture={() => { navigationOrigin.current = "pointer"; }}
      onKeyDownCapture={() => { navigationOrigin.current = "keyboard"; if (heading.current) heading.current.dataset.focusOrigin = "keyboard"; }}
      onClickCapture={e => { if (e.detail === 0) navigationOrigin.current = "keyboard"; }}>

      <div className="pj-quiz-mode">
        <p>{s.mode === "quick" ? "Choix rapide" : s.mode === "refine" ? "Affiner ma recherche" : "Parcours complet"}</p>
        {s.mode === "quick" || s.mode === "refine" ? (
          <button type="button" className="pj-quiz-text-action" onClick={switchToFull}>Parcours complet</button>
        ) : !fromResults && (
          <button type="button" className="pj-quiz-text-action" onClick={() => set({ mode: "quick", step: 0 })}>Choix rapide</button>
        )}
      </div>
      {s.mode === "quick" && hasSavedDetails && <p className="pj-quiz-saved text-sm text-muted">Tes critères détaillés précédents sont conservés. Tu peux les modifier dans le parcours complet.</p>}
      <div className="pj-quiz-top flex flex-wrap items-center gap-3 justify-between mb-4">
        <p className="text-sm font-medium text-muted">
          Question {step + 1} sur {steps.length} <span className="font-semibold normal-case tracking-normal">· {current === "priorites" ? "3 maximum" : KIND[current]}</span>
        </p>
        {!askBudget && <label className="pj-quiz-budget flex items-center gap-2 text-sm">
          <span className="text-muted">Budget<span className="pj-long"> maximum</span></span>
          <span className="relative">
            <input
              ref={budgetField}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={budgetText}
              onChange={(e) => {
                setBudgetText(e.target.value);
                const p = parseBudget(e.target.value);
                set({ budget: p.ok ? p.value : 0 });
              }}
              className="w-32 bg-page border border-line rounded-xl px-3 py-2 pr-7 font-bold tabular-nums"
              aria-label="Budget maximum en euros"
              aria-invalid={!budgetCheck.ok}
              aria-describedby="budget-erreur"
            />
            <span aria-hidden className="absolute right-2.5 top-1/2 -translate-y-1/2 font-bold">€</span>
          </span>
        </label>}
        {s.mode !== "quick" && <label className="pj-quiz-range flex items-center gap-2 text-sm w-full sm:w-auto order-last sm:order-none">
          <span className="text-muted shrink-0">Gamme</span>
          <select
            value={s.range ?? ""}
            onChange={(e) => set({ range: (e.target.value || null) as RangeChoice | null })}
            className="bg-page border border-line rounded-xl px-3 py-2 font-semibold min-w-0 flex-1 sm:flex-none sm:max-w-[15rem] min-h-[44px]"
            aria-describedby="gamme-aide"
          >
            <option value="">{s.budget >= PREMIUM_AUTO_FROM ? "Automatique · haut de gamme" : "Automatique"}</option>
            <option value="meilleur">Le meilleur dans mon budget</option>
            <option value="haut">Haut de gamme uniquement</option>
            <option value="eco">Économiser au maximum</option>
          </select>
          <span id="gamme-aide" className="sr-only">Automatique : haut de gamme privilégié à partir de {PREMIUM_AUTO_FROM} euros, sauf si le prix est ta priorité.</span>
        </label>}
      </div>

      <div className="pj-quiz-bar h-2 bg-panel-2 rounded-full mb-8 overflow-hidden" aria-hidden>
        <div className="pj-progress h-full transition-all duration-300" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
      </div>

      {askBudget && (
        <section className="pj-budget-ask" aria-labelledby="budget-ask-titre">
          <label id="budget-ask-titre" htmlFor="budget-ask" className="pj-budget-ask-title">Ton budget maximum</label>
          <p className="pj-budget-ask-hint">On commence par là : seuls les téléphones dans ce budget te seront proposés.</p>
          <span className="pj-budget-ask-field">
            <input
              id="budget-ask"
              ref={budgetField}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="400"
              value={budgetText}
              onChange={(e) => {
                setBudgetText(e.target.value);
                const p = parseBudget(e.target.value);
                set({ budget: p.ok ? p.value : 0 });
              }}
              aria-invalid={!!budgetText.trim() && !budgetCheck.ok}
              aria-describedby="budget-erreur"
            />
            <span aria-hidden>€</span>
          </span>
          <div className="pj-budget-ask-quick" role="group" aria-label="Montants rapides">
            {QUICK_BUDGETS.map((v) => (
              <button key={v} type="button" className="preset home-pill" aria-pressed={budgetCheck.ok && budgetCheck.value === v}
                onClick={() => { setBudgetText(String(v)); set({ budget: v }); }}>
                {v} €
              </button>
            ))}
          </div>
        </section>
      )}

      <div key={stepIdentity} className="pj-step">
      <h1 ref={heading} tabIndex={-1} className="display pj-step-heading text-3xl sm:text-5xl mb-2">
        {TITLES[current]}
      </h1>
      <p className="pj-quiz-hint text-muted mb-6">{HINTS[current]}</p>

      {current === "priorites" && (
        <details className="group/refine pj-priority-refine mb-4 rounded-2xl bg-panel border border-line">
          <summary className="min-h-[44px] flex items-center justify-between gap-3 px-4 py-2 cursor-pointer list-none rounded-2xl [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pj-blue)]">
            <span className="min-w-0">
              <span className="text-sm font-semibold text-[var(--pj-blue)]">Affiner mon choix</span>
              <span className="text-xs text-muted"> · facultatif</span>
              <span className="pj-priority-refine-description block text-xs text-muted leading-relaxed">
                {[
                  s.priorities.includes("photo") && s.preferZoom ? "Zoom privilégié" : null,
                  s.priorities.includes("video") && s.preferOis ? "Stabilisation privilégiée" : null,
                ].filter(Boolean).join(" · ") || "Options photo et vidéo"}
              </span>
            </span>
            <IconDown className="shrink-0 text-muted group-open/refine:rotate-180" />
          </summary>
          <fieldset className="mx-4 border-t border-line pt-1 pb-2 text-sm">
            <legend className="sr-only">Préférences photo et vidéo facultatives</legend>
            {!s.priorities.includes("photo") && !s.priorities.includes("video") && (
              <p className="py-2 text-muted">Choisis la photo ou la vidéo parmi tes priorités pour préciser ces préférences.</p>
            )}
            {s.priorities.includes("photo") && <label className="flex items-center gap-3 min-h-[44px] cursor-pointer py-2">
              <input type="checkbox" className="shrink-0 size-4" checked={!!s.preferZoom} onChange={e => set({ preferZoom: e.target.checked })} />
              Photo · photographier de loin (zoom optique avec un objectif dédié)
            </label>}
            {s.priorities.includes("video") && <label className="flex items-center gap-3 min-h-[44px] cursor-pointer py-2">
              <input type="checkbox" className="shrink-0 size-4" checked={!!s.preferOis} onChange={e => set({ preferOis: e.target.checked })} />
              Vidéo · filmer avec moins de tremblements (stabilisation optique)
            </label>}
          </fieldset>
        </details>
      )}


      {current === "intensite" && (
        <div className="grid gap-3" role="radiogroup" onKeyDown={radioKeys} aria-label="Intensité d'utilisation">
          {INTENSITY.map((u) => (
            <button key={u.id} type="button" role="radio" className={card} aria-checked={s.usage === u.id} onClick={() => pick({ usage: u.id })}>
              <Tick on={s.usage === u.id} round />
              <span><span className="block text-lg font-bold">{u.label}</span><Help text={u.help} /></span>
            </button>
          ))}
        </div>
      )}

      {current === "etat" && (
        <div className="grid gap-3" role="group" aria-label="État d'achat">
          {CONDITIONS.map((c) => {
            const on = !s.anyCondition && s.conditions.includes(c.id);
            return (
              <button key={c.id} type="button" className={card} aria-pressed={on} onClick={() => toggleCondition(c.id)}>
                <Tick on={on} />
                <span><span className="block text-lg font-bold">{c.label}</span><Help text={c.help} /></span>
              </button>
            );
          })}
          <button type="button" className={card} aria-pressed={s.anyCondition}
            onClick={() => set(s.anyCondition ? { anyCondition: false, conditions: [] } : { anyCondition: true, conditions: ALL_CONDITIONS })}>
            <Tick on={s.anyCondition} />
            <span><span className="block text-lg font-bold">Peu importe</span><Help text="Neuf, reconditionné et occasion comparés côte à côte." /></span>
          </button>
        </div>
      )}

      {current === "usages" && (
        <div className="pj-quiz-duo grid sm:grid-cols-2 gap-3" role="group" aria-label="Usages">
          {USES.map((u) => {
            const on = s.usages.includes(u.id);
            return (
              <button key={u.id} type="button" className={card} aria-pressed={on}
                onClick={() => set((cur) => ({ usages: cur.usages.includes(u.id) ? cur.usages.filter((x) => x !== u.id) : [...cur.usages, u.id] }))}>
                <Tick on={on} />
                <span className="block text-lg font-bold">{u.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {current === "priorites" && (
        <>
          <div className="pj-priority-workspace">
          <section className="pj-priority-board" aria-label="Ton ordre de priorité">
            <div className="pj-priority-guide">
              <strong>Ton classement</strong>
              <p className="pj-priority-count">{s.priorities.length} sur 3</p>
            </div>
            <div className="pj-priority-ranks" aria-hidden="true">
              {[0, 1, 2].map((rank) => {
                const id = s.priorities[rank];
                const share = id ? Math.round(PRIORITY_RANK_WEIGHTS[s.priorities.length as 1 | 2 | 3][rank] * 100) : null;
                return <div key={rank} className="pj-priority-slot" data-rank={rank + 1} data-filled={!!id}>
                  <span>{rank === 0 ? "1er choix" : `${rank + 1}e choix`}</span>
                  <strong>{share !== null ? `${share} %` : "—"}</strong>
                  <small>{id ? PRIORITY_LOOK[id].short : "À choisir"}</small>
                </div>;
              })}
            </div>
            <div className="pj-priority-meter" aria-hidden="true">
              {s.priorities.map((id, rank) => <span key={id} data-rank={rank + 1} style={{width: `${PRIORITY_RANK_WEIGHTS[s.priorities.length as 1 | 2 | 3][rank] * 100}%`}} />)}
            </div>
            <p id="priority-guide">{s.priorities.length === 0 ? "Le premier choix compte le plus." : s.priorities.length < 3 ? "Ajoute une priorité ou continue." : "Touche à nouveau pour modifier."}</p>
          </section>
          <div className="pj-quiz-duo pj-priority-grid grid gap-3" role="group" aria-label="Priorités par ordre d'importance" aria-describedby="priority-guide priority-weight-help">
            {PRIORITIES.map((p) => {
              const appearance = PRIORITY_LOOK[p.id];
              const rank = s.priorities.indexOf(p.id);
              const on = rank >= 0;
              const share = on ? Math.round(PRIORITY_RANK_WEIGHTS[s.priorities.length as 1 | 2 | 3][rank] * 100) : null;
              return (
                <button key={p.id} type="button" className={`${card} pj-priority-tile`} data-tone={appearance.tone} data-rank={on ? rank + 1 : undefined} aria-pressed={on} onClick={() => togglePriority(p.id)}
                  aria-label={on ? `${appearance.short} : ${p.label}, priorité ${rank + 1}, ${share} % du poids des priorités` : `${appearance.short} : ${p.label}`}>
                  <span className="pj-priority-tile-top">
                    <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={appearance.path}/></svg>
                    {on ? <span className="pj-priority-tile-weight">{share} %</span> : <span className="pj-priority-plus" aria-hidden="true">+</span>}
                  </span>
                  <span className="pj-priority-body min-w-0">
                    <span className="pj-priority-short">{appearance.short}</span>
                    <span className="pj-priority-description">{p.label}</span>
                    {p.help && <span className="sr-only">{p.help}</span>}
                  </span>
                </button>
              );
            })}
          </div>
          </div>
          <p id="priority-weight-help" className="mt-3 text-sm text-muted">Les pourcentages répartissent le poids de tes priorités. Tes autres critères restent pris en compte.</p>
          <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{s.priorities.length === 0 ? "Aucune priorité choisie." : `${s.priorities.length} sur 3 priorités : ${s.priorities.map((id, i) => `${i + 1}. ${PRIORITIES.find((p) => p.id === id)?.label}, ${Math.round(PRIORITY_RANK_WEIGHTS[s.priorities.length as 1 | 2 | 3][i] * 100)} %`).join(" ; ")}.`}</p>
        </>
      )}

      {current === "taille" && (
        <div className="grid sm:grid-cols-2 gap-3" role="radiogroup" onKeyDown={radioKeys} aria-label="Format">
          {SIZES.map((z) => {
            const on = s.answered.includes("taille") && s.size === z.id;
            return (
              <button key={String(z.id)} type="button" role="radio" className={card} aria-checked={on}
                onClick={() => pick({ size: z.id, sizeStrict: z.id ? s.sizeStrict : false })}>
                <Tick on={on} round />
                <span><span className="block text-lg font-bold">{z.label}</span><Help text={z.help} /></span>
              </button>
            );
          })}
        </div>
      )}

      {current === "os" && (
        <div className="grid gap-3" role="radiogroup" onKeyDown={radioKeys} aria-label="Système">
          {OS.map((o) => (
            <button key={o.id} type="button" role="radio" className={card} aria-checked={s.osKey === o.id} onClick={() => pick({ osKey: o.id })}>
              <Tick on={s.osKey === o.id} round />
              <span><span className="block text-lg font-bold">{o.label}</span><Help text={o.help} /></span>
            </button>
          ))}
        </div>
      )}

      {current === "exigences" && (
        <div className="grid gap-3" role="group" aria-label="Exigences indispensables">
          <button type="button" className={card} aria-pressed={s.need5g} onClick={() => requirement((cur) => ({ need5g: !cur.need5g }))}>
            <Tick on={s.need5g} />
            <span><span className="block text-lg font-bold">5G</span><Help text="Seuls les modèles dont la 5G est confirmée." /></span>
          </button>
          <div>
            <button type="button" className={`${card} w-full`} aria-pressed={!!s.minStorage} onClick={() => requirement((cur) => ({ minStorage: cur.minStorage ? null : 128 }))}>
              <Tick on={!!s.minStorage} />
              <span><span className="block text-lg font-bold">Stockage minimum</span><Help text="Les capacités inférieures sont écartées." /></span>
            </button>
            {!!s.minStorage && (
              <div className="flex flex-wrap gap-2 mt-2 pl-12" role="radiogroup" onKeyDown={radioKeys} aria-label="Capacité minimum">
                {[128, 256, 512].map((gb) => (
                  <button key={gb} type="button" role="radio" aria-checked={s.minStorage === gb} onClick={() => requirement({ minStorage: gb })}
                    className={`px-4 py-2 rounded-full text-sm font-bold min-h-[44px] border ${s.minStorage === gb ? "bg-red border-red text-white" : "border-line"}`}>
                    {gb} Go
                  </button>
                ))}
              </div>
            )}
          </div>
          <button type="button" className={card} aria-pressed={s.needWireless} onClick={() => requirement((cur) => ({ needWireless: !cur.needWireless }))}>
            <Tick on={s.needWireless} />
            <span><span className="block text-lg font-bold">Recharge sans fil</span></span>
          </button>
          <button type="button" className={card} aria-pressed={s.needWater} onClick={() => requirement((cur) => ({ needWater: !cur.needWater }))}>
            <Tick on={s.needWater} />
            <span><span className="block text-lg font-bold">Étanche</span><Help text="Résiste à l'immersion (IP67 ou IP68 annoncé)." /></span>
          </button>
          <button type="button" className={card} aria-pressed={s.esim} onClick={() => requirement((cur) => ({ esim: !cur.esim }))}>
            <Tick on={s.esim} />
            <span><span className="block text-lg font-bold">eSIM</span><Help text="Seuls les modèles dont la compatibilité eSIM est confirmée." /></span>
          </button>
          <button type="button" className={card} aria-pressed={s.needDualSim} onClick={() => requirement((cur) => ({ needDualSim: !cur.needDualSim }))}>
            <Tick on={s.needDualSim} />
            <span><span className="block text-lg font-bold">Double SIM</span><Help text="Deux lignes en même temps : deux SIM physiques, SIM + eSIM ou deux eSIM, compatibilité confirmée." /></span>
          </button>
          {s.size && s.size !== "pliable" && (
            <button type="button" className={card} aria-pressed={s.sizeStrict} onClick={() => requirement((cur) => ({ sizeStrict: !cur.sizeStrict }))}>
              <Tick on={s.sizeStrict} />
              <span><span className="block text-lg font-bold">Format {SIZE_LABEL[s.size]}</span><Help text="Le format que tu as choisi devient indispensable." /></span>
            </button>
          )}
          <button type="button" className={card} aria-pressed={s.noRequirement}
            onClick={() => set(s.noRequirement ? { noRequirement: false } : { noRequirement: true, need5g: false, minStorage: null, needWireless: false, needWater: false, esim: false, needDualSim: false, sizeStrict: false })}>
            <Tick on={s.noRequirement} />
            <span><span className="block text-lg font-bold">Aucune</span><Help text="Aucun critère imposé en dehors du budget." /></span>
          </button>

          <details className="mt-3 bg-panel rounded-3xl">
            <summary className="cursor-pointer px-5 py-4 font-bold min-h-[52px] flex items-center">Marques (facultatif)</summary>
            <div className="px-5 pb-5">
              <p className="text-sm text-muted mb-3">Un clic : à inclure. Deux clics : à exclure. Trois : sans préférence. Xiaomi, REDMI et POCO sont des marques distinctes.</p>
              <div className="flex flex-wrap gap-2">
                {brands.map((b) => {
                  const inc = s.includeBrands.includes(b.id);
                  const exc = s.excludeBrands.includes(b.id);
                  return (
                    <button key={b.id} type="button"
                      className={`px-4 py-2 border rounded-full text-sm font-semibold min-h-[44px] ${inc ? "border-ok" : exc ? "border-red line-through" : "border-line"}`}
                      onClick={() => {
                        const i = s.includeBrands.filter((x) => x !== b.id);
                        const x = s.excludeBrands.filter((y) => y !== b.id);
                        if (!inc && !exc) set({ includeBrands: [...i, b.id], excludeBrands: x });
                        else if (inc) set({ includeBrands: i, excludeBrands: [...x, b.id] });
                        else set({ includeBrands: i, excludeBrands: x });
                      }}>
                      {inc ? <><IconCheck /> </> : exc ? <><IconCross /> </> : ""}{b.name}
                      <span className="sr-only">{inc ? " (incluse)" : exc ? " (exclue)" : ""}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </details>
        </div>
      )}

      </div>

      <p role="alert" className="text-sm text-warn mt-4 min-h-[1.25rem]">{error}</p>

      {s.mode === "quick" && isLast && <p className="pj-quiz-saved text-sm text-muted">Tes réponses suffisent pour une première sélection. Pour préciser tes usages, le format ou les équipements indispensables, affine tes critères.</p>}
      <div className="pj-quiz-actions flex flex-wrap gap-3 mt-4" data-final-quick={s.mode === "quick" && isLast ? "true" : undefined}>
        {(step > 0 || s.mode === "refine") && (
          <button type="button" className="btn btn-ghost" onClick={() => step === 0 && s.mode === "refine" ? set({ mode: "quick", step: QUICK_STEPS.length - 1 }) : set({ step: step - 1 })}>
            <IconBack /> Retour
          </button>
        )}
        <button type="button" className="btn btn-primary" onClick={next} disabled={!budgetCheck.ok && !askBudget} aria-disabled={!budgetCheck.ok}>
          {isLast ? "Voir mes résultats" : current === "usages" && !s.usages.length ? "Passer" : "Continuer"}
        </button>
        {s.mode === "quick" && isLast && <button type="button" className="btn btn-ghost pj-quiz-refine" onClick={refine}>Affiner mes critères</button>}
      </div>
      {!budgetCheck.ok && (!askBudget || !!budgetText.trim()) && <p id="budget-erreur" role="alert" className="text-sm text-warn mt-3">{budgetCheck.error}</p>}
    </div>
  );
}
