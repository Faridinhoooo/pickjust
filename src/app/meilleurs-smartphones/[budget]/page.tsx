import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { budgetGuide, GUIDE_BUDGETS, GUIDE_RANGES, resolveGuide } from "@/lib/budget-guide";
import { candidates, thumbnails } from "@/lib/queries";
import { CONDITION_LABELS } from "@/lib/engine";
import { dateTimeFr, euros, sourceLabel, storageLabel } from "@/lib/format";
import { offerRel, siteConfig } from "@/lib/site-config";
import { Crumbs, Thumb } from "@/components/ui";
import { GuidePrice } from "@/components/GuidePrice";
import { approvedReview } from "@/lib/approvedReviews";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ budget: string }> };
const MONTH = () => new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "Europe/Paris" }).format(new Date());

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const slug = (await params).budget;
  const guide = resolveGuide(slug);
  if (!guide) return { title: "Guide introuvable", robots: { index: false } };
  const { budget: b, range } = guide;
  return {
    title: `${range?.title ?? `Meilleurs smartphones à ${euros(b)}`} (${MONTH()})`,
    description: range?.description ?? `Quel smartphone acheter avec ${euros(b)} ? Sélections pour la photo, l’autonomie, les jeux et le suivi logiciel, d’après les prix récents relevés en France.`,
    alternates: { canonical: `/meilleurs-smartphones/${slug}` },
  };
}

export default async function Page({ params }: Params) {
  const slug = (await params).budget;
  const guide = resolveGuide(slug);
  if (!guide) notFound();
  const { budget, range } = guide;
  const today = new Date();
  const g = budgetGuide(budget, candidates(), today, range);
  const priceLabel = range?.label ?? `sous ${euros(budget)}`;
  const title = range?.title ?? `Meilleurs smartphones à ${euros(budget)}`;
  const thumbs = thumbnails();
  const base = siteConfig().url.replace(/\/$/, "");
  const lastSync = g.offers.map((o) => o.entry.offer.checked_at).sort().pop();
  const shown = g.winners.filter((w) => w.item);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    itemListElement: [
      ...(g.pick ? [{ title: "Notre choix", item: g.pick }] : []),
      ...shown.map((w) => ({ title: w.title, item: w.item! })),
    ].map((w, i) => ({ "@type": "ListItem", position: i + 1, name: `${w.title} : ${w.item.entry.model.name}`, url: `${base}/telephone/${w.item.entry.model.id}` })),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Crumbs items={[{ href: "/meilleurs-smartphones", label: "Guides par budget" }, { label: range?.label ?? `${budget} €` }]} />
      <h1 className="display text-4xl sm:text-6xl">
        Meilleurs smartphones {range ? "entre" : "à"} <span className="text-red">{range ? `${euros(range.floor)} et ${euros(budget)}` : euros(budget)}</span>
      </h1>
      {range && <p className="mt-3 max-w-3xl">{range.intro}</p>}
      <p className="text-muted mt-3 max-w-3xl">
        {g.offers.length
          ? <>{g.models} modèle{g.models > 1 ? "s" : ""} et {g.offers.length} offre{g.offers.length > 1 ? "s" : ""} neuve{g.offers.length > 1 ? "s" : ""} ou reconditionnée{g.offers.length > 1 ? "s" : ""} {priceLabel}, {g.confirmed === 0 ? <>toutes avec un coût total à vérifier.</> : g.toVerify === 0 ? <>toutes frais inclus.</> : <>dont {g.confirmed} frais inclus et {g.toVerify} dont le coût total reste à vérifier.</>}</>
          : <>Aucune offre récente n&apos;est relevée {priceLabel} pour le moment.</>}{" "}
        {lastSync && <>Dernier relevé retenu le {dateTimeFr(lastSync)}. </>}Aucun vendeur ne paie pour être mieux placé (
        <Link href="/classement" className="underline">méthode</Link>).
      </p>

      {range && <p className="text-muted mt-2 text-sm max-w-3xl">Le prix affiché doit être dans cette tranche ; les frais inconnus peuvent faire dépasser le plafond. Les modèles mis en avant ci-dessous disposent tous d’un total confirmé. Les choix reposent sur le moteur de recommandation et les données disponibles ; les avis sourcés complètent les critères techniques.</p>}
      <nav aria-label="Guides par plafond" className="flex flex-wrap gap-2 mt-5">
        {GUIDE_BUDGETS.map((b) => (
          <Link key={b} href={`/meilleurs-smartphones/${b}`} aria-current={!range && b === budget ? "page" : undefined}
            className={`px-4 py-2 min-h-[44px] grid place-items-center border rounded-full text-sm font-semibold ${!range && b === budget ? "border-red text-red" : "border-line hover:border-text/30"}`}>
            {euros(b)}
          </Link>
        ))}
      </nav>
      <nav aria-label="Guides par tranche" className="flex flex-wrap gap-2 mt-3">
        {GUIDE_RANGES.map((r) => (
          <Link key={r.slug} href={`/meilleurs-smartphones/${r.slug}`} aria-current={range?.slug === r.slug ? "page" : undefined}
            className={`px-4 py-2 min-h-[44px] grid place-items-center border rounded-full text-sm font-semibold ${range?.slug === r.slug ? "border-red text-red" : "border-line hover:border-text/30"}`}>
            {r.label}
          </Link>
        ))}
      </nav>

      {g.offers.length > 0 && (
        <section aria-labelledby="gagnants" className="mt-10">
          <h2 id="gagnants" className="display text-2xl sm:text-3xl">Notre sélection par usage</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {[
              ...(g.pick ? [{ priority: "choix", title: "Notre choix", blurb: `Équilibre entre puissance, photo et autonomie parmi les offres ${g.inBand ? `de ${euros(g.floor)} à ${euros(budget)}` : `sous ${euros(budget)}`}.`, item: g.pick }] : []),
              ...g.winners,
            ].map((w) => (
              <li key={w.priority} className="bg-panel rounded-3xl flex flex-col">
                <div className="px-4 pt-4">
                  <p className="eyebrow">{w.title}</p>
                  <p className="text-xs text-muted mt-2">{w.blurb}</p>
                </div>
                {w.item ? (
                  <>
                    <div className="grid grid-cols-[104px_1fr] gap-4 p-4">
                      <Thumb media={thumbs.get(w.item.entry.model.id) ?? null} alt={w.item.entry.model.name} brandId={w.item.entry.model.brand_id} seed={w.item.entry.model.id} form={w.item.entry.model.form_factor} size={104} refurb={w.item.entry.offer.condition === "reconditionne"} />
                      <div className="min-w-0">
                        <h3 className="font-extrabold text-lg leading-tight">
                          <Link href={`/telephone/${w.item.entry.model.id}${w.item.entry.config.storage_gb ? `?go=${w.item.entry.config.storage_gb}` : ""}`} className="hover:text-red">
                            {w.item.entry.model.name}
                          </Link>
                        </h3>
                        <p className="text-xs text-muted mt-1">
                          {w.item.entry.config.storage_gb ? storageLabel(w.item.entry.config.storage_gb) : "Capacité à choisir"} · {CONDITION_LABELS[w.item.entry.offer.condition]} · {w.item.entry.offer.seller}
                        </p>
                        <div className="mt-2"><GuidePrice item={w.item} budget={budget} /></div>
                      </div>
                    </div>
                    <p className="px-4 text-sm">{w.item.why}</p>
                    {range && <GuideReview modelId={w.item.entry.model.id} criterion={w.priority} /> }
                    <div className="p-4 mt-auto flex flex-wrap gap-2">
                      <a href={w.item.entry.offer.url} target="_blank" rel={offerRel()} className="btn btn-primary min-h-[44px] text-sm">
                        {w.item.total !== null ? "Voir l'offre" : "Vérifier chez le vendeur"}<span className="sr-only"> {w.item.entry.offer.seller}, nouvel onglet</span>
                      </a>
                      <Link href={`/telephone/${w.item.entry.model.id}`} className="btn btn-ghost min-h-[44px] text-sm">Fiche</Link>
                    </div>
                  </>
                ) : (
                  <p className="p-4 text-sm text-muted">{range ? "Données ou offres à prix total confirmé insuffisantes pour désigner un choix fiable." : "Pas de comparaison possible à ce budget : il faut au moins deux modèles dont cette donnée est connue."}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {range && (
        <section aria-labelledby="conseils" className="mt-10 bg-panel rounded-3xl p-5 sm:p-8">
          <h2 id="conseils" className="display text-2xl sm:text-3xl">Avant de choisir</h2>
          <ul className="mt-3 space-y-3 text-sm sm:text-base text-muted list-disc pl-5">
            {range.tips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
          <Link href="/classement" className="inline-flex items-center min-h-[44px] text-sm underline underline-offset-4 mt-2">Comment fonctionne le classement ?</Link>
        </section>
      )}
      <section aria-labelledby="toutes" className="mt-12">
        <h2 id="toutes" className="display text-2xl sm:text-3xl">Toutes les offres {priceLabel}</h2>
        {g.offers.length ? (
          <div className="overflow-x-auto mt-4 bg-panel rounded-3xl">
            <table className="specs w-full text-sm min-w-[640px]">
              <thead>
                <tr><th>Modèle</th><th>Capacité</th><th>État</th><th>Vendeur</th><th>Prix</th><th>Source</th></tr>
              </thead>
              <tbody>
                {g.offers.map((o) => (
                  <tr key={o.entry.offer.id}>
                    <th scope="row" className="font-semibold"><Link href={`/telephone/${o.entry.model.id}`} className="hover:text-red underline-offset-2 hover:underline">{o.entry.model.name}</Link></th>
                    <td>{o.entry.config.storage_gb ? storageLabel(o.entry.config.storage_gb) : "À choisir"}</td>
                    <td>{CONDITION_LABELS[o.entry.offer.condition]}</td>
                    <td><a href={o.entry.offer.url} target="_blank" rel={offerRel()} className="underline">{o.entry.offer.seller}</a></td>
                    <td><GuidePrice item={o} budget={budget} /></td>
                    <td className="text-xs text-muted">{sourceLabel((o.entry.offer as { source?: string }).source)}<br />{dateTimeFr(o.entry.offer.checked_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted mt-3">{range ? "Essaie un autre guide ou consulte le" : "Essaie un budget plus élevé ou consulte le"} <Link href="/catalogue" className="underline">catalogue</Link>.</p>
        )}
      </section>

      <section className="mt-12 bg-panel border border-red cut p-6 sm:p-8">
        <h2 className="display text-2xl">Un choix fait pour toi</h2>
        <p className="text-muted mt-2">Trois questions suffisent pour trouver un smartphone selon tes priorités et ton système préféré.{range && " Le questionnaire considère toutes les offres sous ton plafond, y compris les modèles moins chers que cette tranche."}</p>
        <Link href={`/trouver?budget=${budget}`} className="btn btn-primary mt-4">Trouver mon smartphone sous {euros(budget)}</Link>
      </section>
    </div>
  );
}

// Garde la fiche comme référence. Enrichissement ponctuel des cartes, avec le texte relu entier pour conserver
// les conditions du test (état, année et variantes), sans modifier les scores ni en faire une nouvelle mesure.
function GuideReview({ modelId, criterion }: { modelId: string; criterion: string }) {
  const review = approvedReview(modelId);
  if (!review) return null;
  const label = criterion === "photo" ? "Photo" : criterion === "video" ? "Capture vidéo" : criterion === "autonomie" ? "Autonomie" : null;
  const text = criterion === "choix" ? review.summary : label ? review.sections.find((s) => s.label === label)?.text : null;
  if (!text) return null;
  return (
    <details className="px-4 mt-3 text-sm">
      <summary className="cursor-pointer min-h-[44px] flex items-center font-semibold">Avis des tests publiés</summary>
      <p className="text-muted">{text}</p>
      <Link href={`/telephone/${modelId}`} className="inline-flex items-center min-h-[44px] underline underline-offset-4">Lire l’avis et ses sources</Link>
    </details>
  );
}
