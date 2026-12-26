import { IconCheck, IconCross, IconDown, IconExternal } from "@/components/Icons";
import { Podium, PodiumCard } from "@/components/Podium";
import { galaxyRange } from "@/lib/galaxy";
import Link from "next/link";
import type { Answers, Choice } from "@/lib/engine";
import { CONDITION_LABELS, formatMatches, rangeEvidence, rangeMode, waterDigit } from "@/lib/engine";
import { PREMIUM_AUTO_FROM } from "@/lib/weights";
import { SIZE_LABELS } from "@/lib/size";
import { dateFr, euros, storageLabel } from "@/lib/format";
import { CHIP_LEVELS, percentileBelow, position, type Scales } from "@/lib/scales";
import { normalizeChip } from "@/lib/chips";
import { bestNorms, GamingAdvice, Tradeoffs } from "@/components/Advice";
import { ShareButton } from "@/components/ShareButton";
import { PhoneVisual } from "@/components/PhoneVisual";
import { cardVisual } from "@/lib/visual";
import { ShopLinks } from "@/components/ShopLinks";
import { usedLinks } from "@/lib/shop-links";
import type { MediaRow, UsedMarketOption } from "@/lib/queries";
import { concessions, explainChoices, le } from "@/lib/explain";
import { reviewChoices } from "@/lib/review";
import { ASPECTS, aspectPhrase, reviewDisplayVerdict, reviewHasDissent, reviewVoteDetail, reviewEditorialReference } from "@/lib/reviews";
import { approvedReview } from "@/components/ApprovedReview";
import { buyerPoints } from "@/lib/buyerBrief";
import { toParams, withPatch } from "@/lib/answers";
import { PriceTag } from "@/components/PriceTag";
import { DATED_LABELS } from "@/lib/dated-prices";

/** Prix daté : montant relevé, date, et l'avertissement, affichés ensemble sans clic (jamais « dans ton budget »). */
export function DatedPriceTag({ c, size = "lg" }: { c: Choice; size?: "lg" | "xl" }) {
  if (!c.dated) return null;
  return (
    <div className="leading-tight" data-price-kind="date">
      <p className={`font-extrabold tabular-nums ${size === "xl" ? "text-3xl" : "text-2xl"}`}>{euros(c.dated.amount)}</p>
      <p className="text-sm mt-1">{DATED_LABELS.lastSeenDate(dateFr(c.dated.observedAt))}</p>
      <p className="text-sm font-semibold text-warn">{DATED_LABELS.verify}</p>
    </div>
  );
}

/** Nombre de prix vérifiés, de totaux non confirmés (livraison inconnue) et de prix datés, près du titre. */
function PriceKinds({ choices, confirmedOfferCount }: { choices: Choice[]; confirmedOfferCount: number }) {
  const dated = choices.filter((c) => c.kind === "date").length;
  const frais = choices.filter((c) => c.kind !== "date" && c.total === null).length;
  if (!dated && !frais) return null;
  const ok = choices.length - dated - frais;
  const parts = [
    ok ? `${ok} prix vérifié${ok > 1 ? "s" : ""}` : null,
    frais ? `${frais} livraison${frais > 1 ? "s" : ""} à vérifier` : null,
    dated ? `${dated} prix daté${dated > 1 ? "s" : ""} à confirmer` : null,
  ].filter(Boolean).join(" · ");
  const lead = ok === 0 ? (frais ? "Aucun total vérifié aujourd'hui parmi ces choix." : `${DATED_LABELS.noneToday} parmi ces choix.`) : null;
  return (
    <p role="note" className="mt-2 text-sm" data-price-counts={`${ok}/${frais}/${dated}`}>
      {lead && <span className="font-semibold">{lead} </span>}<span className="font-semibold">{parts}.</span>{" "}
      <span className="text-muted">{ok === 0 && choices.some((c) => c.datedLead) ? "Pistes sans total comparable : aucune n'est désignée comme la moins chère." : [frais ? "Livraison à vérifier : le total n'est pas confirmé, le budget n'est pas garanti." : null, dated ? "Un prix relevé à une date passée peut avoir changé : vérifie-le chez le vendeur." : null].filter(Boolean).join(" ")}</span>{" "}
      {ok === 0 && confirmedOfferCount > 0 && <span className="text-muted">Dans le détail des résultats : {confirmedOfferCount} offre{confirmedOfferCount > 1 ? "s" : ""} aux frais inclus.</span>}
    </p>
  );
}

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const dec = (v: number) => String(v).replace(".", ",");

const PRIO_PROFILE: Record<string, string> = {
  video: "la vidéo", fluidite: "la fluidité", ecran: "la qualité d'écran", resistance: "la résistance",
  photo: "la photo", autonomie: "l'autonomie", jeux: "les jeux", une_main: "un format maniable", longevite: "la durée de vie", prix: "le prix le plus bas",
};

/** En-tête des résultats : budget, profil et priorités dans un seul encadré, pour voir le premier téléphone dès l'arrivée. */
function Brief({ answers: a }: { answers: Answers }) {
  const order = a.priorities.map((p) => PRIO_PROFILE[p].replace(/^(la |le |l'|les |un )/, ""));
  const bits = [
    order.join(", puis "),
    a.usage ? `usage ${a.usage === "leger" ? "léger" : a.usage === "moyen" ? "régulier" : "intensif"}` : null,
    a.size ? (a.size === "compact" ? "écran compact" : a.size === "grand" ? "grand écran" : a.size === "pliable" ? "format pliable" : "écran standard") : null,
    a.forWho ? (a.forWho === "enfant" ? "pour un enfant ou un ado" : "pour un proche âgé") : null,
    a.minStorage ? `${storageLabel(a.minStorage)} minimum` : null,
    a.keepYears ? `à garder ${a.keepYears} an${a.keepYears > 1 ? "s" : ""}` : null,
    a.os === "ios" ? "iPhone" : a.os === "android" ? "Android" : null,
  ].filter(Boolean).join(" · ");
  const extras = [a.preferZoom && a.priorities.includes("photo") ? "Zoom optique" : null, a.preferOis && a.priorities.includes("video") ? "Stabilisation optique" : null].filter(Boolean);
  const others = a.priorities.slice(1);
  return (
    <div className="pj-brief">
      <p className="pj-brief-title">Ton profil</p>
      <p className="pj-brief-budget">
        <span>Budget max</span> <strong className="tabular-nums">{euros(a.budget)}</strong>
        <a href="#reponses">Modifier mes réponses</a>
      </p>
      <p className="pj-brief-profile"><span className="sr-only">Ton profil : </span>{bits.charAt(0).toUpperCase() + bits.slice(1)}{extras.length > 0 && <> · {extras.join(" et ")} privilégiés</>}</p>
      {others.length > 0 && (
        <div className="pj-brief-switch">
          <span>Mettre en premier</span>
          {others.map((p, i) => (
            <Link key={p} prefetch={false} scroll={false}
              href={`/resultats?${withPatch(a, { priorities: [p, ...a.priorities.filter((x) => x !== p)] })}&rangInitial=${i + 2}`}>
              {PRIO_SHORT[p]}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

const PRIO_SHORT: Record<string, string> = {
  video: "Vidéo", fluidite: "Fluidité", ecran: "Écran", resistance: "Résistance", photo: "Photo",
  autonomie: "Autonomie", jeux: "Jeux", une_main: "Format maniable", longevite: "Durée de vie", prix: "Prix bas",
};

function Gauge({ value, label, detail, from, to }: { value: number; label: string; detail: string; from: string; to: string }) {
  const pct = Math.round(value * 100);
  return (
    <div className="mt-1.5">
      <div className="relative h-1.5 bg-panel-2 rounded-full overflow-hidden" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={label} aria-valuetext={detail}>
        <div className="absolute inset-y-0 left-0 rounded-full bg-[var(--pj-blue)]" style={{ width: `${pct}%` }} />
        {[25, 50, 75].map((t) => <span key={t} aria-hidden className="absolute inset-y-0 w-px bg-page/80" style={{ left: `${t}%` }} />)}
      </div>
      <p className="pj-gauge-scale"><span>{from}</span><span>{to}</span></p>
      <p className="pj-gauge-detail">{detail}</p>
    </div>
  );
}

/** Ce qui a compté, pour un modèle, quand le téléphone est destiné à un enfant ou à un proche âgé. */
function forWhoFacts(c: Choice, forWho: "enfant" | "senior"): string {
  const sp = c.model.specs;
  if (forWho === "enfant") {
    const w = waterDigit(sp.ip);
    const drop = typeof sp.eu_drop_class === "string" ? `, classe ${sp.eu_drop_class} pour la tenue aux chutes` : "";
    if (w !== null && w >= 7) return `étanche (${sp.ip})${drop}.`;
    if (w !== null) return `résistance à l'eau limitée (${sp.ip})${drop}. Une coque et une protection d'écran sont conseillées.`;
    return "étanchéité non communiquée. Une coque et une protection d'écran sont conseillées.";
  }
  const inch = c.model.form_factor === "pliable" ? null : num(sp.screen_in), mah = num(sp.battery_mah);
  const bits = [inch !== null ? `écran de ${dec(inch)}″` : null, mah !== null ? `batterie de ${mah.toLocaleString("fr-FR")} mAh` : null].filter(Boolean);
  return bits.length ? `${bits.join(", ")}.` : "taille d'écran et batterie non communiquées.";
}

/** Pour un enfant ou un proche âgé : ce que le classement a favorisé, puis ce qui a compté pour chaque modèle proposé. */
function ForWhoNote({ choices, answers }: { choices: Choice[]; answers: Answers }) {
  const who = answers.forWho;
  if (!who || !choices.length) return null;
  return (
    <div className="pj-forwho">
      <p className="pj-forwho-title">{who === "enfant" ? "Pourquoi ces choix pour un enfant ou un ado" : "Pourquoi ces choix pour un proche âgé"}</p>
      <p className="pj-forwho-text">
        {who === "enfant"
          ? "Un téléphone d'enfant tombe et prend l'eau plus souvent qu'un autre. Le classement donne donc plus de poids à la résistance : l'étanchéité d'abord, puis la tenue aux chutes quand le fabricant la publie."
          : "Pour un proche âgé, le téléphone doit se lire sans effort et tenir sans recharges à répétition. Le classement favorise donc les grands écrans, à partir de 6,6″, et l'autonomie."}
      </p>
      <ul className="pj-forwho-list">
        {choices.map((c) => <li key={c.model.id}><span className="font-semibold">{c.model.name}</span> · {forWhoFacts(c, who)}</li>)}
      </ul>
    </div>
  );
}

/** Compléments liés au profil précisé (usage, taille, stockage, durée) : seulement ce que la personne a demandé. */
function profileNotes(c: Choice, answers: Answers, s: Scales): string[] {
  const sp = c.model.specs;
  const out: string[] = [];
  const mah = num(sp.battery_mah), score = num(sp.chip_score), inch = num(sp.screen_in);
  if (answers.usage === "intensif" && (score !== null || mah !== null)) {
    const bits = [score !== null ? `une puce plus puissante que ${percentileBelow(score, s.chip.values)} % des modèles` : null, mah !== null && !answers.priorities.includes("autonomie") ? `une batterie de ${mah.toLocaleString("fr-FR")} mAh (plus grande que ${percentileBelow(mah, s.battery.values)} % des modèles)` : null].filter(Boolean);
    out.push(`Pour ton usage intensif : ${bits.join(" et ")}.`);
  } else if (answers.usage === "leger") {
    out.push("Pour un usage léger, inutile de payer une puissance que tu n'utiliserais pas : il couvre tes besoins.");
  }
  if (answers.size && (inch !== null || c.model.form_factor === "pliable")) {
    const ok = formatMatches(c.model, answers.size);
    const shown = inch !== null ? `Écran de ${dec(inch)}″` : "Format pliable";
    out.push(ok ? `${shown} : le format ${SIZE_LABELS[answers.size]} que tu cherches.`
      : `${shown} : hors du format ${SIZE_LABELS[answers.size]} souhaité.`);
  }
  if (answers.minStorage && c.config.storage_gb >= answers.minStorage) out.push(`${storageLabel(c.config.storage_gb)} de stockage, pour ton minimum de ${storageLabel(answers.minStorage)}.`);
  if (c.total !== null && c.kind !== "date") {
    const left = Math.round((answers.budget - c.total) * 100) / 100;
    if (left > 0) out.push(`${euros(left)} sous ton budget, frais inclus.`);
  }
  return out;
}

/** Lien vers la fiche, sur la configuration recommandée (capacité et état). */
export function ficheHref(c: Choice): string {
  const q = new URLSearchParams({ ...(c.config.storage_gb ? { go: String(c.config.storage_gb) } : {}), etat: c.offer.condition });
  return `/telephone/${c.model.id}?${q}`;
}

/** Comparateur pré-rempli : variantes recommandées dans l'ordre du classement, avec le contexte (budget, priorité…). */
export function compareHref(choices: Choice[], answers: Answers): string {
  const ids = choices.map((c) => [c.model.id, c.config.storage_gb, c.offer.condition].join(":")).join(",");
  return `/comparer?ids=${ids}&${toParams(answers)}`;
}

/**
 * Téléphones publiés sans offre vérifiée dans le budget, mais dont la cote d'occasion (prix demandés auprès de sources indépendantes) commence
 * sous le budget. Toujours à part des recommandations : une cote n'est jamais une offre.
 */
export function UsedMarketSection({ budget, options }: { budget: number; options: UsedMarketOption[] }) {
  if (!options.length) return null;
  return (
    <section aria-labelledby="a-trouver-occasion" className="pj-used-market rounded-2xl">
      <h3 id="a-trouver-occasion" className="display text-lg sm:text-xl">Autres modèles à rechercher</h3>
      <p className="text-sm text-muted mt-1 max-w-3xl">
        Cotes d’occasion d’après les annonces relevées auprès des sources autorisées. <strong className="text-text">Prix demandés, pas des offres vérifiées.</strong>
      </p>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
        {options.map((o) => (
          <li key={o.modelId} className="pj-used-card rounded-2xl p-4 grid gap-2 content-start">
            <p className="font-extrabold text-lg leading-tight"><Link href={`/telephone/${o.modelId}?go=${o.storageGb}`} className="hover:underline underline-offset-2">{o.name}</Link> <span className="text-sm font-bold text-muted">{storageLabel(o.storageGb)}</span></p>
            <div><p className="text-xs font-semibold text-muted">Fourchette observée</p><p className="pj-used-range tabular-nums">{euros(o.market.p25)} – {euros(o.market.p75)}</p></div>
            <p className="text-xs text-muted">Cote sur {o.market.count} annonces d&apos;occasion du {dateFr(o.market.from)} au {dateFr(o.market.to)}</p>
            <UsedLinks brand={o.brand} name={o.name} storage={o.storageGb} budget={budget} />
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted mt-3">Fourchette centrale : la moitié des annonces comparables (même modèle, même capacité, ni bloqué ni pour pièces) se situe entre ces deux prix. Vérifie l&apos;état de la batterie, la garantie et que le téléphone n&apos;est pas bloqué avant d&apos;acheter.</p>
    </section>
  );
}

/** Liens reconditionné (Back Market, mis en avant) puis occasion, filtrés jusqu'au budget. */
function UsedLinks({ brand, name, storage, budget }: { brand: string; name: string; storage?: number | null; budget: number }) {
  const [refurb, ...used] = usedLinks(brand, name, storage ?? null, budget);
  return (
    <div className="grid gap-1.5 text-sm">
      <a href={refurb.url} target="_blank" rel="noopener noreferrer nofollow" className="btn pj-offer-action min-h-[44px] text-sm justify-center w-full !whitespace-normal !px-4 text-center">
        Reconditionné sur Back Market <IconExternal /><span className="sr-only"> (nouvel onglet)</span>
      </a>
      <p className="text-muted">
        Occasion :{" "}
        {used.map((l, i) => (
          <span key={l.id}>{i > 0 && " · "}<a href={l.url} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-text">{l.id === "ebay" ? "eBay" : "Leboncoin"} ↗</a></span>
        ))}
      </p>
    </div>
  );
}

/** Intention de gamme : ce qui a été appliqué, et comment le désactiver (au-dessus des cartes). */
export function RangeNote({ answers, choices, today }: { answers: Answers; choices: Choice[]; today: Date }) {
  const mode = rangeMode(answers);
  const premium = choices.filter((c) => rangeEvidence(c.model, today).level === "haut").length;
  const off = <Link href={`/resultats?${withPatch(answers, { range: "meilleur" })}`} className="underline underline-offset-2">Voir le meilleur dans mon budget, toutes gammes</Link>;
  if (mode === "haut-auto") {
    if (premium > 0) return (
      <p role="note" className="mt-2 text-sm">
        <span className="font-semibold">Sélection premium.</span>{" "}
        <span className="text-muted">À partir de {euros(PREMIUM_AUTO_FROM)}, le premier choix privilégie les familles premium de référence dont les qualités techniques restent prouvées. Une option économique peut compléter ce choix si elle répond à tes priorités.</span>{" "}{off}
      </p>
    );
    return <p role="note" className="mt-2 text-sm"><span className="font-semibold">Aucun modèle de la sélection premium confirmé</span> <span className="text-muted">dans ton budget avec tes critères : voici les meilleurs choix disponibles.</span></p>;
  }
  if (mode === "haut-exige") return (
    <p role="note" className="mt-2 text-sm">
      <span className="font-semibold">Haut de gamme uniquement.</span>{" "}
      <span className="text-muted">Seuls les modèles issus des familles premium de référence dont les qualités techniques restent prouvées sont proposés.{answers.priorities[0] === "prix" ? " Le moins cher passe devant." : ""}</span>
    </p>
  );
  if (mode === "eco") {
    const p0 = answers.priorities[0];
    const met = p0 === "prix" || (choices[0]?.norms?.[p0] ?? 0) >= 0.5;
    return (
      <p role="note" className="mt-2 text-sm">
        <span className="font-semibold">Économiser au maximum.</span>{" "}
        <span className="text-muted">{met ? "La moins chère des offres qui répondent à ta priorité principale passe devant." : "Aucune offre ne répond pleinement à ta priorité principale : classement par pertinence."}</span>
      </p>
    );
  }
  return null;
}

/** Économies possibles hors haut de gamme, présentées à part du podium, avec leurs concessions. */
export function SavingsList({ savings, reference, answers }: { savings: Choice[]; reference: Choice; answers: Answers }) {
  if (!savings.length) return null;
  const ref = reference.total ?? reference.shown;
  return (
    <aside aria-labelledby="economies" className="rounded-3xl bg-panel border border-line p-5 sm:p-6">
      <h3 id="economies" className="font-bold text-lg">Économiser, avec des concessions</h3>
      <p className="text-sm text-muted mt-1">Hors haut de gamme, moins chers que la sélection ci-dessus. Ce ne sont pas des équivalents.</p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {savings.map((c) => {
          const lost = concessions(c, reference, answers);
          const price = c.total ?? c.shown;
          return (
            <li key={c.model.id} className="rounded-2xl bg-panel-2 p-4 text-sm grid gap-1">
              <Link href={ficheHref(c)} className="font-bold text-base hover:underline">{c.model.name}</Link>
              <span>{euros(price)}{c.total === null ? " (frais à vérifier)" : ""} · {euros(Math.round((ref - price) * 100) / 100)} de moins que {le(reference.model.name)}</span>
              <span className="text-muted">{lost.length ? `Concession : moins bon sur ${lost.map((p) => PRIO_PROFILE[p]).join(", ")}.` : "Pas de recul net sur tes priorités d'après les données disponibles ; la gamme reste inférieure."}</span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export function ChoicesSection({ photoNotes, showVerified, choices, answers, scales, thumbs, today, notice, savings = [], widened, confirmedOfferCount = 0, provisional = false }: { choices: Choice[]; answers: Answers; scales: Scales; thumbs: Map<string, MediaRow>; today: Date; notice?: string; savings?: Choice[]; widened?: React.ReactNode; confirmedOfferCount?: number; provisional?: boolean; photoNotes?: Map<string, React.ReactNode>; showVerified?: boolean }) {
  const lowest=Math.min(...choices.map(c=>c.kind==="date"?Infinity:c.total??Infinity));
  const leads = choices.length > 0 && choices.every((c) => c.datedLead);
  const ex = explainChoices(choices, answers, today);
  const reviews = reviewChoices(choices, answers, today);
  const best = bestNorms(choices);
  return (
    <section aria-labelledby="choix" className="grid grid-cols-1 gap-5">
      <div>
        <h1 id="choix" className="display text-[1.6rem] leading-tight sm:text-4xl">
          {leads ? <>Pistes à vérifier</> : choices[0]?.role === "mesure" ? <>{choices[0].kind === "date" ? "Notre piste selon les mesures disponibles" : "Notre choix selon les mesures disponibles"}</> : provisional ? <>Notre choix selon les données disponibles</> : choices.length > 1 ? <>Nos <span className="text-red">{choices.length} choix</span> pour toi</> : <>Notre choix pour toi</>}
        </h1>
        {/* Une seule ligne avant les téléphones : le N°1 doit être visible dès l'arrivée, le reste est sous les cartes. */}
        <p className="pj-res-recap">
          <span><strong className="tabular-nums">{euros(answers.budget)}</strong> max · {answers.priorities.map((p) => PRIO_SHORT[p]).join(", ")}</span>
          <a href="#reponses">Modifier</a>
        </p>
        {widened}
        {notice && <p role="status" className="pj-brief-notice mt-2"><strong>Même classement.</strong> {notice}</p>}
        <RangeNote answers={answers} choices={choices} today={today} />
        {(() => {
          // Préférence de format (non exigée) que tout ou partie du podium ne respecte pas : le dire avant les cartes.
          if (!answers.size || answers.sizeStrict) return null;
          const ok = choices.filter((c) => formatMatches(c.model, answers.size!)).length;
          if (ok === choices.length) return null;
          return (
            <p role="note" className="mt-2 text-sm">
              <span className="font-semibold">{ok} sur {choices.length} au format {SIZE_LABELS[answers.size]}.</span>{" "}
              <span className="text-muted">{ok === 0 ? "Aucun choix ne respecte ta préférence de format : le reste de tes critères a primé." : "Les autres ne respectent pas ta préférence de format."}</span>{" "}
              <Link href={`/resultats?${withPatch(answers, { sizeStrict: true })}`} className="underline underline-offset-2">N&apos;afficher que le format {SIZE_LABELS[answers.size]}</Link>
            </p>
          );
        })()}
      </div>
      <Podium count={choices.length} unranked={leads}>
        {choices.map((c, i) => {
          const sp = c.model.specs;
          const first = i === 0;
          const isDated = c.kind === "date";
          const margin=c.total!==null&&!isDated?Math.round((answers.budget-c.total)*100)/100:null;
          const cheapest = !first && !isDated && c.total === lowest && choices.every(v => v.total !== null && v.kind !== "date") && lowest < (choices[0].total ?? Infinity);
          const chip = normalizeChip(sp.chip) ?? (typeof sp.chip === "string" ? sp.chip : null);
          const tier = num(sp.chip_tier);
          const score = num(sp.chip_score);
          const ram = c.config.ram_gb ?? num(sp.ram_gb);
          const mah = num(sp.battery_mah);
          const energyHours = num(c.model.measured.autonomy_h);
          // Titre, « Voir la fiche » et lien vendeur mènent à la même configuration (capacité et état).
          const href = ficheHref(c);
          const item = ex.items[i];
          const rv = reviews[i];
          const editorial=approvedReview(c.model.id);
          const buyerNotes=buyerPoints({id:c.model.id,name:c.model.name,release:c.model.release_date,specs:sp,formFactor:c.model.form_factor,condition:c.offer.condition,editorial},answers.priorities,answers.size);
          return (
            <PodiumCard key={c.model.id} count={choices.length} index={i} model={c.model} unranked={leads} roleLabel={c.weakPrimary ? "Choix avec réserve" : c.role === "mesure" ? (isDated ? "Choix mesuré · prix à vérifier" : "Choix prioritaire selon les mesures") : c.role === "reference" ? (isDated ? "Autre piste · prix daté" : "Autre candidat selon les caractéristiques") : first && isDated && !leads ? "Piste à prix daté" : first && provisional && !leads ? "Choix provisoire" : c.role === "valeur" ? "Meilleur rapport qualité-prix" : c.role === "piste" ? "Piste à prix daté" : c.role === "alternative" ? "Alternative à examiner" : c.role === "avantage" ? "Un avantage différent" : undefined}>
                <Link href={href} tabIndex={-1} aria-hidden className={`pj-product block mx-auto overflow-hidden rounded-2xl ${first ? "w-[166px] sm:w-[178px]" : "w-[144px]"} aspect-[4/5]`}>
                  <PhoneVisual visual={cardVisual(thumbs.get(c.model.id) ?? null, c.model.form_factor, c.model.brand_id, c.model.id)} alt={c.model.name} stage bare caption eager={first} refurb={c.offer.condition === "reconditionne"} className="w-full h-full" />
                </Link>

                <div className="pj-pick-head">
                  <h3 className={`leading-tight ${first ? "display text-3xl sm:text-4xl" : "font-extrabold text-2xl"}`}><Link href={href} className="hover:underline">{c.model.name}</Link></h3>
                  <p className="text-sm text-muted mt-1">{[galaxyRange(c.model)?.label, c.config.storage_gb ? storageLabel(c.config.storage_gb) : "Capacité à vérifier", CONDITION_LABELS[c.offer.condition]].filter(Boolean).join(" · ")}</p>
                  <div className="pj-result-price" data-tone={isDated || c.total === null ? "caution" : "positive"}>{isDated ? <DatedPriceTag c={c} size={first ? "xl" : "lg"} /> : <PriceTag offer={c.offer} budget={answers.budget} size={first ? "xl" : "lg"} stacked />}</div>
                  {!isDated && c.offer.stock !== "en_stock" && <p className="text-sm text-warn">Disponibilité à confirmer chez le vendeur.</p>}
                  {cheapest && !c.role && <p className="text-sm font-semibold">Le prix le plus bas du podium</p>}
                  {margin!==null && margin>0 && <p className="pj-margin">{euros(margin)} sous ton budget</p>}
                </div>

                <div className="pj-review" aria-label="Notre avis">
                  {c.diversity && (
                    <p className="text-xs text-muted">
                      Tu hésites entre iPhone et Android : voici le meilleur {c.diversity === "ios" ? "iPhone" : "Android"} dans ton budget
                      {c.otherCondition ? `, en ${c.offer.condition === "occasion" ? "occasion" : "reconditionné"} (un état que tu n'avais pas coché)` : ""}.
                    </p>
                  )}
                  {(c.roleReason || rv.verdict) && (
                    <div className="pj-result-verdict">
                      <p className="pj-result-verdict-label">Pourquoi ce choix ?</p>
                      <p className="pj-result-verdict-text">{c.roleReason || rv.verdict}</p>
                    </div>
                  )}
                  {photoNotes?.has(c.model.id) && <details className="text-sm">
                    <summary>Comparaison photo et vidéo avec le premier choix</summary>
                    <div className="grid gap-2">{photoNotes.get(c.model.id)}</div>
                  </details>}
                  {c.measurementProof && <p className="text-sm text-muted"><a href={c.measurementProof.url} target="_blank" rel="noopener noreferrer" className="underline">{c.measurementProof.source} : test du modèle</a> · <a href={c.measurementProof.referenceUrl} target="_blank" rel="noopener noreferrer" className="underline">test du {c.measurementProof.referenceName}</a>.</p>}
                  {ASPECTS.filter(a => answers.priorities.includes(a)).map(a => {
                    const review = c.model.reviews?.[a];
                    if (!review || !reviewHasDissent(review)) return null;
                    const reference = reviewEditorialReference(review);
                    return <p key={a} className="text-sm text-muted" role="note">{aspectPhrase(a, reviewDisplayVerdict(review)!)} ({reviewVoteDetail(review)}).
                      {reference && <> Repère GuidePhone : <a className="underline" href={reference.url} target="_blank" rel="noopener noreferrer">{reference.publisher} ({aspectPhrase(a, reference.level)})</a>. Il s’agit d’un avis de départage, pas d’une mesure ni d’un consensus.</>}
                    </p>;
                  })}
                  {rv.pros.length > 0 && (
                    <div className="pj-result-review-block" data-tone="positive">
                      <p className="pj-review-label">Points forts</p>
                      <ul className="pj-points">{rv.pros.map((t) => <li key={t}><span className="pj-point-ico pj-point-pro" aria-hidden><IconCheck /></span>{t}</li>)}</ul>
                    </div>
                  )}
                  <div className="pj-result-review-block" data-tone={rv.cons.length ? "caution" : "neutral"}>
                    <p className="pj-review-label">{rv.cons.length ? "Points de vigilance" : "À savoir"}</p>
                    {rv.cons.length ? <ul className="pj-points">{rv.cons.map((t) => <li key={t}><span className="pj-point-ico pj-point-con" aria-hidden><IconCross /></span>{t}</li>)}</ul> : (
                      <p className="text-sm text-muted">Les données disponibles ne font ressortir aucun point faible pour tes critères.</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
                  <a href={isDated && c.dated ? c.dated.url : c.offer.url} target="_blank" rel="noopener noreferrer" className={`btn ${first && !isDated && c.total !== null ? "btn-primary" : "pj-offer-action"} min-h-[44px] text-sm !whitespace-normal text-center`}>
                    {isDated ? `${DATED_LABELS.button} chez ${c.offer.seller}` : c.total !== null ? `Voir l'offre chez ${c.offer.seller}` : `Vérifier chez ${c.offer.seller}`}{c.offer.platform ? ` sur ${c.offer.platform}` : ""}<span className="sr-only"> ({storageLabel(c.config.storage_gb)}, nouvel onglet)</span>
                  </a>
                  <Link href={href} className="btn btn-ghost min-h-[44px] text-sm">Voir la fiche</Link>
                </div>
              <details className="group mt-auto border-t border-line pt-3">
                <summary className="cursor-pointer list-none min-h-[44px] flex items-center justify-between text-sm font-semibold text-muted hover:text-text">
                  Avis, notes et détails <span aria-hidden className="pj-chev group-open:rotate-180"><IconDown /></span>
                </summary>
                <div className="pj-detail">
                  {editorial && buyerNotes.length>0 && <section className="grid gap-2 text-sm leading-relaxed rounded-xl border border-line bg-panel p-3" aria-label="Avis GuidePhone selon tes priorités" data-buyer-advice="true">
                    <p className="font-bold">L’avis GuidePhone pour toi</p>
                    {buyerNotes.map(point=><p key={point.label}><b>{point.label} :</b> {point.text}</p>)}
                    <details className="text-xs text-muted"><summary className="cursor-pointer min-h-8">Sources et avis complet</summary><ul className="flex flex-wrap gap-x-3">{editorial.sources.map(source=><li key={source.url}><a className="underline inline-flex items-center min-h-11" href={source.url}>{source.name}</a></li>)}</ul><Link href={href} className="underline inline-flex items-center min-h-11">Lire l’avis complet</Link></details>
                  </section>}
                  <section className="pj-detail-block" aria-label="Pourquoi ce choix">
                    <h4>{c.role ? "Pourquoi ce choix" : first ? "Pourquoi il est N°1" : item.versus ? "Ce qu'il fait mieux que le N°1" : `Pourquoi il est N°${i + 1}`}</h4>
                    {c.role ? <p className="pj-detail-lead">{c.roleReason}</p> : item.lead && <p className="pj-detail-lead">{item.lead}</p>}
                    {!c.role && item.versus && <p>{item.versus}</p>}
                    {item.behind && !leads && !c.role && (item.versus
                      ? <><h4 className="pj-detail-sub">Pourquoi il est N°{i + 1}</h4><p>{item.behind}</p></>
                      : <p>{item.behind}</p>)}
                  </section>
                  {item.press && (
                    <p className="pj-detail-press"><b>Ce qu&apos;en dit la presse</b>{item.press.replace(/^Avis des tests \(\d+\)\s*:\s*/, "")}</p>
                  )}
                  {(() => {
                    const notes = profileNotes(c, answers, scales);
                    return (
                      <section className="pj-detail-block">
                        <h4>À savoir</h4>
                        <Tradeoffs a={answers} model={c.model} norms={c.norms} today={today} best={best} card />
                        {notes.length > 0 && <ul className="pj-detail-list">{notes.map((r) => <li key={r}>{r}</li>)}</ul>}
                        {item.limit && <p className="pj-detail-small">{item.limit}</p>}
                        {item.others && <p className="pj-detail-small">{item.others}</p>}
                      </section>
                    );
                  })()}
                  <section className="pj-detail-block" aria-label="Notes sur 10">
                    <h4>Notes selon tes priorités</h4>
                    <dl className="pj-notes" aria-label="Notes sur 10">
                      {rv.notes.map((nt) => nt.key === "autonomie" && energyHours !== null ? (
                        <div key={nt.key} className="pj-note">
                          <dt>{nt.label}</dt>
                          <dd className="pj-note-val col-span-2">{energyHours} h <span className="text-muted">UE</span></dd>
                        </div>
                      ) : (
                        <div key={nt.key} className="pj-note">
                          <dt>{nt.label}</dt>
                          <dd className="pj-note-bar" aria-hidden><span style={{ width: `${(nt.value ?? 0) * 10}%` }} /></dd>
                          <dd className="pj-note-val">{nt.value === null ? <span className="text-muted">{nt.key==="autonomie" ? "non notée" : nt.estimate ? "non mesurée" : "non évalué"}</span> : <>{nt.value}<span className="text-muted">/10</span></>}</dd>
                        </div>
                      ))}
                    </dl>
                    {energyHours !== null && rv.notes.some(n => n.key === "autonomie") &&
                      <p className="text-sm text-muted">Autonomie UE mesurée sur le cycle standard de l’étiquette énergie, appareil neuf. L’autonomie réelle dépend de l’usage et de l’état de la batterie.</p>}
                    {rv.photoContext && <p className="text-sm text-muted">{rv.photoContext}</p>}
                  </section>
                  <section className="pj-detail-block">
                    <h4>En chiffres</h4>
                    <dl className="pj-detail-specs">
                      <div>
                        <dt>Processeur</dt>
                        <dd className="font-semibold">{chip ?? "Non publié"}</dd>
                        {score !== null && (
                          <Gauge value={position(score, scales.chip)} label="Puissance du processeur"
                            detail={`Indice de puissance de ${score}/100${tier ? ` (${CHIP_LEVELS[tier]})` : ""}. Cet indice dépasse celui de ${percentileBelow(score, scales.chip.values)} % des modèles renseignés.`}
                            from="Moins puissant" to="Plus puissant" />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div><dt>Mémoire vive</dt><dd className="font-semibold">{ram ? `${ram} Go` : "Non publiée"}</dd></div>
                        <div><dt>Stockage</dt><dd className="font-semibold">{c.config.storage_gb ? storageLabel(c.config.storage_gb) : "Selon l'offre"}</dd></div>
                      </div>
                      <div>
                        <dt>Capacité de la batterie</dt>
                        <dd className="font-semibold">{mah ? `${mah.toLocaleString("fr-FR")} mAh` : "Non publiée"}</dd>
                        {mah !== null && (
                          <Gauge value={position(mah, scales.battery)} label="Capacité de la batterie"
                            detail={`Capacité supérieure à celle de ${percentileBelow(mah, scales.battery.values)} % des modèles renseignés. L’autonomie dépend aussi de l’usage.`}
                            from={`${scales.battery.min.toLocaleString("fr-FR")} mAh`} to={`${scales.battery.max.toLocaleString("fr-FR")} mAh`} />
                        )}
                      </div>
                    </dl>
                  </section>
                </div>
                <div className="pj-detail-shops"><ShopLinks compact title="Ailleurs" brand={c.model.brand_name} name={c.model.name} storageGb={c.config.storage_gb || null} /></div>
              </details>
            </PodiumCard>
          );
        })}
      </Podium>
      <div className="pj-after">
        <Brief answers={answers} />
        <div className="pj-res-actions">
          {choices.length > 1 ? (
            <Link href={compareHref(choices, answers)} className="btn btn-ghost min-h-[44px] text-sm">Comparer mes {choices.length} choix</Link>
          ) : choices.length === 1 ? (
            <Link href={ficheHref(choices[0])} className="btn btn-ghost min-h-[44px] text-sm">Voir sa fiche</Link>
          ) : null}
          <ShareButton title="Mon résultat GuidePhone" text={choices[0] ? `GuidePhone me conseille le ${choices[0].model.name}` : undefined} />
        </div>
        {ex.shared && <p className="mt-3 text-sm text-muted"><span className="font-semibold text-text">Point commun :</span> {ex.shared}</p>}
        <ForWhoNote choices={choices} answers={answers} />
        <GamingAdvice a={answers} models={choices.map(c => c.model)} />
        <div className="mt-3"><PriceKinds choices={choices} confirmedOfferCount={confirmedOfferCount} /></div>
        {showVerified && <p className="mt-2 text-sm">
          <Link className="underline" href={"/resultats?" + withPatch(answers, { verifiedOnly: true })}>Voir uniquement les prix vérifiés</Link>
          {" "}· Les modèles proposés peuvent être moins adaptés à tes priorités.
        </p>}
      </div>
      <SavingsList savings={savings} reference={choices[0]} answers={answers} />
      <p className="text-xs text-muted">
        Les jauges situent chaque téléphone entre le moins et le plus performant de notre catalogue. La batterie indiquée est la capacité annoncée par le fabricant.
      </p>
    </section>
  );
}
