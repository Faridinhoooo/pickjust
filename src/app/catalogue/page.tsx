import { catalogCardPrices, catalogPrice, datedCatalogVariant, inPriceBand, primaryCatalogPrice } from "@/lib/catalog-price";
import { phoneVariantHref, validCompareVariant } from "@/lib/compareMeta";
import { LAST_KNOWN_LABELS } from "@/lib/last-known-price";
import {Favorites,Favorite} from "@/components/StudioControls";
import { OFFER_MAX_AGE_DAYS } from "@/lib/engine";
import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { brandAliases, brands, catalogSummaries, type ModelSummary } from "@/lib/queries";
import { searchModels } from "@/lib/search";
import { dateFr, euros, storageLabel } from "@/lib/format";
import { SEGMENT_LABELS, segmentOf } from "@/lib/chips";
import { launchRangeLabel } from "@/lib/phonePresentation";
import { approvedReview } from "@/lib/approvedReviews";
import { Crumbs } from "@/components/ui";
import { PhoneVisual } from "@/components/PhoneVisual";
import { ScrollToResults } from "@/components/ScrollToResults";
import { cardVisual } from "@/lib/visual";
import { CompareToggle, CompareTray } from "@/components/CompareTray";
import { compareByRange, familiesOf, familyById, placeModel } from "@/lib/families";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Catalogue des smartphones", description: "Les smartphones vendus en France dont le suivi de sécurité est documenté, rangés par marque et par gamme : caractéristiques sourcées, durée des correctifs et prix relevés chez les vendeurs.", alternates: { canonical: "/catalogue" } };

const PAGE = 96;
type SP = Record<string, string | undefined>;

export default async function Page({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const all = catalogSummaries();
  const allBrands = brands();
  const q = sp.q ?? "";

  // Recherche et filtres d'abord, marque ensuite : tous les compteurs (marques, gammes, total) portent sur les mêmes fiches.
  let list = searchModels(all, q, brandAliases());
  if (sp.os === "ios" || sp.os === "android") list = list.filter((m) => m.os === sp.os);
  if (sp.segment === "entree" || sp.segment === "milieu" || sp.segment === "haut") list = list.filter((m) => segmentOf(m.specs) === sp.segment);
  // Réseau : « 5g » = compatibilité 5G prouvée ; « 4g » = 4G uniquement prouvée. Une donnée inconnue ne passe dans aucun des deux.
  if (sp.reseau === "5g") list = list.filter((m) => m.net5g === "oui");
  if (sp.reseau === "4g") list = list.filter((m) => m.net5g === "non");
  if (sp.annee) list = list.filter((m) => m.release_date?.startsWith(sp.annee!));
  const bound = (raw?: string) => {
    const value = Number(raw);
    return Number.isFinite(value) && value > 0 ? value : 0;
  };
  const min = bound(sp.min), max = bound(sp.max);
  const price = (m: ModelSummary) => catalogPrice(m, sp.offre);
  if (min || max || ["1", "neuf", "reconditionne"].includes(sp.offre ?? "")) {
    list = list.filter(m => inPriceBand(price(m), min, max || Infinity));
  }
  // Rubrique « Pliables » : format livre et format à clapet ensemble. Son compteur ignore le filtre de format choisi.
  const folds = sp.forme === "pliables";
  const foldTotal = list.filter((m) => isFoldable(m)).length;
  const everyFormat = list.length;
  if (folds) list = list.filter((m) => isFoldable(m));
  else if (sp.forme) list = list.filter((m) => m.form_factor === sp.forme);
  // Compteur d'une marque = ce qu'affiche sa sélection : la marque et ses sous-marques (Xiaomi = Xiaomi + REDMI + POCO).
  const parentId = (id: string) => allBrands.find((b) => b.id === id)?.parent_id ?? null;
  const brandCount = new Map<string, number>();
  for (const m of list) {
    brandCount.set(m.brand_id, (brandCount.get(m.brand_id) ?? 0) + 1);
    const pa = parentId(m.brand_id);
    if (pa) brandCount.set(pa, (brandCount.get(pa) ?? 0) + 1);
  }
  const filteredTotal = list.length;
  if (sp.marque) {
    const ids = new Set([sp.marque, ...allBrands.filter((b) => b.parent_id === sp.marque).map((b) => b.id)]);
    list = list.filter((m) => ids.has(m.brand_id));
  }
  const brandTotal = list.length;
  const familyCount = new Map<string, number>();
  for (const m of list) { const f = placeModel(m).family?.id; if (f) familyCount.set(f, (familyCount.get(f) ?? 0) + 1); }
  if (sp.gamme) list = list.filter((m) => placeModel(m).family?.id === sp.gamme);
  if (sp.tri === "prix") list = [...list].sort((a,b) => price(a) - price(b));
  if (sp.tri === "nom") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "fr"));
  if (sp.tri === "recent") list = [...list].sort((a, b) => (b.release_date ?? "").localeCompare(a.release_date ?? ""));

  const brand = allBrands.find((b) => b.id === sp.marque);
  // Gammes de la marque choisie (et de ses sous-marques : Xiaomi → REDMI, POCO), avec le nombre de fiches visibles.
  const brandIds = sp.marque ? [sp.marque, ...allBrands.filter((b) => b.parent_id === sp.marque).map((b) => b.id)] : [];
  const brandFamilies = brandIds.flatMap((b) => familiesOf(b)).filter((f) => (familyCount.get(f.id) ?? 0) > 0);
  const serie = sp.gamme ? familyById(sp.gamme) : null;
  const parentOf = (id: string) => allBrands.find((b) => b.id === id)?.parent_id;
  // Les compteurs reflètent les modèles accessibles avec les filtres actuels.
  const has = (id: string) => (brandCount.get(id) ?? 0) > 0;
  const navBrands = allBrands.filter(b => !b.parent_id && has(b.id))
    .flatMap(b => [b, ...allBrands.filter(c => c.parent_id === b.id && has(c.id))]);
  const years = [...new Set(all.map((m) => m.release_date?.slice(0, 4)).filter((y): y is string => !!y && /^\d{4}$/.test(y)))].sort().reverse();

  const brandOrder = navBrands.map((b) => b.id);
  const byRange = !sp.tri;
  // Tri par défaut : marque → gamme (ordre de présentation) → génération récente → variante. Appliqué avant la pagination.
  if (byRange) list = [...list].sort(compareByRange(brandOrder));
  if (folds) list = [...list].sort((a, b) => Number(a.form_factor === "clapet") - Number(b.form_factor === "clapet"));
  const page = Math.max(1, Number(sp.page) || 1);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const shown = list.slice((page - 1) * PAGE, page * PAGE);
  const href = (patch: SP) => {
    const p = new URLSearchParams(Object.entries({ ...sp, ...patch }).filter(([, v]) => v) as [string, string][]);
    if (!("page" in patch)) p.delete("page");
    const path = p.get("forme") === "pliables" ? (p.delete("forme"), "/catalogue/pliables") : "/catalogue";
    const qs = p.toString();
    return qs ? `${path}?${qs}` : path;
  };
  // La rubrique Pliables n'est pas un filtre à effacer : elle a sa propre adresse.
  const active = ["os", "forme", "segment", "reseau", "annee", "offre", "min", "max", "tri", "q", "marque", "gamme"].filter((k) => sp[k] && !(k === "forme" && folds)).length;
  const select = "bg-page border border-line rounded-lg px-2.5 py-2 text-sm min-h-[40px]";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 pb-28">
      <Crumbs items={[{ href: "/catalogue", label: "Catalogue" }, ...(folds ? [{ href: href({ marque: undefined, gamme: undefined }), label: "Pliables" }] : []), ...(brand ? [{ href: href({ gamme: undefined }), label: brand.name }] : []), ...(serie ? [{ label: serie.label }] : [])]} />
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <h1 className="display text-3xl sm:text-5xl">{folds && !brand ? "Pliables" : brand ? brand.name : "Catalogue"}{folds && brand && !serie ? <span className="text-muted"> · pliables</span> : null}{serie ? <span className="text-muted"> · {serie.label}</span> : null}</h1>
        <p className="text-sm text-muted" aria-live="polite">{list.length} modèle{list.length > 1 ? "s" : ""}{q && <> pour « {q} »</>}</p>
      </div>
      <Favorites />{folds && <p className="text-sm text-muted mt-1 max-w-3xl">Tous les smartphones pliables du catalogue : les modèles « livre », qui s&apos;ouvrent en petite tablette, puis les modèles à clapet, qui se replient en carré compact.</p>}<p className={`${folds ? "hidden" : "hidden sm:block"} text-sm text-muted mt-1 max-w-3xl`}>Nous privilégions les modèles avec au moins deux ans de correctifs restants. Certains modèles restent consultables si leur suivi officiel est actif ou si leur échéance officielle est encore à venir. Les offres actuelles sont vérifiées il y a moins de {OFFER_MAX_AGE_DAYS} jours pour la capacité indiquée ; les anciens prix sont signalés.</p>

      {/* Recherche rapide et filtres : une seule ligne défilante sur mobile. */}
      <form key={JSON.stringify(sp)} action={folds ? "/catalogue/pliables" : "/catalogue"} method="get" role="search" className="mt-4 bg-panel rounded-2xl p-2.5 grid gap-2">
        {sp.marque && <input type="hidden" name="marque" value={sp.marque} />}
        {sp.gamme && <input type="hidden" name="gamme" value={sp.gamme} />}
        <div className="flex gap-2">
          <label className="flex-1">
            <span className="sr-only">Rechercher un modèle, une marque ou une gamme</span>
            <input name="q" defaultValue={q} placeholder="Rechercher : Galaxy A, Redmi Note, Pixel 9…" className="w-full bg-page border border-line rounded-lg px-3 py-2 min-h-[40px]" />
          </label>
          <button className="btn btn-primary !min-h-[40px] !py-2 !px-4 text-sm">Rechercher</button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-2.5 px-2.5 items-center md:flex-wrap md:overflow-visible">
          <select name="os" defaultValue={sp.os ?? ""} aria-label="Système" className={select}>
            <option value="">Système</option><option value="ios">iPhone (iOS)</option><option value="android">Android</option>
          </select>
          <select name="reseau" defaultValue={sp.reseau ?? ""} aria-label="Réseau" className={select}>
            <option value="">Réseau</option><option value="5g">5G</option><option value="4g">4G uniquement</option>
          </select>
          <select name="segment" defaultValue={sp.segment ?? ""} aria-label="Niveau de puissance actuel" className={select}>
            <option value="">Puissance actuelle</option><option value="entree">{SEGMENT_LABELS.entree}</option><option value="milieu">{SEGMENT_LABELS.milieu}</option><option value="haut">{SEGMENT_LABELS.haut}</option>
          </select>
          <select name="forme" defaultValue={folds ? "pliables" : sp.forme ?? ""} aria-label="Format" className={select}>
            <option value="">Format</option><option value="classique">Classique</option><option value="pliables">Pliables (tous)</option><option value="pliable">Pliable livre</option><option value="clapet">À clapet</option><option value="durci">Durci</option>
          </select>
          <select name="offre" defaultValue={sp.offre ?? ""} aria-label="Prix vérifié" className={select}>
            <option value="">Prix : tous</option><option value="1">Avec un prix vérifié</option><option value="neuf">Prix neuf vérifié</option><option value="reconditionne">Prix reconditionné vérifié</option>
          </select>
          <select name="annee" defaultValue={sp.annee ?? ""} aria-label="Année de sortie" className={select}>
            <option value="">Année</option>{years.map((y) => <option key={y}>{y}</option>)}
          </select>
          <label className="flex items-center gap-1.5 shrink-0 text-sm"><span className="text-muted">Plus de</span>
            <input name="min" type="number" min={0} step="any" defaultValue={sp.min} placeholder="€" aria-label="Prix minimum en euros, borne exclue" className={select+" w-20"} />
          </label>
          <label className="flex items-center gap-1.5 shrink-0 text-sm"><span className="text-muted">Max</span>
            <input name="max" type="number" min={0} step="any" defaultValue={sp.max} placeholder="€" aria-label="Prix maximum en euros" className={`${select} w-20`} />
          </label>
          <select name="tri" defaultValue={sp.tri ?? ""} aria-label="Tri" className={select}>
            <option value="">Tri : par gamme</option><option value="recent">Plus récents</option><option value="prix">Prix croissant</option><option value="nom">Nom</option>
          </select>
        </div>
      </form>

      {active > 0 && <div className="catalog-context">
        <span>{min>0||max>0 ? <><b>Prix vérifié</b>{min>0 && <> · Plus de {euros(min)}</>}{max>0 && <> · Jusqu’à {euros(max)}</>}</> : <b>{list.length} modèle{list.length>1?"s":""} dans la sélection</b>}</span>
        <Link href="/catalogue">Tout effacer · {all.length} modèles</Link>
      </div>}
      {/* Marques sur mobile et tablette : rangée défilante. */}
      <nav aria-label="Marques" className="lg:hidden mt-3 -mx-4 px-4 flex gap-2 overflow-x-auto no-scrollbar">
        <Link scroll={false} href={href({ marque: undefined, gamme: undefined, forme: undefined })} className={chip(!sp.marque && !folds)}>Toutes {(folds ? everyFormat : filteredTotal) || ""}</Link>
        {foldTotal > 0 && <Link scroll={false} href={href({ marque: undefined, gamme: undefined, forme: folds ? undefined : "pliables" })} aria-current={folds && !sp.marque ? "true" : undefined} className={chip(folds && !sp.marque)}>Pliables <span className="text-muted font-normal">{foldTotal}</span></Link>}
        {navBrands.map((b) => (
          <Link scroll={false} key={b.id} href={href({ marque: b.id, gamme: undefined })} aria-current={sp.marque === b.id ? "true" : undefined} className={chip(sp.marque === b.id)}>
            {b.name} <span className="text-muted font-normal">{brandCount.get(b.id) ?? 0}</span>
          </Link>
        ))}
      </nav>
      {brandFamilies.length > 1 && (
        <nav aria-label="Gammes" className="mt-2 lg:mt-3 -mx-4 px-4 lg:mx-0 lg:px-0 flex gap-2 overflow-x-auto no-scrollbar lg:flex-wrap lg:overflow-visible">
          <Link scroll={false} href={href({ gamme: undefined })} className={chip(!sp.gamme, true)}>Toutes les gammes</Link>
          {brandFamilies.map((f) => (
            <Link scroll={false} key={f.id} href={href({ gamme: sp.gamme === f.id ? undefined : f.id })} aria-current={sp.gamme === f.id ? "true" : undefined} className={chip(sp.gamme === f.id, true)}>
              {f.label} <span className="text-muted font-normal">{familyCount.get(f.id)}</span>
            </Link>
          ))}
        </nav>
      )}

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[236px_minmax(0,1fr)] gap-6 items-start">
        {/* Menu sur ordinateur : marques puis gammes de la marque choisie, fixe pendant le défilement. */}
        <aside className="hidden lg:flex flex-col gap-3 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto no-scrollbar text-sm">
          <nav aria-label="Marques" className="bg-panel/70 border border-line rounded-2xl p-2">
            <h2 className="px-2.5 pt-1.5 pb-2 text-sm font-semibold text-muted">Marques</h2>
            <ul className="grid grid-cols-[minmax(0,1fr)] gap-0.5">
              <li><Link scroll={false} href={href({ marque: undefined, gamme: undefined, forme: undefined })} aria-current={!sp.marque && !folds ? "true" : undefined} className={side(!sp.marque && !folds)}>
                <Mono label="★" on={!sp.marque && !folds} /><span className="flex-1 min-w-0 truncate">Toutes</span>{(folds ? everyFormat : filteredTotal) > 0 && <Count n={folds ? everyFormat : filteredTotal} on={!sp.marque && !folds} />}<Chevron />
              </Link></li>
              {foldTotal > 0 && <li><Link scroll={false} href={href({ marque: undefined, gamme: undefined, forme: folds ? undefined : "pliables" })} aria-current={folds && !sp.marque ? "true" : undefined} className={side(folds && !sp.marque)}>
                <FoldIcon on={folds && !sp.marque} /><span className="flex-1 min-w-0 truncate">Pliables</span><Count n={foldTotal} on={folds && !sp.marque} /><Chevron />
              </Link></li>}
              {navBrands.map((b) => {
                const on = sp.marque === b.id;
                const sub = !!parentOf(b.id);
                return (
                  <li key={b.id} className={sub ? "pl-5 relative before:absolute before:left-[1.35rem] before:top-0 before:bottom-0 before:w-px before:bg-line" : ""}>
                    {on && brandFamilies.length > 1 ? (
                      // Marque active avec plusieurs gammes : un clic replie ou déplie ses gammes, sans changer le filtre (une seule gamme : pas de sous-menu).
                      <details open className="group/fam">
                        <summary aria-current="true" className={`${side(on, sub)} list-none cursor-pointer select-none [&::-webkit-details-marker]:hidden`}>
                          {!sub && <Mono label={b.name[0]} on={on} />}<span className="flex-1 min-w-0 truncate">{b.name}</span><Count n={brandCount.get(b.id) ?? 0} on={on} />
                          <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden className="shrink-0 text-muted transition-transform group-open/fam:rotate-90"><path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </summary>
                      <ul aria-label={`Gammes ${b.name}`} className="mt-1 mb-1.5 ml-[1.35rem] pl-2 border-l border-line grid grid-cols-[minmax(0,1fr)] gap-0.5">
                        <li><Link scroll={false} href={href({ gamme: undefined })} aria-current={!sp.gamme ? "true" : undefined} className={fam(!sp.gamme)}>
                          <span className="flex-1 min-w-0 truncate">Toutes les gammes</span><span className="tabular-nums text-[11px]">{brandTotal}</span>
                        </Link></li>
                        {brandFamilies.map((f) => (
                          <li key={f.id}><Link scroll={false} href={href({ gamme: sp.gamme === f.id ? undefined : f.id })} aria-current={sp.gamme === f.id ? "true" : undefined} title={f.label} className={fam(sp.gamme === f.id)}>
                            <span className="flex-1 min-w-0 truncate">{shortFamily(f.label, b.name)}</span><span className="tabular-nums text-[11px]">{familyCount.get(f.id) ?? 0}</span>
                          </Link></li>
                        ))}
                      </ul>
                      </details>
                    ) : (
                      <Link scroll={false} href={href({ marque: b.id, gamme: undefined })} aria-current={on ? "true" : undefined} className={side(on, sub)}>
                        {!sub && <Mono label={b.name[0]} on={on} />}<span className="flex-1 min-w-0 truncate">{b.name}</span><Count n={brandCount.get(b.id) ?? 0} on={on} /><Chevron />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <section id="resultats" aria-label="Résultats" className="lg:min-h-[calc(100vh-6rem)]">
          <ScrollToResults selection={`${sp.marque ?? ""}|${sp.gamme ?? ""}|${sp.forme ?? ""}`} />
          {(() => {
            // Une section repliable par gamme (et par marque si aucune marque n'est choisie) ; générations dans l'ordre, en grille continue.
            type Group = { key: string; brand: string; family: string; famId: string | null; count: number; gens: { label: string | null; items: ModelSummary[] }[] };
            const groups: Group[] = [];
            for (const m of shown) {
              const p = byRange ? placeModel(m) : { family: null, genLabel: null };
              const famLabel = byRange ? p.family?.label ?? `Autres modèles ${m.brand_name}` : "";
              const k = byRange ? `${m.brand_id}|${famLabel}` : "tout";
              let g = groups[groups.length - 1];
              if (!g || g.key !== k) { g = { key: k, brand: m.brand_name, family: famLabel, famId: p.family?.id ?? null, count: 0, gens: [] }; groups.push(g); }
              g.count++;
              let gen = g.gens[g.gens.length - 1];
              if (!gen || gen.label !== p.genLabel) { gen = { label: p.genLabel, items: [] }; g.gens.push(gen); }
              gen.items.push(m);
            }
            // Premières cartes visibles : photos chargées tout de suite et en priorité (pas de chargement différé).
            const first = new Set(shown.slice(0, 6).map((m) => m.id));
            if (!groups.length) return <p className="text-muted py-10 text-center">Aucun modèle ne correspond à ces critères. <Link className="underline" href="/catalogue">Voir les {all.length} modèles</Link></p>;
            const grid = (items: ModelSummary[], inRange = false) => (
              <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
                {items.map((m) => <Card key={m.id} m={m} offerState={sp.offre} inRange={inRange} eager={first.has(m.id)} />)}
              </ul>
            );
            if (!byRange) return grid(groups.flatMap((g) => g.gens.flatMap((x) => x.items)));
            const formatOf = (g: Group) => g.gens[0]?.items[0]?.form_factor === "clapet" ? "clapet" : "livre";
            return groups.map((g, gi) => (
              <Fragment key={g.key}>
              {folds && (gi === 0 || formatOf(groups[gi - 1]) !== formatOf(g)) && (
                <div className="pj-fold-head">
                  <h2>{formatOf(g) === "clapet" ? "À clapet" : "Pliables livre"}</h2>
                  <p>{formatOf(g) === "clapet" ? "Se replient en carré : très compacts en poche, un petit écran extérieur pour les notifications." : "S'ouvrent en petite tablette : grand écran intérieur pour lire, travailler ou regarder des vidéos."}</p>
                </div>
              )}
              <details open className="group/sec mb-5 border-t border-line" id={g.famId ? `gamme-${g.famId}` : undefined}>
                <summary className="list-none cursor-pointer select-none flex items-center justify-between gap-3 px-3 py-2.5 min-h-[44px] [&::-webkit-details-marker]:hidden">
                  <h2 id={`g-${gi}`} className="font-extrabold text-base sm:text-lg tracking-tight">
                    {(!sp.marque || g.brand !== brand?.name) && !startsWithBrand(g.family, g.brand) ? <span className="text-muted font-semibold">{g.brand} · </span> : null}{g.family}
                  </h2>
                  <span className="flex items-center gap-2 text-xs text-muted">
                    {g.count} modèle{g.count > 1 ? "s" : ""}
                    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden className="transition-transform group-open/sec:rotate-180"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                </summary>
                {/* Grille continue : les générations se suivent dans l'ordre (récente d'abord) sans retour à la ligne forcé. */}
                <div className="px-2 pb-2">{grid(g.gens.flatMap((x) => x.items), true)}</div>
              </details>
              </Fragment>
            ));
          })()}
          {pages > 1 && (
            <nav aria-label="Pagination" className="flex flex-wrap gap-2 mt-4">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Link key={n} href={href({ page: String(n) })} aria-current={n === page ? "page" : undefined} className={`min-w-[44px] min-h-[44px] grid place-items-center rounded-lg border ${n === page ? "border-red text-red font-bold" : "border-line"}`}>{n}</Link>
              ))}
            </nav>
          )}
        </section>
      </div>
      <CompareTray />
    </div>
  );
}

/** Pliable au sens large : format livre ou à clapet. */
const isFoldable = (m: { form_factor: string | null }) => m.form_factor === "pliable" || m.form_factor === "clapet";
function FoldIcon({ on }: { on: boolean }) {
  return <span aria-hidden className={`shrink-0 grid place-items-center size-6 rounded-lg ${on ? "bg-red text-white" : "bg-page border border-line text-muted group-hover/it:text-text"}`}>
    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M8 3.5 3 2v12l5 1.5M8 3.5 13 2v12l-5 1.5M8 3.5v12" /></svg>
  </span>;
}
const chip = (on: boolean, small = false) =>
  `shrink-0 inline-flex items-center gap-1.5 px-3 ${small ? "py-1.5 min-h-[36px] text-xs" : "py-2 min-h-[40px] text-sm"} rounded-full border font-semibold whitespace-nowrap ${on ? "border-red bg-red-soft" : "border-line hover:border-text/40"}`;
const side = (on: boolean, small = false) =>
  `group/it relative flex items-center gap-2.5 px-2.5 ${small ? "py-1.5 min-h-[34px]" : "py-1.5 min-h-[36px]"} rounded-xl transition-colors ${on ? "bg-page font-bold shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-line before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[3px] before:rounded-full before:bg-red" : "text-text/85 hover:bg-page/70 hover:text-text"}`;
const fam = (on: boolean) => `flex items-center gap-2 px-2.5 py-1 min-h-[30px] rounded-lg text-[13px] ${on ? "text-red font-bold bg-red-soft" : "text-muted hover:text-text hover:bg-page/70"}`;
function Mono({ label, on }: { label: string; on: boolean }) {
  return <span aria-hidden className={`shrink-0 grid place-items-center size-6 rounded-lg text-[11px] font-extrabold ${on ? "bg-red text-white" : "bg-page border border-line text-muted group-hover/it:text-text"}`}>{label}</span>;
}
function Count({ n, on }: { n: number; on: boolean }) {
  return <span className={`shrink-0 min-w-[1.75rem] text-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${on ? "bg-red-soft text-red" : "bg-page/80 text-muted"}`}>{n}</span>;
}
function Chevron() {
  return <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden className="shrink-0 text-muted opacity-0 -translate-x-1 transition-all group-hover/it:opacity-100 group-hover/it:translate-x-0 group-aria-[current=true]/it:opacity-100 group-aria-[current=true]/it:translate-x-0"><path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

/** Carte compacte : vignette, identité, prix par état (jamais un budget sans prix), deux faits clés. */
/** « POCO » + « POCO F » : la gamme contient déjà le nom de la marque, inutile de le répéter. */
const startsWithBrand = (family: string, brandName: string) => family.toLocaleLowerCase("fr").startsWith(brandName.toLocaleLowerCase("fr"));
/** Sous la marque dans le menu : « HONOR Magic V (pliables) » → « Magic V (pliables) ». */
const shortFamily = (family: string, brandName: string) => {
  let rest = startsWithBrand(family, brandName) ? family.slice(brandName.length).trim() : family;
  if (/^\(.*\)$/.test(rest)) rest = rest.slice(1, -1);
  return rest ? rest.charAt(0).toLocaleUpperCase("fr") + rest.slice(1) : family;
};
const SUB = "text-xs text-text/70";

function Card({ m, offerState, inRange = false, eager = false }: { m: ModelSummary; offerState?: string; inRange?: boolean; eager?: boolean }) {
  const fam = placeModel(m).family;
  const launch = launchRangeLabel(m.id, approvedReview(m.id)?.summary);
  const prices = catalogCardPrices(m, offerState);
  const datedVariant = prices.length ? undefined : datedCatalogVariant(m);
  const historical=prices.length||m.dated?null:m.historical;
  const historicalVariant=historical && (historical.condition==="neuf"||historical.condition==="reconditionne") && m.storages.includes(historical.storageGb)
    ? validCompareVariant({storageGb:historical.storageGb,condition:historical.condition}) : undefined;
  const primaryVariant = primaryCatalogPrice(prices)?.variant ?? datedVariant ?? historicalVariant;
  const score = typeof m.specs.chip_score === "number" ? m.specs.chip_score : null;
  const visual = cardVisual(m.thumb, m.form_factor, m.brand_id, m.id);
  return (
    <li data-brand={m.brand_id} className="card-link gp-retail-catalogue-card group relative bg-panel border border-line rounded-2xl p-3 flex gap-3 hover:border-text/30 transition-colors">
      <div className="absolute top-3 right-3 z-10"><CompareToggle round id={m.id} name={m.name} visual={visual} variant={primaryVariant} /></div>
      <div className="absolute bottom-2 right-2 z-10"><Favorite compact id={m.id} name={m.name}/></div>
        <div className="relative shrink-0 w-[92px] self-center">
        <div data-fly className={`w-[92px] h-[124px] ${visual.type === "photo" ? "rounded-xl overflow-hidden" : ""}`}>
          <PhoneVisual visual={visual} alt={m.name} className="w-full h-full" caption={false} stage bare eager={eager} />
        </div>
        {score !== null && <span className="block text-center text-xs text-muted mt-1">Puissance <strong className="text-text tabular-nums">{score}/100</strong></span>}
      </div>
      <div className="min-w-0 flex-1 flex flex-col gap-1 pb-8">
        {/* Dans une section de gamme, marque et gamme sont déjà dans l'en-tête : pas de surtitre. */}
        {!inRange && (
          <p className="text-xs text-muted font-semibold truncate pr-10">
            {fam ? (startsWithBrand(fam.label, m.brand_name) ? fam.label : `${m.brand_name} · ${fam.label}`) : m.brand_name}
          </p>
        )}
        <h4 className="font-semibold text-base leading-tight -mt-0.5 pr-9">
          <Link href={phoneVariantHref(m.id, primaryVariant)} className="after:absolute after:inset-0 group-hover:text-red focus-visible:outline-none">{m.name}</Link>
        </h4>
        <p className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 pr-10 ${SUB}`}>
          <span>{shortRelease(m.release_date)}</span>
          {launch && <span title="Positionnement à sa sortie">· {launch} à sa sortie</span>}
          {m.net5g === "non" && <span className="font-semibold text-text">· 4G</span>}
          {m.form_factor && m.form_factor !== "classique" && <span>· {m.form_factor === "pliable" ? "Pliable" : m.form_factor === "clapet" ? "À clapet" : "Durci"}</span>}
        </p>
        {prices.length ? (
          <ul className="flex flex-wrap gap-1.5 mt-0.5">
            {prices.map((b) => (
              <li key={b.condition} className="max-w-full">
                <Link href={phoneVariantHref(m.id, b.variant)} className={`gp-retail-offer relative z-[1] inline-flex max-w-full min-h-[44px] flex-wrap content-center items-baseline gap-x-1.5 border rounded-md px-1.5 py-1 hover:underline ${b.condition === "neuf" ? "border-text/25" : "border-ok/50"}`} title={b.kind === "total" ? "frais inclus" : b.kind === "depart" ? "prix de départ" : "hors frais, livraison à vérifier"}>
                  <span className="text-xs text-muted font-semibold">{b.condition === "neuf" ? "Neuf" : "Reconditionné"}{b.variant && ` · ${storageLabel(b.variant.storageGb)}`}</span>
                  <span className="gp-retail-price text-sm tabular-nums whitespace-nowrap">{euros(b.amount)}</span>
                  {b.kind !== "total" && <span className="text-[11px] text-warn font-semibold">{b.kind === "depart" ? "dès" : "hors frais"}</span>}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          m.dated ? (
            <p className={`${SUB} mt-0.5`} data-price-kind="date">Dernier prix relevé le {dateFr(m.dated.observedAt)}{datedVariant && <> · {storageLabel(datedVariant.storageGb)} · {datedVariant.condition === "neuf" ? "Neuf" : "Reconditionné"}</>} · <span className="tabular-nums font-semibold">{euros(m.dated.amount)}</span> · <span className="text-warn font-semibold">Prix et disponibilité à vérifier</span></p>
          ) : historical && historicalVariant ? (
            <p className={`${SUB} mt-0.5`} data-price-kind="historique">
              {LAST_KNOWN_LABELS.lastSeen(dateFr(historical.observedAt))} · {storageLabel(historical.storageGb)} · {historical.condition === "neuf" ? "Neuf" : "Reconditionné"} · <span className="tabular-nums font-semibold">{euros(historical.amount)}</span>{historical.kind === "hors_frais" && " hors frais à confirmer"} · <span className="text-warn font-semibold">{LAST_KNOWN_LABELS.status(historical.status)} (historique)</span>
            </p>
          ) : (
            <p className={`${SUB} mt-0.5`}>{m.priceNote?.kind === "rupture" ? `En rupture chez ${m.priceNote.seller}` : m.priceNote?.kind === "depart" ? "Prix « à partir de » à vérifier" : "Prix inconnu"}</p>
          )
        )}
        <SpecGrid r={m.reliable} storages={m.storages} />
      </div>
    </li>
  );
}

const MONTHS_SHORT = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
function shortRelease(d: string | null) {
  if (!d) return "Sortie non renseignée";
  if (/^\d{4}$/.test(d)) return d;
  return `${MONTHS_SHORT[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`;
}


const ICONS: Record<string, React.ReactNode> = {
  screen: <path d="M3 6V3h3M10 3h3v3M13 10v3h-3M6 13H3v-3" />,
  ram: <><rect x="2" y="5" width="12" height="6" rx="1" /><path d="M5 11v2M8 11v2M11 11v2M5 5V3M8 5V3M11 5V3" /></>,
  hz: <path d="M1.5 8h2l1.5-4 2 8 2-6 1.5 2h4" />,
  battery: <><rect x="1.5" y="4.5" width="11" height="7" rx="1.5" /><path d="M14.5 7v2" /></>,
  storage: <><ellipse cx="8" cy="4" rx="5.5" ry="2" /><path d="M2.5 4v8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2V4" /></>,
};

/** Caractéristiques clés en grille avec icônes, uniquement si elles viennent d'une source officielle. */
function SpecGrid({ r, storages }: { r: Record<string, unknown>; storages: number[] }) {
  const n = (k: string) => (typeof r[k] === "number" ? (r[k] as number) : null);
  const st = storages.filter((g) => g > 0);
  const items: [string, string][] = [];
  if (n("screen_in") !== null) items.push(["screen", `${String(n("screen_in")).replace(".", ",")}″`]);
  if (n("ram_gb") !== null) items.push(["ram", `${n("ram_gb")} Go RAM`]);
  if (n("refresh_hz") !== null) items.push(["hz", `${n("refresh_hz")} Hz`]);
  if (n("battery_mah") !== null) items.push(["battery", `${n("battery_mah")!.toLocaleString("fr-FR")} mAh`]);
  if (items.length < 4 && st.length) items.push(["storage", st.map((g) => (g >= 1024 ? `${g / 1024} To` : `${g} Go`)).join(" / ")]);
  if (!items.length) return null;
  return (
    <ul className="mt-auto pt-1.5 grid grid-cols-2 gap-x-3 gap-y-1.5">
      {items.slice(0, 4).map(([k, v]) => (
        <li key={k} className="flex items-center gap-1.5 text-xs text-text/75 min-w-0">
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-muted" aria-hidden>{ICONS[k]}</svg>
          <span className="truncate tabular-nums">{v}</span>
        </li>
      ))}
    </ul>
  );
}
