import type { Metadata } from "next";
import Catalogue from "../page";
import Link from "next/link";

// Rubrique « Pliables » du catalogue, à sa propre adresse : la page du catalogue avec le format livre et le format à clapet.
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Smartphones pliables : format livre ou clapet ?",
  description: "Compare les smartphones pliables du catalogue en France : format livre pour le grand écran, clapet pour la poche, prix relevés, autonomie, dimensions et suivi.",
  alternates: { canonical: "/catalogue/pliables" },
};

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  return <>
    {await Catalogue({ searchParams: Promise.resolve({ ...sp, forme: "pliables" }) })}
    <section aria-labelledby="choisir-pliable" className="mx-auto max-w-7xl px-4 sm:px-6 pb-8">
      <div className="bg-panel rounded-3xl border border-line p-5 sm:p-8">
        <h2 id="choisir-pliable" className="display text-2xl sm:text-3xl">Quel format pliable choisir ?</h2>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <div className="border border-line rounded-2xl p-4"><h3 className="font-bold text-lg">Format livre</h3><p className="text-sm text-muted mt-2">Un grand écran intérieur peut être utile pour lire, parcourir des documents ou utiliser plusieurs applications. Vérifie le poids, les dimensions fermé et ouvert, la pliure et l’autonomie réelle avec l’écran intérieur.</p></div>
          <div className="border border-line rounded-2xl p-4"><h3 className="font-bold text-lg">Format à clapet</h3><p className="text-sm text-muted mt-2">L’appareil se replie pour rentrer facilement en poche. Compare l’écran extérieur, les fonctions utilisables téléphone fermé, les dimensions dépliées et l’autonomie. Compact en poche ne signifie pas compact à une main.</p></div>
        </div>
        <p className="text-sm text-muted mt-4">Avant d’acheter un pliable, vérifie aussi la résistance annoncée, les conditions de garantie, la charnière et l’état de l’écran intérieur si l’appareil est reconditionné. Aucune durée de vie n’est déduite du format seul.</p>
        <div className="flex flex-wrap gap-3 mt-4"><Link className="btn btn-primary text-sm max-w-full text-center" style={{whiteSpace:"normal"}} href="/trouver">Choisir un pliable</Link><Link href="/guides/smartphone-compact" className="btn btn-ghost text-sm max-w-full text-center" style={{whiteSpace:"normal"}}>Guide des formats maniables</Link></div>
      </div>
    </section>
  </>;
}
