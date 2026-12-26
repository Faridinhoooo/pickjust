import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { editorialExamples, editorialGuideHref, editorialResultHref, EDITORIAL_GUIDES, resolveEditorialGuide } from "@/lib/editorial-guides";
import { candidates, thumbnails } from "@/lib/queries";
import { dateFr, euros, storageLabel } from "@/lib/format";
import { CONDITION_LABELS } from "@/lib/engine";
import { Crumbs, Thumb } from "@/components/ui";
import { phoneVariantHref, validCompareVariant } from "@/lib/compareMeta";

export const dynamic = "force-dynamic";
type Params = { params: Promise<{slug:string}> };
export async function generateMetadata({params}:Params):Promise<Metadata> {
  const guide=resolveEditorialGuide((await params).slug);
  if(!guide) return {title:"Guide introuvable",robots:{index:false,follow:false}};
  return {title:guide.title,description:guide.description,alternates:{canonical:editorialGuideHref(guide.slug)}};
}

export default async function Page({params}:Params) {
  const guide=resolveEditorialGuide((await params).slug);
  if(!guide) notFound();
  const examples=guide.examples ? editorialExamples(guide,candidates(),new Date()) : [];
  const thumbs=examples.length ? thumbnails() : null;
  const resultHref=editorialResultHref(guide);
  return <article className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-10">
    <Crumbs items={[{href:"/meilleurs-smartphones",label:"Guides d’achat"},{label:guide.label}]} />
    <div className="bg-panel rounded-3xl border border-line p-5 sm:p-8">
      <p className="eyebrow">Conseil d’achat · GuidePhone</p>
      <h1 className="display text-3xl sm:text-5xl mt-3 max-w-3xl">{guide.title}</h1>
      <p className="text-muted mt-4 max-w-3xl leading-relaxed">{guide.intro}</p>
      <div className="flex flex-wrap gap-2 mt-5">
        {resultHref && <Link href={resultHref} className="btn btn-primary min-h-[44px] text-sm">Voir les choix selon ce besoin</Link>}
        <Link href={guide.budget ? `/trouver?budget=${guide.budget}` : "/trouver"} className={`btn ${resultHref ? "btn-ghost" : "btn-primary"} min-h-[44px] text-sm`}>{guide.budget ? "Personnaliser avec mon budget" : "Trouver mon smartphone"}</Link>
      </div>
      {resultHref && <p className="text-xs text-muted mt-3">Le lien ouvre la sélection pour ce critère, en neuf ou reconditionné, avec le plafond indiqué. Les prix datés sont signalés ; tu peux modifier les critères.</p>}
    </div>
    <section aria-labelledby="criteres" className="mt-8">
      <h2 id="criteres" className="display text-2xl sm:text-3xl">Les critères à regarder</h2>
      <ul className="grid md:grid-cols-3 gap-3 mt-4">
        {guide.sections.map((s,i)=><li className="p-5 bg-panel rounded-2xl border border-line min-w-0" key={s.title}>
          <span className="text-sm font-bold text-red tabular-nums">{String(i+1).padStart(2,"0")}</span>
          <h3 className="font-bold text-lg mt-2">{s.title}</h3><p className="text-sm text-muted leading-relaxed mt-2">{s.text}</p>
        </li>)}
      </ul>
    </section>
    {examples.length>0 && <section aria-labelledby="exemples" className="mt-10">
      <h2 id="exemples" className="display text-2xl sm:text-3xl">Des modèles à examiner</h2>
      <p className="mt-2 text-sm text-muted max-w-3xl">Pistes non classées, avec un avis issu des tests publiés et une variante dont un prix récent ou daté respecte le plafond. Un prix daté ne garantit ni le prix actuel ni la disponibilité. Les fiches précisent les sources et les compromis.</p>
      <ul className="grid sm:grid-cols-2 gap-3 mt-4">
        {examples.map(x=>{
          const e=x.entry;
          const variant=validCompareVariant({storageGb:e.config.storage_gb,condition:e.offer.condition === "occasion" ? undefined : e.offer.condition});
          const href=phoneVariantHref(e.model.id,variant);
          const dated=e.kind==="date";
          return <li key={e.model.id} className="bg-panel rounded-2xl border border-line p-4 sm:p-5 min-w-0 flex flex-col">
            <div className="flex gap-3 items-center min-w-0">
              <Thumb media={thumbs?.get(e.model.id)??null} brandId={e.model.brand_id} seed={e.model.id} alt={e.model.name} form={e.model.form_factor} size={80} refurb={e.offer.condition==="reconditionne"}/>
              <div className="min-w-0">
                <h3 className="font-bold text-lg leading-tight"><Link href={href} className="hover:underline">{e.model.name}</Link></h3>
                <p className="text-xs text-muted mt-1">{storageLabel(e.config.storage_gb)} · {CONDITION_LABELS[e.offer.condition]}</p>
                <p className="text-lg font-bold tabular-nums mt-1">{euros(e.total)}</p>
                <p className={`text-xs font-medium ${dated ? "text-warn" : "text-muted"}`}>{dated ? "Prix et disponibilité à vérifier" : "Frais inclus · disponibilité à vérifier"}</p>
                <p className="text-xs text-muted mt-1">Relevé {dated ? "daté" : "récent"} du {dateFr(x.observation)} · {e.offer.seller}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mt-4">{x.text}</p>
            <details className="mt-2 text-sm">
              <summary className="min-h-[44px] cursor-pointer flex items-center font-semibold">Sources des essais retenus</summary>
              <ul className="space-y-2">{x.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 break-words">{s.name}</a></li>)}</ul>
            </details>
            <Link href={href} className="btn btn-ghost min-h-[44px] mt-auto text-sm w-fit">Consulter la fiche</Link>
          </li>
        })}
      </ul>
    </section>}
    {guide.examples && !examples.length && <p className="text-sm text-muted mt-6">Pas de piste avec un montant total récent ou daté et un avis correspondant dans ces modèles pour le moment. Utilise la sélection personnalisée pour examiner les autres propositions.</p>}
    <section aria-labelledby="verifier" className="mt-8 bg-panel border border-line rounded-3xl p-5 sm:p-7">
      <h2 id="verifier" className="display text-2xl">À vérifier avant d’acheter</h2>
      <ul className="space-y-3 list-disc pl-5 text-sm sm:text-base mt-3 text-muted">{guide.checklist.map(t=><li key={t}>{t}</li>)}</ul>
      <p className="text-sm text-muted mt-4">GuidePhone rassemble des informations et avis sourcés ; nous ne prétendons pas avoir testé chaque appareil. <Link href="/classement" className="underline">Notre méthode de classement</Link> · <Link href="/couverture" className="underline">Sources et couverture</Link>.</p>
    </section>
    <nav aria-label="Pour aller plus loin" className="mt-8">
      <h2 className="display text-2xl">Pour aller plus loin</h2>
      <ul className="grid sm:grid-cols-2 gap-2 mt-4">{guide.links.map(l=><li key={l.href}><Link className="bg-panel border border-line rounded-2xl p-4 min-h-[44px] block text-sm font-semibold hover:underline" href={l.href}>{l.label} <span aria-hidden>›</span></Link></li>)}</ul>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-4">{EDITORIAL_GUIDES.filter(x=>x.slug!==guide.slug).map(x=><li key={x.slug}><Link className="text-sm inline-flex items-center min-h-[44px] underline underline-offset-4" href={editorialGuideHref(x.slug)}>{x.label}</Link></li>)}</ul>
    </nav>
  </article>;
}
