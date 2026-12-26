import { SIMBYE_CODE } from "@/lib/esim";
import { IconNext } from "@/components/Icons";
import { segmentOf } from "@/lib/chips";
import { catalogCardPrices, catalogPrice, inPriceBand, primaryCatalogPrice } from "@/lib/catalog-price";
import { phoneVariantHref } from "@/lib/compareMeta";
import {Drops} from "@/components/Market";
import Link from "next/link";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-config";
import { BudgetForm } from "@/components/BudgetForm";
import { VoiceSearch } from "@/components/VoiceSearch";
import { FrenchFlag } from "@/components/Logo";
import { PhotoFrame } from "@/components/ui";
import { brandAliases, brands, catalogSummaries, lastUpdate, type ModelSummary } from "@/lib/queries";
import { dateTimeFr, euros, storageLabel } from "@/lib/format";
import { cardVisual } from "@/lib/visual";
import { GUIDE_RANGES } from "@/lib/budget-guide";

// Accueil GUIDEPHONE. Toutes les valeurs viennent du catalogue publié et des offres réellement relevées.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const QUICK = [200, 300, 400, 600, 800];
// Trois catégories calculées à partir des prix réellement relevés (aucun prix ni modèle ajouté). Les guides par budget
// gardent leurs pages dédiées ; chaque catégorie renvoie au catalogue filtré avec exactement les mêmes bornes.
const RANGES = [
  { key: "essentiel", label: "L'essentiel", hint: "Jusqu'à 400 €", min: 0, max: 400, href: "/catalogue?max=400&tri=prix" },
  { key: "equilibre", label: "L'équilibre", hint: "Plus de 400 € et jusqu’à 800 €", min: 400, max: 800, href: "/catalogue?min=400&max=800&tri=prix" },
  { key: "premium", label: "Le premium", hint: "Au-dessus de 800 €", min: 800, max: Infinity, href: "/catalogue?min=800&tri=prix" },
];
const lowest = (m: ModelSummary) => catalogPrice(m);
const hasPhoto = (m: ModelSummary) => cardVisual(m.thumb, m.form_factor).type === "photo";

export default function Home() {
  const updated = lastUpdate();
  const all = catalogSummaries();
  const priced = all.filter((m) => Number.isFinite(lowest(m)));
  const allBrands = brands();

  const appearances = new Map<string, number>();
  const ranges = RANGES.map((r) => {
    const band = priced.filter((m) => inPriceBand(lowest(m), r.min, r.max));
    const segment = r.key === "essentiel" ? "entree" : r.key === "equilibre" ? "milieu" : "haut";
    const backups = all.filter(m => !Number.isFinite(lowest(m)) && !m.priceNote && segmentOf(m.specs) === segment);
    const picks: ModelSummary[] = [];
    const countFor = (m: ModelSummary) => appearances.get(m.brand_id) ?? 0;
    for (const pool of [band, backups]) {
      const sorted = [...pool].sort((a,b) => countFor(a)-countFor(b) || Number(hasPhoto(b))-Number(hasPhoto(a)) ||
        (b.release_date ?? "").localeCompare(a.release_date ?? "") || a.id.localeCompare(b.id));
      for (const m of sorted) {
        if (picks.length === 2) break;
        if (countFor(m) >= 2 || picks.some(x => x.brand_id === m.brand_id)) continue;
        picks.push(m);
        appearances.set(m.brand_id,countFor(m)+1);
      }
    }
    const others = [...new Set(band.filter((m) => !picks.some(p => p.brand_id === m.brand_id)).map((m) => allBrands.find((b) => b.id === m.brand_id)?.name ?? m.brand_id))];
    return { ...r, count: band.length, picks, others };
  });

  const count = new Map<string, number>();
  for (const m of all) count.set(m.brand_id, (count.get(m.brand_id) ?? 0) + 1);
  const brandTiles = allBrands
    .map((b) => ({ ...b, n: count.get(b.id) ?? 0, from: Math.min(...all.filter((m) => m.brand_id === b.id).map(lowest)) }))
    .filter((b) => b.n > 0)
    .sort((a, b) => b.n - a.n);

  const website = { "@context": "https://schema.org", "@type": "WebSite", name: "GuidePhone", url: `${siteUrl()}/`, inLanguage: "fr-FR" };

  return (
    <div className="home overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }} />
      <section className="studio">
        <div className="stage">
          <div className="devices" aria-hidden="true"><div/><div/></div>
          <h1 className="display">
            Choisir devient <span className="pj-fade-text">simple.</span>
          </h1>
          <p className="rise rise-2 text-lg sm:text-xl text-muted mt-6 max-w-2xl mx-auto leading-relaxed">
            Choisis ton budget. Trois questions suffisent pour trouver jusqu’à trois modèles selon tes priorités.
          </p>

          <div className="rise rise-2 mt-8 max-w-xl mx-auto text-left">
            <BudgetForm defaultValue={400} />
          </div>

          <p className="gp-home-assurance-mobile">Gratuit · sans inscription</p>

          <div className="rise rise-3 mt-5 flex flex-wrap items-center justify-center gap-2" aria-label="Budgets fréquents">
            {QUICK.map((b) => (
              <Link key={b} href={`/trouver?budget=${b}`} className="preset home-pill">{euros(b)}</Link>
            ))}
          </div>
          <div className="rise rise-2 mt-4 max-w-xl mx-auto">
            <VoiceSearch brands={brandAliases()} />
          </div>

          <p className="gp-home-hero-method mt-6 text-sm text-muted">Gratuit, sans inscription. <Link className="home-method" href="/classement">Comment fonctionne le classement ?</Link></p>
        </div>
      </section>

      {/* Photo fournie et autorisée par l’éditeur. */}
      <section id="catalogue-decouverte" aria-labelledby="titre-catalogue-decouverte" className="gp-photo-catalogue">
        <div className="gp-photo-card">
          <div className="gp-photo-copy">
            <p className="gp-photo-kicker">GuidePhone · Catalogue</p>
            <h2 id="titre-catalogue-decouverte" className="display">Tous les smartphones,<br className="gp-photo-desktop-break"/> un seul endroit.</h2>
            <p>Recherche un modèle ou une marque, filtre par prix et compare les smartphones.</p>
            <Link href="/catalogue" className="btn btn-primary gp-photo-cta">Explorer le catalogue <IconNext /></Link>
          </div>
          <div className="gp-photo-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/catalogue-super-saf.webp" alt="Smartphones de différentes marques et couleurs, disposés en mosaïque" width={1600} height={1600} loading="lazy" decoding="async" />
          </div>
        </div>
        <p className="gp-photo-notice">Photo : <a href="https://www.supersaf.com/" target="_blank" rel="noopener noreferrer">SuperSaf</a></p>
        <Link href="/classement" className="gp-home-method-mobile">Comment fonctionne le classement ?</Link>
      </section>

      <aside aria-label="Offre partenaire Simbye" className="flex justify-center px-4 pt-4 sm:pt-5">
        <Link href="/esim#conditions-simbye" className="simbye-promo">
          <strong className="simbye-promo-discount">−15 %</strong>
          <span>
            <span className="simbye-promo-label">Simbye · Partenaire affilié</span>
            <span className="block font-semibold">eSIM de voyage · Code <strong>{SIMBYE_CODE}</strong></span>
          </span>
          <span aria-hidden="true" className="simbye-promo-arrow"><IconNext /></span>
        </Link>
      </aside>
      <div className="home-upgrade mx-auto max-w-6xl"><div><h2 className="display">Tu hésites à changer ?</h2><p>Compare ton téléphone actuel avec celui qui te fait envie.</p></div><Link href="/comparer" className="btn btn-ghost">Comparer deux modèles <IconNext /></Link></div>
      <Drops models={all}/>
      <section aria-label="Mise à jour des données">
        {updated && (
          <p className="border-t border-line py-3 text-xs sm:text-sm text-muted flex flex-wrap items-center justify-center gap-2 text-center px-4">
            <span className="live" aria-hidden /> Dernière mise à jour des données : {dateTimeFr(updated)} ·{" "}
            <Link href="/couverture" className="underline underline-offset-2 hover:text-text">sources et disponibilité des prix</Link>
          </p>
        )}
      </section>

      {/* ——— Trois catégories ——— */}
      <section aria-labelledby="gammes" className="pj-band mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="gammes" className="display text-4xl sm:text-6xl mt-2">Par gamme de prix</h2>
          </div>
          <Link href="/meilleurs-smartphones" className="link-arrow">Tous les guides par budget</Link>
        </div>
        <ul className="grid md:grid-cols-3 gap-4 mt-8">
          {ranges.map((r) => (
            <li key={r.key} data-range={r.key} className="pj-reveal">
              <div className="pj-card gp-retail-range group flex flex-col h-full overflow-hidden p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="display text-3xl">{r.label}</p>
                  <p className="text-sm text-muted tabular-nums shrink-0">{r.count ? r.count+" avec prix" : "Sélection"}</p>
                </div>
                <p className="text-sm text-muted mt-1">{r.hint}</p>
                <div className="range-pics grid grid-cols-3 gap-2 mt-6">
                  {r.picks.length ? r.picks.map((m) => {
                    const price = primaryCatalogPrice(catalogCardPrices(m));
                    return <div key={m.id} className="relative"><Link href={phoneVariantHref(m.id, price?.variant)} className="block text-center hover:underline">
                      <PhotoFrame media={m.thumb} alt={m.name} brandId={m.brand_id} seed={m.id} form={m.form_factor} className="pj-stage aspect-[100/136] rounded-2xl" />
                      <p className="mt-2 text-xs text-muted text-center leading-snug break-words">{m.name}</p><span className="gp-retail-price text-xs tabular-nums">{price ? "Dès "+euros(price.amount) : "Prix à vérifier"}</span>
                      {price && <span className="block text-xs text-muted leading-snug break-words">{price.variant && `${storageLabel(price.variant.storageGb)} · `}{price.condition === "neuf" ? "Neuf" : "Reconditionné"}{price.kind !== "total" ? " · hors frais" : ""}</span>}</Link>
                    </div>;
                  }) : <p className="col-span-3 py-8 text-center text-sm text-muted">Aucun prix vérifié dans cette gamme pour l’instant.</p>}
                </div>
                {r.others.length > 0 && <p className="mt-4 text-xs text-muted">Autres marques · {r.others.join(", ")}</p>}
                {r.picks.some(m=>!Number.isFinite(lowest(m))) && <p className="mt-3 text-xs text-muted">Sans tarif, la gamme est estimée selon la puce. Le budget reste à vérifier.</p>}
                <Link href={r.count ? r.href : "/catalogue"} className="pt-6 mt-auto text-sm font-medium flex items-center gap-2">
                  {r.count ? "Voir les modèles avec prix" : "Explorer le catalogue"} <span aria-hidden className="transition-transform group-hover:translate-x-1"><IconNext /></span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <nav aria-label="Sélections par tranche" className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {GUIDE_RANGES.map((r) => (
            <Link key={r.slug} href={`/meilleurs-smartphones/${r.slug}`} className="home-pill min-h-[44px] inline-flex items-center px-4 py-2 text-sm">Smartphones {r.label} <span aria-hidden className="ml-1"><IconNext /></span></Link>
          ))}
        </nav>
      </section>

      {/* ——— Méthode ——— */}
      <section aria-labelledby="comment" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="pj-home-method rounded-2xl border border-line bg-panel p-5 sm:p-7">
          <div className="min-w-0">
            <h2 id="comment" className="display text-xl sm:text-2xl">Des choix indépendants</h2>
            <p className="mt-2 text-sm sm:text-base text-muted">On compare les offres selon ton budget et tes priorités. Aucun vendeur ne paie pour être mieux placé.</p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
            <Link className="min-h-11 inline-flex items-center gap-1 underline underline-offset-4" href="/couverture">Sources et dates des prix <IconNext /></Link>
            <Link className="min-h-11 inline-flex items-center gap-1 underline underline-offset-4" href="/classement">Méthode de classement <IconNext /></Link>
          </div>
        </div>
      </section>

      {/* ——— Par marque ——— */}
      <section aria-labelledby="marques" className="pj-band mt-10 sm:mt-16 mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-16 pb-10 sm:pb-16">
        <h2 id="marques" className="display text-4xl sm:text-6xl mt-2">Explorer les {brandTiles.length} marques</h2>
        {/* Smartphone : grille de rangées uniformes. */}
        <ul className="grid grid-cols-2 gap-3 mt-8 sm:hidden">
          {brandTiles.map((b, i) => (
            <li key={b.id} className={`min-w-0 ${i === brandTiles.length - 1 && brandTiles.length % 2 ? "col-span-2" : ""}`}>
              <Link href={`/catalogue?marque=${b.id}`} className="home-pill h-full flex items-center justify-between gap-3 px-4 py-3.5">
                <span className="font-semibold truncate">{b.name}</span>
                <span className="text-sm text-muted tabular-nums shrink-0">{b.n}<span className="sr-only"> modèle{b.n > 1 ? "s" : ""}</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 sm:hidden">
          <Link href="/catalogue" className="btn btn-primary w-full">Voir tout le catalogue <IconNext /></Link>
        </div>
        {/* Tablette : trois colonnes ; ordinateur : cinq colonnes, avec des cartes équilibrées. */}
        <ul className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mt-8">
          {brandTiles.map((b) => (
            <li key={b.id} className="min-w-0">
              <Link href={`/catalogue?marque=${b.id}`} className="home-pill flex h-full w-full flex-col items-center justify-center gap-1 px-3 py-3 text-center">
                <span className="font-semibold">{b.name}</span>
                <span className="text-xs text-muted tabular-nums">{b.n}{Number.isFinite(b.from) && <> · dès {euros(b.from)}</>}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ——— Appel final ——— */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-24 pb-4 text-center">
        <h2 className="display text-4xl sm:text-6xl">Quels sont tes critères ?</h2>
        <p className="text-muted mt-4 text-lg max-w-xl mx-auto">Sans inscription, sans cookie publicitaire, sans vendeur qui paie pour passer devant.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link href="/trouver" className="btn btn-primary">Trouver mon smartphone</Link>
          <Link href="/comparer" className="btn btn-ghost">Comparer des modèles</Link>
        </div>
        <p className="mt-10 inline-flex items-center gap-2 text-xs text-muted"><FrenchFlag height={10} /> Conçu en France, pour le marché français</p>
      </section>
    </div>
  );
}
