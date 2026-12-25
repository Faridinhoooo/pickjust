/** Le brouillon et le résultat terminé sont distincts et ne peuvent pas se remplacer entre eux. */
export const QUIZ_DRAFT_KEY = "pickjust-questionnaire-v5";
export const QUIZ_LEGACY_KEY = "pickjust-questionnaire-v4";
export const QUIZ_RESULT_KEY = "guidephone-last-result-v1";

export const FULL_STEPS = ["etat", "priorites", "os", "intensite", "usages", "taille", "exigences"] as const;
export type Step = (typeof FULL_STEPS)[number];
export type Mode = "quick" | "full" | "refine";
export const QUICK_STEPS: readonly Step[] = ["etat", "priorites", "os"];
export const REFINE_STEPS: readonly Step[] = ["intensite", "usages", "taille", "exigences"];
const LEGACY_FULL_STEPS: readonly Step[] = ["intensite", "etat", "usages", "priorites", "taille", "os", "exigences"];
export const stepsFor = (mode: Mode): readonly Step[] => mode === "quick" ? QUICK_STEPS : mode === "refine" ? REFINE_STEPS : FULL_STEPS;
export function restoreMode(value: unknown): Mode {
  return value === "quick" || value === "refine" ? value : "full";
}

/** Les anciens numéros désignent l'ancien ordre. Ne pas les interpréter dans le nouvel ordre. */
export function migrateLegacyStep(mode: Mode, index: unknown): number {
  const old = mode === "full" ? LEGACY_FULL_STEPS : stepsFor(mode);
  const oldStep = typeof index === "number" && Number.isInteger(index) ? old[index] : undefined;
  return oldStep ? stepsFor(mode).indexOf(oldStep) : 0;
}

export interface Draft<T> {
  context: string;
  state: T;
  budgetText: string;
  askBudget: boolean;
}

export function readDraft<T>(raw: string | null, context: string): Draft<T> | null {
  try {
    const saved = JSON.parse(raw ?? "null") as Draft<T> | null;
    return saved?.context === context && saved.state && typeof saved.state === "object" &&
      typeof saved.budgetText === "string" && typeof saved.askBudget === "boolean" ? saved : null;
  } catch { return null; }
}

/** Format explicite, indépendant du système (un iPhone pliable reste un iPhone). */
export function quickFormat<T extends { size: string | null; sizeStrict: boolean }>(state: T, foldable: boolean): Pick<T, "size" | "sizeStrict"> {
  return (foldable
    ? { size: "pliable", sizeStrict: false }
    : state.size === "pliable"
      ? { size: null, sizeStrict: false }
      : { size: state.size, sizeStrict: state.sizeStrict }) as Pick<T, "size" | "sizeStrict">;
}
