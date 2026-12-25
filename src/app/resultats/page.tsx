import { IconExternal, IconNext } from "@/components/Icons";
import { Podium, PodiumCard } from "@/components/Podium";
import { galaxyRange } from "@/lib/galaxy";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { parseAnswers, toParams, withPatch } from "@/lib/answers";
import { CONDITION_LABELS, OFFER_MAX_AGE_DAYS, meetsModelRequirements, rangeEvidence, rangeMode, rangeSavings, recommend, topChoices, verifiedAlternatives, widenedConditions, type Choice, type Answers, type Condition, type Result } from "@/lib/engine";
import { brands, candidates, catalogSummaries, thumbnails, usedMarketOptions } from "@/lib/queries";
import { dateFr, euros, storageLabel } from "@/lib/format";
import { securityDeadline, securityHeadline } from "@/lib/support";
import { SECURITY_MIN_MONTHS } from "@/lib/weights";
import { GUIDE_BUDGETS } from "@/lib/budget-guide";
import { Thumb } from "@/components/ui";
import { ShopLinks } from "@/components/ShopLinks";
import { ChoicesSection, UsedMarketSection } from "@/components/Choices";
import { ResultOffers } from "@/components/ResultOffers";
import { resultOfferGroups, occasionSearches, occasionAdviceText, type OccasionSearchChoice } from "@/lib/result-offers";
import { AnswerEditor } from "@/components/AnswerEditor";
import { scales } from "@/lib/scales";
import { shopLinks, usedLinks } from "@/lib/shop-links";
import { budgetSearchLinks, catalogLeads, searchSubject, segmentsForBudget } from "@/lib/pistes";
import { segmentOf } from "@/lib/chips";
import { ShareButton } from "@/components/ShareButton";
import { PhoneVisual } from "@/components/PhoneVisual";
import { cardVisual } from "@/lib/visual";
import { bestNorms, BudgetAdvice, GamingAdvice, Priorities, Tradeoffs } from "@/components/Advice";
import { previousAnswers, rankProfiles, unchangedNotice } from "@/lib/advice";
import { displaySupportFor, pressReviewsFor, publicationSecurity, specMap, specsFor } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ton résultat", robots: { index: false, follow: true } };

/** Gamme prouvée (rangeEvidence) : jamais déduite de la seule puce. « non » : aucune étiquette. */
const RANGE_LABEL: Record<"haut" | "incertain" | "non", string | null> = { haut: "Haut de gamme", incertain: "Gamme incertaine", non: null };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const answers = parseAnswers(sp);
  if (!answers) redirect(`/trouver${sp.budget ? `?budget=${encodeURIComponent(String(sp.budget))}` : ""}`);
  const today = new Date();
  const models = candidates();
  const result = recommend(answers, models, today);
  const catalog = catalogSummaries().filter(m => meetsModelRequirements(m, answers)
    && (!answers.minStorage || m.storages.some(g => g >= answers.minStorage!)));
  const ownChoices = topChoices(answers, models, today);
  // Rien dans l'état demandé (souvent : aucun prix neuf) : le meilleur choix dans l'état suivant, signalé comme tel,
  // plutôt qu'une piste sans prix.
  const widened = ownChoices.length ? null : widenedConditions(answers, models, today);
  const choices = widened?.choices ?? ownChoices;
  const groups = result.status === "ok" ? resultOfferGroups(answers, models, today, ownChoices.map(c => c.model.id)) : null;
  const pool = result.status === "aucun" && !widened ? leadPool(answers, catalog, today) : [];
  const leads = personalizedLeads(answers, today, pool);
  const savings = rangeSavings(answers, models, today, choices);
  // « Haut de gamme uniquement » sans aucun modèle prouvé alors que des offres existent : le dire, proposer d'élargir.
  const noPremium = !choices.length && rangeMode(answers) === "haut-exige" && result.status === "ok" && result.picks.length > 0;
  const before = previousAnswers(answers, sp.rangInitial);
  const notice = !before ? undefined : choices.length
    ? unchangedNotice(answers, choices.map(c => ({ id: c.model.id, norms: c.norms })), topChoices(before, models, today).map(c => c.model))
    : unchangedNotice(answers, leads, personalizedLeads(before, today, pool));
  const brandNames = new Map(brands().map((b) => [b.id, b.name]));
  const eligible = new Set(catalog.map(m => m.id));
  for (const c of choices) eligible.delete(c.model.id);
  for (const m of leads) eligible.delete(m.id);
  const premiumSelected = choices.some(c => rangeEvidence(c.model, today).level === "haut") || leads.some(m => rangeEvidence(m, today).level === "haut");
  const premiumMarketIds = premiumSelected ? new Set(models.filter(m => rangeEvidence(m, today).level === "haut").map(m => m.id)) : null;
  const used = choices.length || leads.length || answers.conditions.includes("occasion")
    ? usedMarketOptions(answers.budget, today, o => eligible.has(o.modelId)
        && (!premiumMarketIds || premiumMarketIds.has(o.modelId))
        && (!answers.minStorage || o.storageGb >= answers.minStorage)).slice(0, 3)
    : [];
  const q = (patch: Partial<Answers>) => withPatch(answers, patch);

  return (
    <div id="selection" className="scroll-mt-24 mx-auto max-w-7xl px-4 sm:px-6 py-8">
      {/* Avec des choix, leur titre sert d'en-tête : le premier téléphone reste visible dès l'arrivée sur mobile. */}
      {choices.length === 0 && <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="display text-2xl sm:text-3xl">Ton résultat</h1>
        <div className="flex flex-wrap gap-2">
          <ShareButton title="Mon résultat GuidePhone" text={choices[0] ? `GuidePhone me conseille le ${choices[0].model.name}` : undefined} label="Partager mon résultat" />
          <a href="#reponses" className="btn btn-ghost min-h-[44px] text-sm">Modifier mes réponses</a>
        </div>
      </div>}
      {choices.length > 0 && <ChoicesSection choices={choices} answers={widened?.answers ?? answers} scales={scales()} thumbs={thumbnails()} today={today} notice={notice} savings={savings} confirmedOfferCount={!widened && result.status === "ok" ? result.funnel.confirmee : 0}
        widened={widened && <WidenedNote answers={answers} widened={widened} brandName={(id) => brandNames.get(id) ?? id} />} />}
      {noPremium && (
        <section aria-labelledby="aucun-haut" className="rounded-3xl bg-panel border border-line p-6 grid gap-3">
          <h2 id="aucun-haut" className="display text-2xl sm:text-3xl">Aucun haut de gamme prouvé</h2>
          <p className="text-muted">Avec un budget de {euros(answers.budget)} et tes critères, aucune offre ne concerne un modèle dont le haut de gamme est établi par ses performances, sa photo ou sa vidéo. Il existe des offres dans d&apos;autres gammes.</p>
          <div className="flex flex-wrap gap-2">
            <Link href={`/resultats?${q({ range: "meilleur" })}`} className="btn btn-primary min-h-[44px] text-sm">Voir le meilleur dans mon budget</Link>
            <a href="#reponses" className="btn btn-ghost min-h-[44px] text-sm">Modifier mes réponses</a>
          </div>
        </section>
      )}
      {leads.length > 0 && <CatalogPicks answers={answers} leads={leads} today={today} notice={notice} />}
      {!widened && <VerifiedAlternatives choices={verifiedAlternatives(answers, models, today, ownChoices)} today={today} />}
      {groups && result.status === "ok" && <ResultOffers groups={groups} answers={answers} choices={choices} picks={result.picks} thumbs={thumbnails()} today={today} />}
      <OccasionAdvice answers={answers} picks={choices.length ? choices.map(c => ({ ...c.model, storageGb: c.config.storage_gb || null, exactVerifiedTotal: c.kind === "verifie" ? c.total : null })) : leads} used={used} premiumSelected={premiumSelected} />
      <BudgetAdvice a={widened?.answers ?? answers} models={models} today={today} podium={choices} />
    <div className="mt-12 grid lg:grid-cols-[340px_1fr] gap-8 items-start">
      <AnswerEditor key={toParams(answers).toString()} initial={answers} brandNames={brandNames} />

      <div className="grid grid-cols-1 gap-8 min-w-0 order-1 lg:order-none">
        {result.status === "aucun" && (
          <WhereToLook hasLeads={leads.length > 0 || !!widened} answers={answers} result={result} brandName={(id) => brandNames.get(id) ?? id} q={q} />
        )}
        {(() => {
          const g = [...GUIDE_BUDGETS].reverse().find((b) => b <= answers.budget) ?? GUIDE_BUDGETS[0];
          return (
            <p className="gp-detail-card text-sm">
              Envie de voir le meilleur par usage ?{" "}
              <Link href={`/meilleurs-smartphones/${g}`} className="underline">Notre sélection des meilleurs smartphones à {euros(g)}</Link>
            </p>
          );
        })()}
        {!choices.length && !leads.length && <ElsewhereSection catalog={catalog} answers={answers} general={result.status === "ok"} />}
        <DataFreshness />
      </div>
    </div>
    </div>
  );
}

function VerifiedAlternatives({ choices, today }: { choices: Choice[]; today: Date }) {
  if (!choices.length) return null;
  return (
    <section className="my-6 rounded-3xl bg-panel border border-line p-4 sm:p-5" aria-labelledby="alternatives-verifiees">
      <h2 id="alternatives-verifiees" className="display text-xl">Autres choix à prix vérifié</h2>
      <p className="text-sm text-muted mt-1">Dans ton budget, selon les mêmes priorités. Pour un modèle reconditionné ou d’occasion, vérifie aussi l’état de la batterie et les garanties du vendeur.</p>
      <ul className="mt-3 divide-y divide-line">
        {choices.map(c => {
          const d = securityDeadline(c.model.support, today);
          const warn = d.state === "inconnue" || d.state === "periode_terminee" || d.state === "support_termine" || (d.monthsLeft !== null && d.monthsLeft < SECURITY_MIN_MONTHS);
          return <li key={`${c.model.id}:${c.config.storage_gb}:${c.offer.condition}`} className="py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0"><p className="font-semibold">{c.model.name}</p><p className="text-sm text-muted">{storageLabel(c.config.storage_gb)} · {CONDITION_LABELS[c.offer.condition]} · <strong className="tabular-nums">{euros(c.total!)}</strong> frais inclus</p>
              <p className="text-xs text-muted">{c.offer.seller} · Relevé le {dateFr(c.offer.checked_at)}</p>
              {warn && <p className="text-xs text-warn mt-1">{securityHeadline(d)}</p>}
            </div>
            <Link className="btn btn-ghost min-h-11 text-sm" href={`/telephone/${c.model.id}?go=${c.config.storage_gb}&etat=${c.offer.condition}`}>Voir la fiche <IconNext /></Link>
          </li>;
        })}
      </ul>
    </section>
  );
}

function DataFreshness() {
  return (
    <p className="gp-detail-card text-xs text-muted">
      Offres relevées il y a moins de {OFFER_MAX_AGE_DAYS} jours. « Frais inclus » seulement si la capacité est exacte et tous les frais sont connus.
      Une cote d&apos;occasion n&apos;est jamais une offre. Aucun vendeur ne paie pour son classement.
      {" "}<Link href="/classement" className="underline">Critères de classement</Link> · <Link href="/couverture" className="underline">Sources et méthode</Link>.
    </p>
  );
}

/**
 * Modèles du catalogue qui respectent les critères mais dont le prix n'est pas vérifié ici (rupture, prix « à partir de »,
 * prix ancien) : leur dernier prix connu passe sous le budget. Ils ne sont pas classés comme des offres ; on renvoie vers
 * les vendeurs pour vérifier. Plus un lien de recherche générale pour les marques sans aucun prix relevé.
 */
function ElsewhereSection({ answers, general, catalog }: { answers: Answers; general: boolean; catalog: ReturnType<typeof catalogSummaries> }) {
  const thumbs = thumbnails();
  const models = catalog
    .filter((m) => m.minNew === null && m.minRefurb === null && m.priceNote && m.priceNote.price <= answers.budget)
    .sort((a, b) => (b.priceNote!.price - a.priceNote!.price))
    .slice(0, 4);
  const os = answers.os === "ios" ? "iPhone" : answers.os === "android" ? "smartphone Android" : "smartphone";
  const generalUrl = shopLinks("", `${os} moins de ${answers.budget} €`)[0].url;
  if (!models.length && !general) return null;
  return (
    <section aria-labelledby="ailleurs-res" className="grid gap-4">
      <div>
        <h2 id="ailleurs-res" className="display text-xl sm:text-2xl">À regarder aussi</h2>
        <p className="text-sm text-muted mt-1 max-w-3xl">
        Ces pistes ne sont pas des offres vérifiées aujourd&apos;hui (rupture, prix « à partir de » ou prix ancien).
        Vérifie le prix actuel, les frais et la disponibilité chez les vendeurs.
        </p>
      </div>
      {models.length > 0 && (
        <ul className="grid md:grid-cols-2 gap-4">
          {models.map((m) => (
            <li key={m.id} className="bg-panel/70 border border-line rounded-3xl p-4 grid grid-cols-[88px_1fr] gap-4">
              <Thumb media={thumbs.get(m.id) ?? null} alt={m.name} brandId={m.brand_id} seed={m.id} form={m.form_factor} size={88} />
              <div className="min-w-0">
                <h3 className="font-extrabold text-lg leading-tight"><Link href={`/telephone/${m.id}`} className="hover:text-red">{m.name}</Link></h3>
                <p className="mt-1.5"><span className="rounded-full bg-panel-2 px-2.5 py-1 text-xs font-semibold text-muted">
                  {m.priceNote!.kind === "rupture" ? `En rupture chez ${m.priceNote!.seller}` : m.priceNote!.kind === "depart" ? "Prix « à partir de » seulement" : "Prix à actualiser"}</span>
                </p>
                <p className="text-xs text-muted mt-1.5">Montant relevé : <span className="tabular-nums">{euros(m.priceNote!.price)}</span></p>
                <div className="mt-2"><ShopLinks compact title="Rechercher chez les vendeurs" brand={m.brand_name} name={m.name} /></div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {general && <p className="text-sm text-muted rounded-2xl border border-line px-4 py-3">
        Pour élargir ta recherche :{" "}
        <a href={generalUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline font-semibold text-text hover:opacity-80">
          rechercher des {os === "iPhone" ? "iPhone" : "smartphones"} à moins de {euros(answers.budget)} sur Google Shopping <IconExternal />
        </a>
        <span className="text-muted"> (lien neutre, sans affiliation).</span>
      </p>}
    </section>
  );
}

function OccasionAdvice({ answers, picks, used, premiumSelected }: {
  answers: Answers;
  picks: (OccasionSearchChoice & { brand_id: string; release_date?: string | null })[];
  used: ReturnType<typeof usedMarketOptions>;
  premiumSelected: boolean;
}) {
  if (!picks.length && !used.length) return null;
  const alreadyUsed = answers.conditions.includes("occasion");
  const searches = occasionSearches(picks.map(p => ({ ...p, storageGb: p.storageGb ?? answers.minStorage ?? null })), answers.budget);
  return (
    <section className="pj-occasion my-6" aria-labelledby="occasion-titre">
      <header className="pj-occasion-heading">
        <div>
          <p className="pj-occasion-kicker">Seconde main</p>
          <h2 id="occasion-titre" className="display text-xl sm:text-2xl">{alreadyUsed ? "Acheter d’occasion" : "Et si tu regardais l’occasion ?"}</h2>
          <p className="text-sm text-muted mt-1">{occasionAdviceText(answers, premiumSelected)}</p>
        </div>
        <span className="pj-occasion-budget">Jusqu’à {euros(answers.budget)}</span>
      </header>
      {searches.length > 0 && (
        <div className="mt-3 mb-3">
          <p className="text-sm font-semibold">Retrouve tes choix sur Leboncoin</p>
          <p className="text-xs text-muted mt-1">Liens de recherche, pas d’annonces vérifiées. Les économies ne sont pas garanties : compare le coût final, frais inclus.</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {searches.map(p => (
              <li key={p.id} className="min-w-0">
                <a className="btn btn-ghost min-h-[44px] w-full !whitespace-normal text-sm flex justify-between gap-2" href={p.url} target="_blank" rel="noopener noreferrer nofollow">
                  <span className="text-left min-w-0"><span className="font-semibold block">{p.name}</span><span className="block text-xs text-muted">{p.storageGb ? storageLabel(p.storageGb) + " · " : ""}Jusqu’à {euros(p.max)}{p.cheaperTarget ? " · sous le prix vérifié" : ""}</span></span><IconExternal />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {!alreadyUsed && <Link className="pj-occasion-include" href={`/resultats?${withPatch(answers, { conditions: [...answers.conditions, "occasion"] })}`}>Inclure l’occasion dans mes résultats <IconNext /></Link>}
      <details className="pj-occasion-details group">
        <summary className="cursor-pointer list-none flex items-center justify-between gap-3 min-h-[44px] font-semibold text-sm">
          Conseils avant d’acheter <span aria-hidden className="pj-chev group-open:rotate-180">⌄</span>
        </summary>
        <div className="pb-3 text-sm grid gap-3">
          <p>Sur un modèle plus ancien, la batterie peut être usée et le suivi logiciel plus court.</p>
          <p className="text-muted">Sur Leboncoin, regarde qui vend. Entre particuliers, la <a className="underline" href="https://www.service-public.gouv.fr/particuliers/vosdroits/F11094">garantie légale de conformité</a> ne s’applique pas. Demande la facture, vérifie l’état de la batterie et teste le téléphone avant de payer.</p>
          <p>Vérifie aussi la capacité exacte, le verrouillage du compte, l’état de l’écran, des objectifs et du connecteur de charge avant l’achat.</p>
        </div>
      </details>
      <UsedMarketSection budget={answers.budget} options={used} />
    </section>
  );
}

function leadPool(a: Answers, catalog: ReturnType<typeof catalogSummaries>, today: Date) {
  const pub = publicationSecurity();
  return catalogLeads(catalog, a, Infinity, today).map(m => ({
    ...m, support: displaySupportFor(m.id, pub), reviews: pressReviewsFor(m.id),
    measured: specMap(specsFor(m.id), "mesure"),
  }));
}

function personalizedLeads(a: Answers, today: Date, pool: ReturnType<typeof leadPool>) {
  return rankProfiles(pool, a, today).slice(0, 3);
}

function CatalogPicks({ answers, leads, today, notice }: { answers: Answers; leads: ReturnType<typeof personalizedLeads>; today: Date; notice?: string }) {
  const segments = segmentsForBudget(answers.budget);
  const older = leads.some(m => {
    const seg = segmentOf(m.specs);
    return seg && !segments.includes(seg);
  });
  const conditions = older ? answers.conditions.filter(c => c !== "neuf") : answers.conditions;
  return (
    <section aria-labelledby="pistes" className="mb-10">
      <p className="eyebrow">Budget maximum · {euros(answers.budget)}</p>
      <h2 id="pistes" className="display text-3xl sm:text-4xl mt-2">
        {leads.length === 1 ? "Notre piste" : <>Nos <span className="text-red">{leads.length} pistes</span></>} pour toi
      </h2>
      <p className="mt-3 text-muted max-w-3xl">
        {`Aucune offre vérifiée à ${euros(answers.budget)} ou moins ne correspond à ta recherche. `}
        {older ? "Voici des modèles plus anciens à rechercher en seconde main. Vérifie la santé de la batterie et les mises à jour restantes." :
          "Ces modèles respectent tes critères obligatoires. « Haut de gamme » n’est indiqué que s’il est prouvé par leurs performances, leur photo ou leur vidéo."}
        <strong className="text-text"> Leur prix reste à vérifier : ce sont des pistes, sans classement.</strong>
        {answers.priorities.includes("prix") && " Sans tarif connu, impossible de les comparer sur le prix."}
      </p>
      <div className="mt-4"><Priorities a={answers} notice={notice} /></div>
      <GamingAdvice a={answers} models={leads} unpriced />
      <Podium count={leads.length} unranked>
        {leads.map((m, i) => {
          const screen = m.specs.screen_in;
          const links = [
            ...shopLinks(m.brand_name, m.name).filter((l) => conditions.includes("neuf") && (l.id === "google" || l.id === "idealo")),
            ...usedLinks(m.brand_name, m.name, answers.minStorage, answers.budget).filter((l) =>
              conditions.includes(l.id === "backmarket" ? "reconditionne" : "occasion")),
          ];
          return (
            <PodiumCard key={m.id} count={leads.length} index={i} model={m} unranked>
              <Link href={`/telephone/${m.id}`} tabIndex={-1} aria-hidden className="pj-product block mx-auto overflow-hidden rounded-2xl w-[144px] aspect-[4/5]">
                <PhoneVisual visual={cardVisual(m.thumb, m.form_factor, m.brand_id, m.id)} alt={m.name} className="w-full h-full" stage bare caption={false} eager />
              </Link>
              <div className="pj-pick-head">
                <h3 className="font-extrabold text-2xl leading-tight">
                  <Link href={`/telephone/${m.id}`} className="hover:underline">{m.name}</Link>
                </h3>
                <p className="text-sm text-muted mt-1">
                  {[galaxyRange(m)?.label ?? RANGE_LABEL[rangeEvidence(m, today).level], typeof screen === "number" && screen.toLocaleString("fr-FR") + "″"].filter(Boolean).join(" · ")}
                </p>
                <span className="tag text-muted mt-2">Prix à vérifier</span>
              </div>
              <Tradeoffs a={answers} model={m} norms={m.norms} today={today} unpriced best={bestNorms(leads)} />
              <Link href={`/telephone/${m.id}`} className="btn btn-ghost mt-auto min-h-[44px] text-sm">Voir la fiche<span className="sr-only"> du {m.name}</span></Link>
              <details className="border-t border-line">
                <summary className="cursor-pointer pt-3 min-h-[44px] text-sm font-semibold">
                  Vérifier le prix<span className="sr-only"> du {m.name}</span> chez les vendeurs
                </summary>
                {links.map((l) => (
                  <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer nofollow"
                    className="block text-sm py-3 hover:underline">
                    {l.label} <IconExternal /><span className="sr-only"> (nouvel onglet)</span>
                  </a>
                ))}
              </details>
            </PodiumCard>
          );
        })}
      </Podium>
      <Link href="/catalogue" className="inline-block mt-4 text-sm font-bold hover:underline">
        Voir tout le catalogue <IconNext />
      </Link>
    </section>
  );
}

/** Choix proposés dans un autre état que celui demandé : le dire avant les cartes, avec le retour possible. */
function WidenedNote({ answers, widened, brandName }: { answers: Answers; widened: NonNullable<ReturnType<typeof widenedConditions>>; brandName: (id: string) => string }) {
  const asked = answers.conditions.map((c) => CONDITION_LABELS[c].toLowerCase()).join(" ou ");
  const added = widened.added.map((c) => (c === "occasion" ? "d’occasion" : CONDITION_LABELS[c].toLowerCase())).join(" ou ");
  const states = new Set(widened.choices.map((c) => c.offer.condition));
  const shown = (["reconditionne", "occasion"] as Condition[]).filter((c) => states.has(c))
    .map((c) => (c === "occasion" ? "d’occasion" : CONDITION_LABELS[c].toLowerCase())).join(" ou ");
  return (
    <p role="note" className="mt-3 rounded-2xl border border-line bg-panel px-4 py-3 text-sm">
      <strong>Aucun {searchSubject(answers, brandName)} {asked} à {euros(answers.budget)} ou moins chez les vendeurs suivis.</strong>{" "}
      <span className="text-muted">Voici le meilleur choix {shown || added} pour tes autres critères.{!states.has("neuf") && answers.conditions.includes("neuf") && " Ce n’est pas un téléphone neuf : vérifie l’état de la batterie et la garantie du vendeur."}</span>{" "}
      <Link href={`/resultats?${toParams(widened.answers)}`} className="underline underline-offset-2">Garder ce réglage</Link>
    </p>
  );
}

function WhereToLook({ answers, result, brandName, q, hasLeads }: {
  answers: Answers;
  result: Extract<Result, { status: "aucun" }>;
  brandName: (id: string) => string;
  q: (patch: Partial<Answers>) => string;
  hasLeads: boolean;
}) {
  const links = budgetSearchLinks(answers, brandName);
  const budgetBlock = result.blockers.find((b) => b.criterion === "budget");
  const others = result.blockers.filter((b) => b.criterion !== "budget");
  return (
    <section aria-labelledby="ou-chercher" className="bg-panel border border-line rounded-3xl p-5 sm:p-6">
      <h2 id="ou-chercher" className="display text-xl sm:text-2xl">
        {hasLeads ? "Élargir ta recherche" : `Aucune offre vérifiée à ${euros(answers.budget)} ou moins pour tes critères`}
      </h2>
      {result.reason === "donnees" ? (
        <p className="text-muted mt-2">GuidePhone n’a pas encore assez de prix récents pour cette recherche.</p>
      ) : budgetBlock && <p className="text-muted mt-2">{budgetBlock.message}</p>}
        {others.length > 0 && (
          <ul className="mt-6 grid gap-3">
            {others.map((b) => (
              <li key={b.criterion} className="border-l-4 border-red pl-4">
                <p className="font-semibold">{b.message}</p>
                {b.suggestion && (
                  <Link href={`/resultats?${q(b.suggestion.patch)}`} className="btn btn-ghost mt-2 min-h-[44px] text-sm">{b.suggestion.label}</Link>
                )}
              </li>
            ))}
          </ul>
        )}
      {links.length > 0 && (
        <details open={!hasLeads} className="mt-4">
          <summary className="cursor-pointer font-semibold min-h-[44px] py-2">Recherches générales chez les vendeurs</summary>
          <p className="text-sm text-muted">Le budget est appliqué quand le site le permet. GuidePhone ne touche aucune commission sur ces liens.</p>
          <ul className="grid sm:grid-cols-2 gap-3 mt-6">
            {links.map((l) => (
              <li key={l.id}>
                <a href={l.url} target="_blank" rel="noopener noreferrer nofollow"
                  className="card-link group flex flex-col justify-between h-full min-h-[84px] bg-panel-2 rounded-2xl px-5 py-4">
                  <span className="font-bold text-lg group-hover:text-red transition-colors">{l.label} <IconExternal /><span className="sr-only"> (nouvel onglet)</span></span>
                  <span className="text-sm text-muted mt-1">{l.hint}</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
