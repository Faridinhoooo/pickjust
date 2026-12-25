"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { catalogHref, CATALOG_FILTER_KEYS, type CatalogFilterKey, type CatalogParams } from "@/lib/catalogue-filters";

type Options = ReadonlyArray<readonly [string,string]>;
const GROUPS: ReadonlyArray<{key: CatalogFilterKey; title:string; options:Options}> = [
  {key:"os", title:"Système", options:[["","Tous"],["ios","iPhone (iOS)"],["android","Android"]]},
  {key:"reseau", title:"Réseau", options:[["","Tous"],["5g","5G"],["4g","4G uniquement"]]},
  {key:"segment", title:"Puissance actuelle", options:[["","Toutes"],["entree","Entrée de gamme"],["milieu","Milieu de gamme"],["haut","Haut de gamme"]]},
  {key:"forme", title:"Format", options:[["","Tous"],["classique","Classique"],["pliables","Pliables (tous)"],["pliable","Pliable livre"],["clapet","À clapet"],["durci","Durci"]]},
  {key:"offre", title:"Prix vérifiés", options:[["","Tous les prix"],["1","Prix vérifié"],["neuf","Neuf vérifié"],["reconditionne","Reconditionné vérifié"]]},
];
const SORT = {key:"tri" as const, title:"Trier par", options:[["","Gamme"],["recent","Plus récents"],["prix","Prix croissant"],["nom","Nom"]] as Options};

function SearchIcon() { return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.4 15.4 4.1 4.1"/></svg>; }
function FilterIcon() { return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M3 7h18M3 17h18"/><circle cx="8" cy="7" r="2.5" fill="var(--panel)"/><circle cx="16" cy="17" r="2.5" fill="var(--panel)"/></svg>; }

function picked(sp:CatalogParams) { return Object.fromEntries(CATALOG_FILTER_KEYS.map(key=>[key,sp[key] ?? ""])) as Record<CatalogFilterKey,string>; }
export function CatalogueControls({sp, years}:{sp:CatalogParams;years:string[]}) {
  const router=useRouter();
  const dlg=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const [query,setQuery]=useState(sp.q ?? "");
  const [draft,setDraft]=useState(()=>picked(sp));
  const groups=[...GROUPS, {key:"annee" as const,title:"Année de sortie",options:[["","Toutes"], ...years.map(y=>[y,y] as const)] as Options}, SORT];
  const active=CATALOG_FILTER_KEYS.filter(k=>!!sp[k] && !(k==="forme" && sp.forme==="pliables"));
  const labelFor=(key:CatalogFilterKey) => {
    if (key==="min") return `Plus de ${sp.min} €`;
    if (key==="max") return `Max. ${sp.max} €`;
    const group=groups.find(g=>g.key===key);
    return group?.options.find(([v])=>v===sp[key])?.[1] ?? sp[key]!;
  };
  function update(key:CatalogFilterKey,value:string) { setDraft(d=>({...d,[key]:value})); }
  function search(e:FormEvent<HTMLFormElement>) { e.preventDefault(); router.push(catalogHref(sp,{q:query.trim()||undefined})); }
  function open() { setDraft(picked(sp)); dlg.current?.showModal(); }
  function apply(e:FormEvent<HTMLFormElement>) {
    e.preventDefault(); dlg.current?.close(); router.push(catalogHref(sp,{...draft,q:query.trim()||undefined}));
  }
  return <div className="gp-catalogue-controls">
    <div className="gp-catalogue-toolbar">
      <form method="get" action={sp.forme==="pliables"?"/catalogue/pliables":"/catalogue"} role="search" className="gp-catalogue-search" onSubmit={search}>
        {Object.entries(sp).filter(([k,v])=>v&&k!=="q"&&k!=="page").map(([k,v])=><input key={k} type="hidden" name={k} value={v}/>)}
        <button type="submit" className="gp-catalogue-search-icon" aria-label="Rechercher"><SearchIcon/></button>
        <input type="search" name="q" value={query} onChange={e=>setQuery(e.target.value)} aria-label="Rechercher un modèle, une marque ou une gamme" placeholder="Rechercher un modèle" enterKeyHint="search" autoComplete="off"/>
        {query && <button type="button" className="gp-catalogue-clear" aria-label="Effacer la recherche" onClick={()=>{setQuery("");router.push(catalogHref(sp,{q:undefined}));}}>×</button>}
        <button className="gp-catalogue-submit" type="submit">Rechercher</button>
      </form>
      <button ref={trigger} type="button" className="gp-catalogue-filter-btn" aria-haspopup="dialog" aria-controls="catalogue-filters" onClick={open}><FilterIcon/><span>Filtres</span>{active.length>0&&<b aria-label={`${active.length} filtres actifs`}>{active.length}</b>}</button>
    </div>
    {!!active.length&&<div className="gp-catalogue-active" aria-label="Filtres actifs">{active.map(key=><Link key={key} href={catalogHref(sp,{[key]:undefined})} aria-label={`Retirer le filtre ${labelFor(key)}`}><span>{labelFor(key)}</span><span aria-hidden>×</span></Link>)}</div>}
    <dialog ref={dlg} id="catalogue-filters" aria-labelledby="catalogue-filters-title" className="gp-catalogue-sheet" onClose={()=>trigger.current?.focus()}>
      <form method="get" action="/catalogue" className="gp-catalogue-sheet-form" onSubmit={apply}>
        {Object.entries({q:query,marque:sp.marque,gamme:sp.gamme}).filter(([,v])=>v).map(([k,v])=><input key={k} type="hidden" name={k} value={v}/>)}
        <header className="gp-catalogue-sheet-head"><div><h2 id="catalogue-filters-title">Filtres</h2><p>Affiner les modèles du catalogue</p></div><button type="button" aria-label="Fermer les filtres" className="gp-catalogue-close" onClick={()=>dlg.current?.close()}>×</button></header>
        <div className="gp-catalogue-sheet-body">
          {groups.slice(0,5).map(g=><fieldset key={g.key}><legend>{g.title}</legend><div className="gp-catalogue-options">{g.options.map(([value,label])=><label key={value} className={draft[g.key]===value?"selected":""}><input type="radio" name={g.key} value={value} checked={draft[g.key]===value} onChange={()=>update(g.key,value)}/><span>{label}</span></label>)}</div></fieldset>)}
          <fieldset><legend>Budget (€)</legend><div className="gp-catalogue-budget"><label>Plus de<input name="min" type="number" min="0" step="any" inputMode="decimal" value={draft.min} onChange={e=>update("min",e.target.value)} aria-label="Prix minimum en euros, borne exclue" placeholder="0 €"/></label><label>Max<input name="max" type="number" min="0" step="any" inputMode="decimal" value={draft.max} onChange={e=>update("max",e.target.value)} aria-label="Prix maximum en euros" placeholder="Sans limite"/></label></div></fieldset>
          {groups.slice(5).map(g=><fieldset key={g.key}><legend>{g.title}</legend><div className="gp-catalogue-options">{g.options.map(([value,label])=><label key={value} className={draft[g.key]===value?"selected":""}><input type="radio" name={g.key} value={value} checked={draft[g.key]===value} onChange={()=>update(g.key,value)}/><span>{label}</span></label>)}</div></fieldset>)}
        </div>
        <footer className="gp-catalogue-sheet-footer"><button type="button" onClick={()=>setDraft(picked({forme:sp.forme==="pliables"?"pliables":""}))}>Réinitialiser</button><button type="submit" className="btn btn-primary">Appliquer les filtres</button></footer>
      </form>
    </dialog>
  </div>;
}
