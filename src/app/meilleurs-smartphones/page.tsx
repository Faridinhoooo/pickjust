import type { Metadata } from "next";
import Link from "next/link";
import { budgetGuide, GUIDE_BUDGETS, GUIDE_RANGES } from "@/lib/budget-guide";
import { candidates } from "@/lib/queries";
import { euros } from "@/lib/format";
import { EDITORIAL_GUIDES, editorialGuideHref } from "@/lib/editorial-guides";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Meilleurs smartphones par budget et conseils d’achat",
  description: "Quel smartphone acheter à 150, 200, 400, 500, 800 € ou plus ? Compare les offres relevées en France et découvre nos conseils photo, vidéo, autonomie et reconditionné.",
  alternates: { canonical: "/meilleurs-smartphones" },
};

export default function Page() {
  const today = new Date();
  const models = candidates();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <h1 className="display text-4xl sm:text-6xl">Meilleurs smartphones <span className="text-red">par budget</span></h1>
      <p className="text-muted mt-3 max-w-3xl">Pour chaque plafond : une sélection selon les données disponibles et les offres relevées récemment. Tu peux aussi explorer une tranche de prix précise ou partir de ton usage. Les prix et la disponibilité finale restent à vérifier chez le vendeur.</p>
      <section aria-labelledby="tranches" className="mt-8">
        <h2 id="tranches" className="display text-2xl sm:text-3xl">Explorer une tranche de prix</h2>
        <ul className="grid sm:grid-cols-2 gap-4 mt-4">
          {GUIDE_RANGES.map((r) => (
            <li key={r.slug} className="bg-panel rounded-3xl p-5 sm:p-6">
              <h3 className="display text-2xl"><Link className="hover:underline inline-flex items-center min-h-[44px]" href={`/meilleurs-smartphones/${r.slug}`}>Smartphones {r.label}</Link></h3>
              <p className="text-sm text-muted mt-2">{r.intro}</p>
              <Link className="inline-flex items-center min-h-[44px] underline underline-offset-4 text-sm mt-2" href={`/meilleurs-smartphones/${r.slug}`}>Découvrir la sélection</Link>
            </li>
          ))}
        </ul>
      </section>
      <h2 className="display text-2xl sm:text-3xl mt-10">Quel est ton budget maximal ?</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {GUIDE_BUDGETS.map((b) => {
          const g = budgetGuide(b, models, today);
          const pick = g.pick;
          return (
            <li key={b} className="relative bg-panel rounded-3xl hover:border-text/30 p-5 flex flex-col gap-2">
              <h3 className="display text-3xl">
                <Link href={`/meilleurs-smartphones/${b}`} className="after:absolute after:inset-0 hover:text-red">{euros(b)}</Link>
              </h3>
              <p className="text-sm text-muted">{g.offers.length ? `${g.models} modèle${g.models > 1 ? "s" : ""} · ${g.offers.length} offre${g.offers.length > 1 ? "s" : ""}` : "Pas encore d'offre relevée"}</p>
              {pick && <p className="text-sm break-words">{pick.total === null ? "Piste à vérifier : " : "Notre choix : "}{pick.entry.model.name} · {euros(pick.total ?? pick.shown)}<span className="block text-xs text-muted">{pick.total === null ? "Total non confirmé" : "Frais inclus · disponibilité à vérifier"}</span></p>}
            </li>
          );
        })}
      </ul>
      <section aria-labelledby="conseils-achat" className="mt-10">
        <h2 id="conseils-achat" className="display text-2xl sm:text-3xl">Quel usage est le plus important pour toi ?</h2>
        <p className="text-sm text-muted mt-2">Six guides pratiques pour reconnaître les qualités qui comptent vraiment dans ton choix.</p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">{EDITORIAL_GUIDES.map(g=><li key={g.slug} className="bg-panel rounded-2xl border border-line p-5"><h3 className="font-bold text-lg"><Link className="hover:underline inline-flex items-center min-h-[44px]" href={editorialGuideHref(g.slug)}>{g.label}</Link></h3><p className="text-sm text-muted mt-2">{g.description}</p></li>)}</ul>
      </section>
    </div>
  );
}
