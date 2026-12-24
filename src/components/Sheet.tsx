// Composants de la fiche smartphone (charte GUIDEPHONE) : coup d'œil, performances, autonomie, avis, sections dépliables.
// Ils n'affichent que des valeurs réelles transmises par la page ; une donnée absente est dite absente, jamais estimée.
import { IconNext } from "@/components/Icons";
import { JumpTo } from "./JumpTo";
import type { ReactNode } from "react";
import { adviceDisplay } from "@/lib/adviceDisplay";
import { autonomyReading } from "@/lib/autonomyReading";

const PATHS = {
  chip: <><rect x="5" y="5" width="14" height="14" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" /></>,
  battery: <><rect x="2" y="7" width="18" height="10" rx="2" /><path d="M23 10v4M12 8l-3 5h4l-2 3" /></>,
  screen: <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></>,
  camera: <><path d="M3 7h4l2-3h6l2 3h4v13H3z" /><circle cx="12" cy="13" r="4" /></>,
  memory: <><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 9v5m4-5v5m4-5v5m4-5v5M6 18v3m4-3v3m4-3v3m4-3v3" /></>,
  shield: <path d="M12 2l9 4v6c0 5-5 9-9 10-4-1-9-5-9-10V6zM8 12l3 3 5-6" />,
  chevron: <path d="M6 9l6 6 6-6" />,
};
export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 24, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {PATHS[name]}
    </svg>
  );
}

/** target : id de la section (ou du bloc repliable) détaillant la carte ; row : ligne de caractéristique à viser. */
export interface GlanceItem { icon: IconName; label: string; value: string; note: string; muted?: boolean; target?: string; row?: string }

/** « L'essentiel en un coup d'œil » : six cartes, valeur lisible et courte explication. */
export function Glance({ items }: { items: GlanceItem[] }) {
  return (
    <section aria-labelledby="essentiel" className="mt-12">
      <h2 id="essentiel" className="display text-2xl sm:text-3xl">L&apos;essentiel en un coup d&apos;œil</h2>
      <ul className="mt-5 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {items.map((it) => (
          <li key={it.label} className="pj-card !transform-none !p-0 overflow-hidden">
            {(() => {
              const body = (
                <>
                  <span className="flex items-start justify-between gap-2">
                    <Icon name={it.icon} size={28} />
                    {it.target && <span aria-hidden className="text-muted text-sm transition-transform group-hover:translate-x-0.5 group-hover:text-text"><IconNext /></span>}
                  </span>
                  <p className="text-sm text-muted mt-3">{it.label}</p>
                  <p className={`mt-1 font-bold leading-snug ${it.muted ? "text-base text-muted" : "text-lg sm:text-xl"}`}>{it.value}</p>
                  <p className="text-xs sm:text-sm text-muted mt-1 leading-snug">{it.note}</p>
                </>
              );
              return it.target ? (
                <JumpTo target={it.target} row={it.row} label={`${it.label} : voir le détail`} className="group block h-full p-4 sm:p-5 hover:bg-panel transition-colors">{body}</JumpTo>
              ) : <div className="p-4 sm:p-5">{body}</div>;
            })()}
          </li>
        ))}
      </ul>
    </section>
  );
}

const TIER_WORDS = ["Usage essentiel", "Polyvalent, sans excès", "Polyvalent", "Haut de gamme", "Très haut de gamme"];
const TIER_TEXT = [
  "Convient aux messages, appels, à la navigation et à la vidéo. Les jeux 3D récents seront limités.",
  "Convient aux usages courants et aux jeux simples ; les applications lourdes peuvent ralentir.",
  "À l'aise au quotidien ; les jeux exigeants restent possibles avec des réglages graphiques réduits.",
  "Très à l'aise au quotidien, en photo et dans la plupart des jeux 3D.",
  "Parmi les puces les plus rapides mesurées : jeux 3D exigeants, montage vidéo et multitâche.",
];
/** Libellé public d'un niveau ; une estimation n'est jamais présentée au niveau de la meilleure puce du marché. */
export const tierWord = (tier: number, estimated: boolean) => (estimated ? `${TIER_WORDS[Math.min(tier, 4) - 1]} (à confirmer)` : TIER_WORDS[tier - 1]);

/**
 * Performances : un seul repère en cinq niveaux. Le curseur n'est placé que sur une mesure publiée ; une puce
 * estimée (pas de test comparable) n'a pas de position précise.
 */
export function Performance({ chip, tier, estimated }: { chip: string | null; tier: number | null; estimated: boolean }) {
  if (!chip) return null;
  const placed = tier !== null && !estimated;
  return (
    <section aria-labelledby="perf" className="mt-12">
      <h2 id="perf" className="display text-2xl sm:text-3xl scroll-mt-24">Performances</h2>
      <div className="pj-card !transform-none mt-5 p-5 sm:p-8">
        <div className="flex items-center gap-3"><Icon name="chip" size={30} /><span className="font-semibold">Puissance du processeur</span></div>
        <p className="display text-3xl sm:text-5xl mt-4">{chip}</p>
        <p className="text-lg sm:text-xl font-semibold mt-2">{tier ? tierWord(tier, estimated) : "Niveau non évalué"}</p>
        <div className="mt-6" role="img" aria-label={placed ? `Niveau ${tier} sur 5 : ${TIER_WORDS[tier! - 1]}` : "Position non mesurée"}>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} className={`relative h-2.5 rounded-full ${placed && n <= tier! ? "bg-text" : "bg-line"}`} style={placed && n <= tier! ? { opacity: 0.25 + n * 0.15 } : undefined}>
                {placed && n === tier && <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 size-5 rounded-full bg-text ring-4 ring-panel" />}
              </span>
            ))}
          </div>
          <div className="flex justify-between text-xs sm:text-sm text-muted mt-3"><span>Usage essentiel</span><span>Polyvalent</span><span>Référence du marché</span></div>
        </div>
        <div className="border-t border-line mt-6 pt-5 text-sm text-muted space-y-1.5 leading-relaxed">
          <p className="text-text font-semibold text-base">Ce que cela signifie</p>
          {placed ? (
            <>
              <p>{TIER_TEXT[tier! - 1]}</p>
            </>
          ) : (
            <p>Nous n’avons pas de mesure comparable confirmée pour cette puce.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export interface UsageTests { light: string | null; classic: string | null; intense: string | null; screenTime: string | null; source: string; protocol: string; date: string }

/**
 * Autonomie au quotidien : tests indépendants détaillés d'abord ; sinon un constat sobre. La mesure EPREL est
 * repliée avec son contexte ; aucune conversion mAh ou EPREL → jours d'utilisation.
 */
export function Battery({ tests, testsListed, capacity, charge, cycles, energyClass, eprelHours, editorialAutonomy }: { tests: UsageTests | null; testsListed: boolean; capacity: string | null; charge: string | null; cycles: string | null; energyClass: string | null; eprelHours: string | null; editorialAutonomy?: string }) {
  const reading = editorialAutonomy ? autonomyReading(editorialAutonomy) : null;
  const extras = ([["Capacité", capacity], ["Recharge", charge], ["Durabilité", cycles], ["Classe énergétique", energyClass]] as const).filter(([, v]) => v);
  return (
    <section aria-labelledby="autonomie" className="mt-12">
      <h2 id="autonomie" className="display text-2xl sm:text-3xl scroll-mt-24">Combien de temps tient la batterie ?</h2>
      {tests ? (
        <ul className="mt-5 space-y-3">
          {([["Usage léger", "Messages, appels et navigation occasionnelle", tests.light], ["Usage classique", "Vidéo, réseaux sociaux et photos", tests.classic], ["Usage intensif", "Jeux, GPS, vidéos et utilisation prolongée", tests.intense], ["Temps d'écran", tests.protocol, tests.screenTime]] as const)
            .filter(([, , v]) => v).map(([t, d, v]) => (
              <li key={t} className="pj-card !transform-none p-5 flex items-center justify-between gap-4">
                <span><span className="block font-bold text-lg">{t}</span><span className="block text-sm text-muted">{d}</span></span>
                <span className="display text-2xl sm:text-3xl text-right">{v}</span>
              </li>
            ))}
          <li className="text-xs text-muted">Test indépendant : {tests.source}, {tests.date}.</li>
        </ul>
      ) : (
        <div className="pj-card !transform-none mt-5 p-5 flex items-start gap-3">
          <Icon name="battery" className="shrink-0 mt-0.5" />
          <p>
            <span className="font-semibold">{editorialAutonomy ? "Autonomie au quotidien : ce que disent les sources" : "Autonomie quotidienne non documentée"}</span>
            <span className="block text-sm text-muted mt-0.5">
              {reading ? <>{reading.practical.length ? reading.practical.join(" ") : "Pas de durée quotidienne chiffrée et isolée dans cet avis."} {reading.observations.join(" ")} <a href="#avis-autonomie" className="underline">Voir les sources et l’avis complet</a>.</> : testsListed
                ? <>Des tests indépendants sont référencés, mais sans mesure détaillée exploitable (durée par usage ou temps d&apos;écran). <a href="#tests" className="underline">Voir les avis des tests</a></>
                : "Aucune mesure détaillée d'autonomie en usage réel n'est encore référencée pour ce modèle."}
            </span>
          </p>
        </div>
      )}
      {!tests && reading && reading.supplemental.length>0 && <details className="mt-3 text-sm text-muted"><summary className="cursor-pointer min-h-11 font-medium">Autres mesures, recharge et limites</summary><p className="leading-relaxed">{reading.supplemental.join(" ")}</p></details>}
      {extras.length > 0 && (
        <details className="mt-3 text-sm text-muted"><summary className="cursor-pointer min-h-11 font-medium py-2">Capacité, recharge et durée de vie de la batterie</summary>
          <dl className="mt-1 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {extras.map(([k, v]) => (
              <div key={k} className="pj-card !transform-none p-4"><dt className="text-sm text-muted">{k}</dt><dd className="display text-xl sm:text-2xl mt-1">{v}</dd></div>
            ))}
          </dl>
          <p className="mt-2">Les mAh indiquent la capacité de la batterie, pas combien de temps elle tient en usage réel.</p>
        </details>
      )}
      {eprelHours && (
        <div className="mt-3">
          <Fold id="eprel" title="Mesure européenne et protocole de test">
            <p>Endurance déclarée sur l&apos;étiquette énergie européenne (EPREL) : <strong>{eprelHours} par cycle de charge</strong>.</p>
            <p className="text-sm text-muted mt-2 leading-relaxed">
              Ce protocole standardisé enchaîne des périodes d&apos;activité (appels, navigation, vidéo) et de veille, jusqu&apos;à épuisement de la batterie.
              Il sert à comparer les téléphones entre eux dans les mêmes conditions. Il ne correspond ni au temps d&apos;écran, ni à une garantie d&apos;autonomie au quotidien.
            </p>
          </Fold>
        </div>
      )}
    </section>
  );
}

/** Repères rapides : les points clés réellement documentés, distincts de l'avis détaillé. */
export function Advice({ pros, cons, flaws = [], hasDetailedReview = false }: { pros: string[]; cons: string[]; flaws?: { texte: string; sources: { source: string; url: string }[] }[]; hasDetailedReview?: boolean }) {
  const { visible, showPros, showCons } = adviceDisplay(pros.length, cons.length, flaws.length, hasDetailedReview);
  if (!visible) return null;
  const col = (tone: "positive" | "caution", title: string, list: string[], empty: string, extra?: { texte: string; sources: { source: string; url: string }[] }[]) => {
    const items = [
      ...list.map((x) => {
        const sep = x.indexOf(": ");
        return <li key={x}>{sep > 0 ? <><strong>{x.slice(0, sep + 1)}</strong>{" "}{x.slice(sep + 2)}</> : x}</li>;
      }),
      ...(extra ?? []).map(f => <li key={f.texte}>{f.texte}{" "}<span className="pj-advice-source">(relevé par {f.sources.map((s, k) => <span key={s.url}>{k ? ", " : ""}<a className="underline" href={s.url} target="_blank" rel="noopener noreferrer">{s.source}</a></span>)})</span></li>)
    ];
    const limit = tone === "positive" ? 3 : 2;
    return <div data-tone={tone} className="pj-card pj-advice-card !transform-none p-5 sm:p-6">
      <h3 className="pj-advice-card-title">
        <span className="pj-advice-mark" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {tone === "positive" ? <path d="m3.5 8 3 3 6-6" /> : <><path d="M8 3.5v5" /><circle cx="8" cy="11.5" r=".75" fill="currentColor" stroke="none" /></>}
          </svg>
        </span>
        {title}
      </h3>
      {items.length ? <>
        <ul className="pj-advice-list">{items.slice(0, limit)}</ul>
        {items.length > limit && <details className="pj-advice-more"><summary className="cursor-pointer min-h-11 flex items-center">Afficher la suite ({items.length - limit})<span className="sr-only"> · {title}</span></summary><ul className="pj-advice-list">{items.slice(limit)}</ul></details>}
      </> : <p className="mt-3 text-sm text-muted">{empty}</p>}
    </div>;
  };
  return (
    <section aria-labelledby="avis" className="mt-12 pj-fiche-advice">
      <h2 id="avis" className="display text-2xl sm:text-3xl">À retenir</h2>
      <div className={`mt-5 grid gap-3 sm:gap-4${showPros && showCons ? " md:grid-cols-2" : ""}`}>
        {showPros && col("positive", "Points forts", pros, "Atouts encore insuffisamment documentés : consulte les caractéristiques détaillées.")}
        {showCons && col("caution", "À considérer", cons, "Limites encore insuffisamment documentées : vérifie les tests publiés et les caractéristiques détaillées avant d'acheter.", flaws)}
      </div>
    </section>
  );
}

export interface IndexScore { label: string; value: number }

/**
 * Indices GUIDEPHONE (rapport qualité-prix, etc.) : emplacement prêt, replié par défaut. N'affiche que des indices
 * réellement calculés ; aucun indice → rien n'est affiché (pas de note fictive).
 */
export function Indices({ scores }: { scores: IndexScore[] }) {
  if (!scores.length) return null;
  return (
    <Fold id="indices" title="Les indices GuidePhone">
      <ul className="space-y-5">
        {scores.map((s) => (
          <li key={s.label}>
            <div className="flex justify-between font-semibold"><span>{s.label}</span><span className="tabular-nums">{s.value}</span></div>
            <div className="mt-2 h-2 rounded-full bg-line"><div className="h-full rounded-full bg-text" style={{ width: `${s.value}%` }} /></div>
          </li>
        ))}
      </ul>
    </Fold>
  );
}

/** Section dépliable sobre (titre + chevron), pour les informations secondaires. */
export function Fold({ id, title, children, open = false }: { id: string; title: string; children: ReactNode; open?: boolean }) {
  return (
    <details id={id} className="group border border-line rounded-2xl bg-panel scroll-mt-20" open={open}>
      <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer px-5 py-4 min-h-[56px] flex items-center justify-between gap-4 font-semibold text-base sm:text-lg">
        <span>{title}</span>
        <Icon name="chevron" className="shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-6 pt-1">{children}</div>
    </details>
  );
}
