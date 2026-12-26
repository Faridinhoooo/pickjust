import Link from "next/link";
import { IconDown, IconExternal, IconNext } from "@/components/Icons";
import { SecurityLine, Thumb } from "@/components/ui";
import { CONDITION_LABELS, rangeEvidence, type Answers, type Choice, type Entry, type Recommendation } from "@/lib/engine";
import { dateTimeFr, euros, sourceLabel, storageLabel } from "@/lib/format";
import { priceStatus } from "@/lib/price";
import type { MediaRow, OfferRow } from "@/lib/queries";
import { relevantOfferGroups, type ResultOfferGroup, type resultOfferGroups } from "@/lib/result-offers";
import { offerRel } from "@/lib/site-config";
import { keepYearsVerdict } from "@/lib/support";
import { toParams } from "@/lib/answers";

const countLabel = (n: number, noun: string) => `${n} ${noun}${n === 1 ? "" : "s"}`;
const fiche = (e: Entry) => `/telephone/${e.model.id}?${e.config.storage_gb ? `go=${e.config.storage_gb}&` : ""}etat=${e.offer.condition}`;
const shortDate = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: "Europe/Paris" });
const offerDate = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });
const capacity = (e: Entry) => e.offer.capacity_status === "prix_de_depart" || !e.config.storage_gb ? "Capacité à vérifier" : storageLabel(e.config.storage_gb);

function OfferLine({ e, budget, showVariant }: { e: Entry; budget: number; showVariant: boolean }) {
  const p = priceStatus(e.offer, budget);
  const confirmed = p.kind === "total";
  const variant = e.offer as Entry["offer"] & Partial<Pick<OfferRow, "variant_label" | "color">>;
  const source = e.offer.source === "releve-manuel" ? "Relevé de prix conservé" : sourceLabel(e.offer.source);
  const seller = e.offer.seller;
  const platform = e.offer.platform && e.offer.platform !== seller ? e.offer.platform : null;
  return (
    <li data-result-offer={e.offer.id} data-result-kind={confirmed ? "confirmed" : "verify"} className="grid gap-1 py-2.5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
        <div className="min-w-0">
          <p className="font-semibold text-sm leading-tight break-words">{seller}</p>
          {platform && <p className="text-xs text-muted leading-tight mt-0.5 break-words">{platform}</p>}
          <p className="text-xs text-muted leading-tight mt-1">
            {capacity(e)} · {CONDITION_LABELS[e.offer.condition]}{e.offer.grade ? ` · ${e.offer.grade}` : ""}
            {variant.color ? ` · ${variant.color}` : ""}
          </p>
          {showVariant && !variant.color && variant.variant_label && <p className="text-xs text-muted mt-0.5 break-words">{variant.variant_label}</p>}
        </div>
        <div className="text-right leading-tight">
          <strong className="block font-semibold text-base tabular-nums whitespace-nowrap">{euros(p.amount)}</strong>
          <span className={`block text-xs mt-1 ${confirmed ? "text-ok" : "text-warn"}`}>
            {confirmed ? "Frais inclus" : p.kind === "depart" ? "Prix de départ" : "Frais à vérifier"}
          </span>
        </div>
      </div>
      <p className="text-xs text-muted leading-tight">
        Relevé le <time dateTime={e.offer.checked_at} title={`${dateTimeFr(e.offer.checked_at)} · ${source}`}>{offerDate.format(new Date(e.offer.checked_at))}</time>
        {confirmed && e.offer.shipping === 0 && " · Livraison gratuite"}
        {e.offer.stock !== "en_stock" && " · Disponibilité à confirmer"}
        <span className="sr-only"> · {source}{e.offer.variant_check === "ok" ? " · variante retrouvée chez le vendeur" : ""}</span>
      </p>
      {!confirmed && p.budgetNote && <p className="text-xs text-warn leading-tight">{p.budgetNote}</p>}
      {!confirmed && e.offer.shipping_note && <p className="text-xs text-muted leading-tight">{e.offer.shipping_note}</p>}
      <div className="flex items-center justify-between gap-2">
        <a href={fiche(e)} aria-label="Fiche de cette variante" className="inline-flex items-center gap-1 min-h-[44px] min-w-[44px] text-sm font-semibold text-red hover:underline underline-offset-2">
          Fiche <IconNext />
        </a>
        <a href={e.offer.url} target="_blank" rel={offerRel()} className={`btn ${confirmed ? "btn-primary" : "btn-ghost"} min-h-[44px] text-sm whitespace-normal`}>
          {confirmed ? "Voir l’offre" : "Vérifier l’offre"} <IconExternal /><span className="sr-only"> chez {seller} (nouvel onglet)</span>
        </a>
      </div>
    </li>
  );
}

/** Repère documenté pour un modèle hors podium, sans lui inventer un avantage relatif. */
function priorityFact(e: Entry, answers: Answers): string | null {
  const s = e.model.specs;
  const number = (v: unknown) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v.toLocaleString("fr-FR") : null;
  const text = (v: unknown) => typeof v === "string" && v.trim().length > 0 && v.length <= 60 ? v : null;
  switch (answers.priorities[0]) {
    case "autonomie": {
      const h = number(e.model.measured.autonomy_h), mah = number(s.battery_mah);
      return h ? `Étiquette énergie européenne : ${h} h par charge (valeur déclarée par le fabricant).`
        : mah ? `Batterie annoncée : ${mah} mAh (ce n’est pas une durée d’autonomie).` : null;
    }
    case "photo": {
      const zoom = typeof s.optical_zoom === "number" && s.optical_zoom > 1 ? number(s.optical_zoom) : null;
      return zoom ? `Zoom optique annoncé : ${zoom}×.` : s.ois === true ? "Stabilisation optique annoncée." : null;
    }
    case "video": return text(s.video) ? `Modes vidéo annoncés : ${text(s.video)}.` : null;
    case "fluidite": return number(s.refresh_hz) ? `Fréquence d’écran annoncée : ${number(s.refresh_hz)} Hz.` : null;
    case "ecran": {
      const inch = number(s.screen_in), tech = text(s.screen_tech);
      return inch ? `Écran annoncé : ${inch}″${tech ? `, ${tech}` : ""}.` : null;
    }
    case "jeux": return text(s.chip) ? `Puce annoncée : ${text(s.chip)}.` : null;
    case "une_main": {
      const w = number(s.width_mm), g = number(s.weight_g);
      return w && g ? `Dimensions et poids annoncés : ${w} mm de large, ${g} g.` : null;
    }
    case "resistance": return text(s.ip) ? `Indice de protection annoncé : ${text(s.ip)}.` : null;
    default: return null;
  }
}

function ModelRow({ row, thumb, recommended, pick, choice, answers }: {
  row: ResultOfferGroup; thumb: MediaRow | null; recommended: boolean; pick?: Recommendation; choice?: Choice; answers: Answers;
}) {
  const { model, featured, offers } = row;
  const confirmed = featured.kind !== "frais";
  // La phrase existante décrit une sélection réelle, jamais une supériorité inventée pour les autres modèles.
  const why = choice?.offer.id === featured.offer.id && confirmed && choice.kind !== "date" ? choice.why
    : pick?.offer.id === featured.offer.id ? pick.why : priorityFact(featured, answers);
  const brief = why && why.length > 130 ? priorityFact(featured, answers) ?? why : why;
  return (
    <li className="min-w-0">
      <details className="group/model min-w-0 rounded-2xl border border-line bg-panel overflow-hidden" data-result-model={model.id}>
        <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer px-3 py-2 grid grid-cols-[44px_minmax(0,1fr)_auto] gap-2.5 max-[359px]:gap-1.5 max-[359px]:px-2 items-center min-h-[64px] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-red">
          <Thumb media={thumb} alt={model.name} brandId={model.brand_id} seed={model.id} form={model.form_factor} size={44} />
          <div className="min-w-0">
            <span className="block font-semibold text-sm sm:text-base leading-tight break-words">{model.name}</span>
            <span className="block text-xs text-muted mt-1">{capacity(featured)} · {CONDITION_LABELS[featured.offer.condition]}</span>
            <span className="block text-xs text-muted">{countLabel(offers.length, "offre")} · {shortDate.format(new Date(featured.offer.checked_at))}</span>
            {recommended && <span className="block text-xs text-red">Notre sélection</span>}
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="text-right leading-tight">
              <strong className="block text-base font-semibold tabular-nums whitespace-nowrap">{euros(featured.total)}</strong>
              <span className={`block text-[11px] leading-tight ${confirmed ? "text-ok" : "text-warn"}`}>{confirmed ? "Frais inclus" : featured.offer.capacity_status === "prix_de_depart" ? "Prix de départ" : "Total à vérifier"}</span>
            </div>
            <IconDown className="text-muted transition-transform group-open/model:rotate-180 max-[359px]:w-3 max-[359px]:h-3 shrink-0" />
          </div>
        </summary>
        <div className="px-3 sm:px-4 pb-1 border-t border-line">
          {brief && <p className="text-sm leading-snug pt-2.5 pb-1">{brief}</p>}
          {pick && answers.keepYears && <div className="text-sm text-muted pt-2.5"><SecurityLine d={pick.security} /><p>{keepYearsVerdict(answers.keepYears, pick.security).text}</p></div>}
          <ul className="divide-y divide-line" aria-label={`Offres pour ${model.name}`}>
            {offers.map(e => <OfferLine key={e.offer.id} e={e} budget={answers.budget}
              showVariant={offers.some(other => other.offer.id !== e.offer.id && other.config.id === e.config.id && other.offer.seller === e.offer.seller
                && other.offer.condition === e.offer.condition && other.offer.grade === e.offer.grade)} />)}
          </ul>
          {/* Les autres comparateurs et vendeurs restent accessibles depuis la fiche de la variante exacte. */}
        </div>
      </details>
    </li>
  );
}

export function ResultOffers({ groups, answers, choices, picks, thumbs, today }: {
  groups: ReturnType<typeof resultOfferGroups>; answers: Answers; choices: Choice[]; picks: Recommendation[]; thumbs: Map<string, MediaRow>; today: Date;
}) {
  if (!groups.rows.length) return null;
  const recommended = new Set(choices.map(c => c.model.id));
  const picksByModel = new Map(picks.map(p => [p.model.id, p]));
  const choicesByModel = new Map(choices.map(c => [c.model.id, c]));
  const { primary, other, premium } = relevantOfferGroups(groups, answers, today, [...recommended], choices.some(c => rangeEvidence(c.model, today).level === "haut"));
  const showCompare = picks.length > 1 && (picks.length !== choices.length || picks.some(p => !choices.some(c => c.model.id === p.model.id && c.config.storage_gb === p.config.storage_gb && c.offer.condition === p.offer.condition)));
  const compareInPrimary = picks.every(p => primary.rows.some(row => row.model.id === p.model.id));
  const panel = (group: ReturnType<typeof resultOfferGroups>, title: string, secondary = false) => {
    const { rows, confirmedCount, verifyCount, offerCount } = group;
    if (!rows.length) return null;
    return (
      <details className="group/offers min-w-0 rounded-3xl bg-panel/70 border border-line" open={!secondary && !choices.length} data-result-group={secondary ? "other" : "primary"}>
        <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer px-4 sm:px-6 py-4 min-h-[68px] flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-red rounded-3xl">
          <span className="min-w-0">
            <span className="block font-semibold text-base sm:text-lg">{title} <span className="text-muted font-normal">· {countLabel(offerCount, "offre")}</span></span>
            <span className="block text-sm mt-1">
              {confirmedCount > 0 && <span className="text-ok">{countLabel(confirmedCount, "offre")} frais inclus</span>}
              {confirmedCount > 0 && verifyCount > 0 && " · "}
              {verifyCount > 0 && <span className="text-warn">{countLabel(verifyCount, "offre")} à vérifier</span>}
            </span>
          </span>
          <IconDown className="text-red transition-transform group-open/offers:rotate-180 shrink-0" />
        </summary>
        <div className="px-3 sm:px-5 pb-4 grid grid-cols-1 gap-3">
          <p className="text-sm text-muted px-1">
            {secondary ? "Ces modèles respectent tes critères obligatoires et ton plafond, mais ne sont pas retenus comme haut de gamme prouvé. Ils restent consultables si tu souhaites élargir ta recherche." : premium ? "Haut de gamme selon les caractéristiques documentées, classés selon tes priorités. Appuie sur un modèle pour voir ses offres." : "Tri par certitude du prix, puis place dans la sélection et prix croissant. Certains modèles répondent moins bien à tes priorités. Appuie sur un modèle pour voir ses offres."}
          </p>
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-2 items-start" aria-label="Modèles et offres">
            {rows.map(row => <ModelRow key={row.model.id} row={row} thumb={thumbs.get(row.model.id) ?? null} recommended={choicesByModel.get(row.model.id)?.offer.id === row.featured.offer.id} pick={picksByModel.get(row.model.id)} choice={choicesByModel.get(row.model.id)} answers={answers} />)}
          </ul>
          {showCompare && (secondary ? !compareInPrimary : compareInPrimary) && <Link href={`/comparer?ids=${picks.map(p => `${p.model.id}:${p.config.storage_gb}:${p.offer.condition}`).join(",")}&${toParams(answers)}`} className="btn btn-ghost justify-self-start max-w-full min-w-0 text-sm min-h-[44px] whitespace-normal">Comparer les {picks.length} choix aux frais inclus{secondary ? " (toutes gammes)" : ""}</Link>}
        </div>
      </details>
    );
  };
  return (
    <section aria-label="Modèles et offres" className="mt-6 mb-8 scroll-mt-24 grid gap-3" id="toutes-les-offres">
      {panel(primary, premium ? `Voir ${primary.rows.length === 1 ? "le modèle" : `les ${countLabel(primary.rows.length, "modèle")}`} haut de gamme` : `Inventaire hors classement · Voir ${primary.rows.length === 1 ? "le modèle" : `les ${countLabel(primary.rows.length, "modèle")}`}`)}
      {panel(other, `Voir ${other.rows.length === 1 ? "le modèle" : `les ${countLabel(other.rows.length, "modèle")}`} d’autres gammes`, true)}
    </section>
  );
}
