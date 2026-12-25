"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { IconCheck } from "./Icons";
import { setPriorityAt, toggleUsage, toParams } from "@/lib/answers";
import { budgetInput, parseBudget } from "@/lib/money";
import { euros, storageLabel } from "@/lib/format";
import { CONDITION_LABELS, OFFER_MAX_AGE_DAYS, type Answers, type Condition, type Priority, type UseCase } from "@/lib/engine";
import { PREMIUM_AUTO_FROM } from "@/lib/weights";
import { QUIZ_RESULT_KEY } from "@/lib/quiz-session";

const RANGE_SHORT: Record<"" | "meilleur" | "haut" | "eco", string> = {
  "": "Automatique", meilleur: "Le meilleur dans mon budget", haut: "Haut de gamme uniquement", eco: "Économiser au maximum",
};

const USE_SHORT: Record<UseCase, string> = {
  photo: "Prendre des photos", video: "Filmer", jeux: "Jouer", media: "Vidéos et réseaux sociaux", travail: "Travailler", appels: "Surtout appels et messages",
};

const PRIO_SHORT: Record<Priority, string> = {
  photo: "Appareil photo", video: "Qualité vidéo", autonomie: "Autonomie", fluidite: "Fluidité", jeux: "Performances en jeu", ecran: "Qualité d'écran", resistance: "Résistance", une_main: "Utilisation à une main", longevite: "Le garder longtemps", prix: "Dépenser le moins possible",
};

function EditRow({ label, value, children }: { label: string; value: string; children: React.ReactNode }) {
  return (
    <details className="group">
      <summary className="cursor-pointer list-none px-4 py-3 min-h-[56px] grid grid-cols-[1fr_auto] items-center gap-x-3 hover:bg-panel-2/60 transition-colors">
        <span className="min-w-0">
          <span className="block text-[11px] uppercase tracking-wider text-muted font-bold">{label}</span>
          <span className="block font-semibold leading-snug">{value}</span>
        </span>
        <span aria-hidden className="text-muted text-sm group-open:rotate-180 transition-transform">▾</span>
        <span className="sr-only">Modifier</span>
      </summary>
      <div className="px-4 pb-4 flex flex-wrap gap-2">{children}</div>
    </details>
  );
}

function Opt({ select, on, children }: { select: () => void; on: boolean; children: React.ReactNode }) {
  return (
    <button type="button" onClick={select} aria-pressed={on}
      className={`min-h-11 inline-flex items-center gap-1 px-3 py-2 border rounded-full text-sm font-semibold ${on ? "border-text bg-ink text-on-ink" : "border-line text-muted hover:text-text hover:border-text/30"}`}>
      {on && <IconCheck />}{children}
    </button>
  );
}

export function AnswerEditor({ initial, brandNames }: { initial: Answers; brandNames: Map<string, string> }) {
  const [answers, setAnswers] = useState(initial);
  const viewedResult = toParams(initial).toString();
  useEffect(() => {
    try { sessionStorage.setItem(QUIZ_RESULT_KEY, viewedResult); } catch {}
  }, [viewedResult]);
  const [budget, setBudget] = useState(budgetInput(initial.budget));
  const [pending, start] = useTransition();
  const router = useRouter();
  const parsed = parseBudget(budget);
  const params = toParams({ ...answers, budget: parsed.ok ? parsed.value : initial.budget }).toString();
  const changed = !parsed.ok || params !== toParams(initial).toString();
  const choose = (patch: Partial<Answers>) => () => setAnswers(prev => ({ ...prev, ...patch }));
  const condValue = answers.conditions.length === 3 ? "Comparer les trois" : answers.conditions.map((c) => CONDITION_LABELS[c]).join(" + ");
  const refine = [
    answers.minStorage ? `${storageLabel(answers.minStorage)} minimum` : null,
    answers.esim ? "eSIM indispensable" : null,
    answers.needDualSim ? "Double SIM indispensable" : null,
    answers.need5g ? "5G indispensable" : null,
    answers.needWireless ? "Recharge sans fil indispensable" : null,
    answers.needWater ? "Résistance à l’eau indispensable" : null,
    answers.sizeStrict && answers.size ? "Format indispensable" : null,
    answers.includeBrands?.length ? `Marques : ${answers.includeBrands.map((b) => brandNames.get(b) ?? b).join(", ")}` : null,
    answers.excludeBrands?.length ? `Sauf : ${answers.excludeBrands.map((b) => brandNames.get(b) ?? b).join(", ")}` : null,
  ].filter(Boolean);

  const advancedActive = [
    answers.usages?.length ? "Usages" : null, answers.range ? "Gamme" : null,
    answers.verifiedOnly ? "Prix vérifiés" : null, answers.usage ? "Intensité" : null,
    answers.size ? "Format" : null, answers.forWho ? "Pour qui" : null,
    answers.keepYears ? "Durée" : null, ...refine,
  ].filter(Boolean);

  return (
      <aside id="reponses" aria-label="Tes réponses" className="pj-answer-editor bg-panel border border-line rounded-3xl order-2 lg:order-none scroll-mt-24">
        <div className="px-4 pt-4 pb-3 flex items-baseline justify-between gap-3">
          <h2 className="display text-xl">Tes réponses</h2>
          <Link href={`/trouver?${params}`} className="text-sm text-muted underline underline-offset-2 hover:text-text">Refaire le questionnaire</Link>
        </div>
        <form onSubmit={event => {
          event.preventDefault();
          if (!parsed.ok || pending) return;
          if (!changed) {
            document.getElementById("selection")?.scrollIntoView();
            return;
          }
          start(() => router.push(`/resultats?${params}#selection`));
        }}>
        <fieldset disabled={pending} className="min-w-0 divide-y divide-line">
        <div className="px-4 py-3">

          <label className="grid gap-1">
            <span className="text-xs uppercase tracking-wider text-muted font-bold">Budget maximum (€)</span>
            <input name="budget" type="text" inputMode="decimal" autoComplete="off" required value={budget} onChange={event => setBudget(event.target.value)} aria-invalid={!parsed.ok} className="bg-page border border-line rounded-xl px-3 py-2 font-bold tabular-nums w-full" />
          </label>
          {!parsed.ok && <p role="alert" className="mt-2 text-sm text-warn">{parsed.error}</p>}
          <p className="mt-2 text-sm text-muted">Modifie tes critères, puis actualise.</p>
        </div>
        <EditRow label="État" value={condValue}>
          {(["neuf", "reconditionne", "occasion"] as Condition[]).map((c) => (
            <Opt key={c} select={choose({ conditions: [c] })} on={answers.conditions.length === 1 && answers.conditions[0] === c}>{CONDITION_LABELS[c]}</Opt>
          ))}
          <Opt select={choose({ conditions: ["neuf", "reconditionne"] })} on={answers.conditions.join() === "neuf,reconditionne"}>Neuf + reconditionné</Opt>
          <Opt select={choose({ conditions: ["neuf", "reconditionne", "occasion"] })} on={answers.conditions.length === 3}>Les trois</Opt>
        </EditRow>
        <details className="pj-answer-group">
          <summary className="pj-answer-summary">
            <span className="min-w-0"><span className="pj-answer-label">Tes priorités</span><span className="pj-answer-priorities">{answers.priorities.map((p, i) => <span key={p}><b>{i + 1}</b>{PRIO_SHORT[p]}</span>)}</span></span>
            <span aria-hidden className="pj-answer-chevron text-muted">▾</span>
          </summary>
          <div className="divide-y divide-line border-t border-line">
        {[0, 1, 2].filter((k) => k <= answers.priorities.length).map((k) => (
          <EditRow key={k} label={k === 0 ? "Priorité principale" : k === 1 ? "Deuxième priorité" : "Troisième priorité"} value={answers.priorities[k] ? PRIO_SHORT[answers.priorities[k]] : "Aucune"}>
            {k > 0 && <Opt select={choose({ priorities: setPriorityAt(answers.priorities, k, null) })} on={!answers.priorities[k]}>Aucune</Opt>}
            {(Object.keys(PRIO_SHORT) as Priority[]).map((p) => {
              const at = answers.priorities.indexOf(p);
              if (!answers.priorities[k] && at >= 0) return null;
              return (
                <Opt key={p} select={choose({ priorities: setPriorityAt(answers.priorities, k, p) })} on={answers.priorities[k] === p}>
                  {PRIO_SHORT[p]}{at >= 0 && at !== k && <span className="text-muted font-normal"> · n°{at + 1}<span className="sr-only">, échangée avec ce rang</span></span>}
                </Opt>
              );
            })}
          </EditRow>
        ))}
          </div>
        </details>
        <EditRow label="Système" value={answers.os === "ios" ? "iPhone uniquement" : answers.os === "android" ? "Android uniquement" : "Peu importe"}>
          <Opt select={choose({ os: "ios" })} on={answers.os === "ios"}>iPhone</Opt>
          <Opt select={choose({ os: "android" })} on={answers.os === "android"}>Android</Opt>
          <Opt select={choose({ os: "any" })} on={answers.os === "any"}>Peu importe</Opt>
        </EditRow>
        <details className="pj-answer-group">
          <summary className="pj-answer-summary">
            <span className="min-w-0"><span className="block font-semibold">Plus de critères</span><span className="text-xs text-muted block mt-1">{advancedActive.length ? advancedActive.join(" · ") : "Usages, gamme, prix, format, stockage…"}</span></span>
            <span aria-hidden className="pj-answer-chevron text-muted">▾</span>
          </summary>
          <div className="divide-y divide-line border-t border-line">
        <EditRow label="Usages" value={answers.usages?.length ? answers.usages.map((u) => USE_SHORT[u]).join(" · ") : "Aucun"}>
          <span className="w-full text-sm text-muted">Coche ou décoche : les autres réponses sont conservées.</span>
          {(Object.keys(USE_SHORT) as UseCase[]).map((u) => (
            <Opt key={u} select={choose({ usages: toggleUsage(answers.usages, u) })} on={!!answers.usages?.includes(u)}>{USE_SHORT[u]}</Opt>
          ))}
        </EditRow>
        <EditRow label="Gamme" value={RANGE_SHORT[answers.range ?? ""]}>
          {(["", "meilleur", "haut", "eco"] as const).map((r) => (
            <Opt key={r || "auto"} select={choose({ range: r || null })} on={(answers.range ?? "") === r}>{RANGE_SHORT[r]}</Opt>
          ))}
          <span className="w-full text-sm text-muted">Automatique : haut de gamme privilégié à partir de {euros(PREMIUM_AUTO_FROM)}, sauf si le prix est ta priorité.</span>
        </EditRow>
        <EditRow label="Prix" value={answers.verifiedOnly ? "Prix vérifiés uniquement" : "Vérifiés et à confirmer"}>
          <Opt select={choose({ verifiedOnly: false })} on={!answers.verifiedOnly}>Vérifiés et à confirmer</Opt>
          <Opt select={choose({ verifiedOnly: true })} on={!!answers.verifiedOnly}>Prix vérifiés uniquement</Opt>
          <span className="w-full text-sm text-muted">Un prix à confirmer a été relevé il y a plus de {OFFER_MAX_AGE_DAYS} jours (30 au plus) : il peut avoir changé.</span>
        </EditRow>
        <EditRow label="Intensité d’utilisation" value={answers.usage === "leger" ? "Léger" : answers.usage === "moyen" ? "Régulier" : answers.usage === "intensif" ? "Intensif" : "Sans préférence"}>
          <Opt select={choose({ usage: null })} on={!answers.usage}>Sans préférence</Opt>
          {(["leger", "moyen", "intensif"] as const).map((u) => <Opt key={u} select={choose({ usage: u })} on={answers.usage === u}>{u === "leger" ? "Léger" : u === "moyen" ? "Régulier" : "Intensif"}</Opt>)}
        </EditRow>
        <EditRow label="Taille d'écran" value={answers.size === "compact" ? "Compact" : answers.size === "standard" ? "Standard" : answers.size === "grand" ? "Grand écran" : answers.size === "pliable" ? "Pliable" : "Sans préférence"}>
          {([["compact", "Compact"], ["standard", "Standard"], ["grand", "Grand écran"], ["pliable", "Pliable"]] as const).map(([z, l]) => <Opt key={z} select={choose({ size: z })} on={answers.size === z}>{l}</Opt>)}
          <Opt select={choose({ size: null, sizeStrict: false })} on={!answers.size}>Sans préférence</Opt>
        </EditRow>
        <EditRow label="Pour qui" value={answers.forWho === "enfant" ? "Un enfant ou un ado" : answers.forWho === "senior" ? "Un proche âgé" : "Pour moi"}>
          <Opt select={choose({ forWho: null })} on={!answers.forWho}>Pour moi</Opt>
          <Opt select={choose({ forWho: "enfant" })} on={answers.forWho === "enfant"}>Un enfant ou un ado</Opt>
          <Opt select={choose({ forWho: "senior" })} on={answers.forWho === "senior"}>Un proche âgé</Opt>
        </EditRow>
        <EditRow label="Le garder" value={answers.keepYears ? `${answers.keepYears} an${answers.keepYears > 1 ? "s" : ""}` : "Sans préférence"}>
          <Opt select={choose({ keepYears: null })} on={!answers.keepYears}>Sans préférence</Opt>
          {[1, 2, 3, 4, 5, 6].map((y) => <Opt key={y} select={choose({ keepYears: y })} on={answers.keepYears === y}>{y} an{y > 1 ? "s" : ""}</Opt>)}
        </EditRow>
        <EditRow label="Affiner" value={refine.length ? refine.join(" · ") : "Aucun critère"}>
          <span className="w-full text-sm text-muted">Stockage minimum</span>
          {[null, 128, 256, 512].map((g) => <Opt key={String(g)} select={choose({ minStorage: g })} on={(answers.minStorage ?? null) === g}>{g ? storageLabel(g) : "Sans préférence"}</Opt>)}
          <span className="w-full text-sm text-muted mt-2">Double SIM</span>
          <Opt select={choose({ needDualSim: true })} on={!!answers.needDualSim}>Indispensable</Opt>
          <Opt select={choose({ needDualSim: false })} on={!answers.needDualSim}>Peu importe</Opt>
          <span className="w-full text-sm text-muted mt-2">eSIM</span>
          <Opt select={choose({ esim: true })} on={!!answers.esim}>Indispensable</Opt>
          <Opt select={choose({ esim: false })} on={!answers.esim}>Peu importe</Opt>
          <span className="w-full text-sm text-muted mt-2">Réseau</span>
          <Opt select={choose({ need5g: true })} on={!!answers.need5g}>5G indispensable</Opt>
          <Opt select={choose({ need5g: false })} on={!answers.need5g}>4G acceptée</Opt>
          <span className="w-full text-sm text-muted mt-2">Recharge sans fil</span>
          <Opt select={choose({ needWireless: true })} on={!!answers.needWireless}>Indispensable</Opt>
          <Opt select={choose({ needWireless: false })} on={!answers.needWireless}>Peu importe</Opt>
          <span className="w-full text-sm text-muted mt-2">Étanchéité</span>
          <Opt select={choose({ needWater: true })} on={!!answers.needWater}>Indispensable</Opt>
          <Opt select={choose({ needWater: false })} on={!answers.needWater}>Peu importe</Opt>
          {answers.size && <>
            <span className="w-full text-sm text-muted mt-2">Format</span>
            <Opt select={choose({ sizeStrict: true })} on={!!answers.sizeStrict}>Indispensable</Opt>
            <Opt select={choose({ sizeStrict: false })} on={!answers.sizeStrict}>Simple préférence</Opt>
          </>}
          <Link href={`/trouver?${params}`} className="w-full text-sm underline mt-2">Choisir des marques…</Link>
        </EditRow>
          </div>
        </details>
        </fieldset>
        <div className="sticky bottom-0 z-10 rounded-b-3xl bg-panel border-t border-line p-3 grid gap-2">
          <button disabled={!parsed.ok || pending} aria-busy={pending} className="btn btn-primary min-h-11 w-full">
            {pending ? "Mise à jour…" : changed ? "Actualiser mes résultats" : "Revoir mes résultats"}
          </button>
          {changed && <button type="button" disabled={pending} className="min-h-10 text-sm text-muted underline underline-offset-4"
            onClick={() => { setAnswers(initial); setBudget(budgetInput(initial.budget)); }}>Annuler les modifications</button>}
        </div>
        </form>
      </aside>
  );
}
