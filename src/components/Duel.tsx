"use client";
import { CameraTests } from "./CameraTests";
import { launchRangeLabel } from "@/lib/phonePresentation";
import { useState, type CSSProperties } from "react";
import { summary, type DuelPhone } from "@/lib/duelSummary";
import type { Visual } from "@/lib/visual";
import { PhoneVisual } from "./PhoneVisual";
import { Upgrade } from "./Upgrade";
import { elide } from "@/lib/elide";
import { buyerPoints, duelBuyerScope, priorityContext, rangeContext, secondaryComparison, videoEditorialPreference, type EditorialReview } from "@/lib/buyerBrief";
import { autonomyReading } from "@/lib/autonomyReading";
import { photoLanguage } from "@/lib/photo-language";
import type { SizePref } from "@/lib/size";

type Phone = DuelPhone & { visual: Visual; href: string; formFactor?:string|null; editorial?:EditorialReview };
const profiles = {general:"Vue d’ensemble",photo:"Photo",zoom:"Zoom de loin",colors:"Couleurs entre objectifs",lenses:"Ultra grand-angle",filmMain:"Vidéo au quotidien",filmZoom:"Filmer de loin",filmWide:"Filmer un groupe",video:"Vidéo",une_main:"Prise en main",longevite:"Garder longtemps",autonomie:"Autonomie",jeux:"Jeux",battery_video:"Autonomie en vidéo",battery_web:"Autonomie sur Internet",prix:"Prix",fluidite:"Fluidité",ecran:"Écran",resistance:"Résistance"};

/** Niveau d’écart annoncé, de 1 (léger) à 3 (majeur), affiché sur une jauge à trois crans. */
const GAPS = ["Léger","Net","Majeur"];
const LEVELS: Record<string,number> = {"Avantage majeur":3,"Net avantage":2,"Avantage":1,"Légère avance":1};

export function Duel({ phones, current, priority, priorities, size, colors = [] }: { phones: Phone[]; current:string; priority:string; priorities?:readonly string[]; size?:SizePref|null; colors?: string[] }) {
  const [focus, choose] = useState(priority);
  const [pair, select] = useState("01");
  const [owned, own] = useState(current);
  const [first, second] = pair.split("").map(n=>phones[Number(n)]);
  if (!first || !second || first.id===second.id) return null;
  const [a,b] = owned===second.id ? [second,first] : [first,second];
  const change = owned===a.id;
  const camera = focus==="photo" || focus==="video" || focus==="colors" ? focus : null;
  const result = summary(a,b,focus,change);
  const {overview,questionnaire,order,format}=duelBuyerScope(focus,priorities,size);
  const contextLine=overview?rangeContext(a,b):"";
  const secondary=overview?(secondaryComparison(a,b,order[1],format) || secondaryComparison(a,b,undefined,format)):"";
  const dxA=a.evidence?.rendu?.scores.video,dxB=b.evidence?.rendu?.scores.video;
  const labA=a.evidence?.scores?.[1],labB=b.evidence?.scores?.[1];
  const decisiveVideo=(dxA!==undefined&&dxB!==undefined&&Math.abs(dxA-dxB)>4)||
    (labA!==undefined&&labB!==undefined&&Math.abs(labA-labB)>4);
  const expertPreference=decisiveVideo?null:videoEditorialPreference(a,b,focus);
  const advice=expertPreference??(focus==="jeux"&&result.advice==="Sur ce point, les données disponibles ne donnent pas d’avantage clair à l’un des deux téléphones."?"Les données disponibles ne permettent pas de chiffrer l’écart de performances en jeu. Les avis ci-dessous situent chacun dans son usage.":result.advice);
  const hasBatteryRow=result.rows.some(r=>r.key==="autonomie");
  const notes=[a,b].map(p=>({p,points:buyerPoints(p,order,format,{fallbackProfile:overview}).filter(point=>!(hasBatteryRow && focus==="autonomie" && point.label==="Autonomie"))})).filter(item=>item.points.length>0);
  const sources = [a,b].map(phone=>Array.from(new Map(Object.values(phone.reviews).flatMap(r=>r.sources).map(s=>[s.url,s.source]))));
  const prominent=(r:typeof result.rows[number])=>r.lead?3:r.title==="Portée du zoom" && r.win?2:Number(!!r.win && r.title!=="Prise en main");
  const displayed=result.filtered ? result.rows : [...result.rows].sort((x,y)=>prominent(y)-prominent(x));
  const visibleRows=overview ? displayed.slice(0,4) : result.filtered ? result.rows : [];
  // Explication unique dans la vue photo/zoom, sans modifier les avis attribués aux testeurs.
  const relevantPhotoFocus = ["general", "photo", "zoom", "video", "filmZoom", "filmMain"].includes(focus);
  const cameraHint = relevantPhotoFocus && !visibleRows.some(row=>row.key==="zoom")
    ? photoLanguage([advice, ...notes.flatMap(item=>item.points.map(point=>point.text)), ...visibleRows.map(row=>row.body)].join(" ")) : null;
  const color=(p:Phone)=>colors[phones.findIndex(x=>x.id===p.id)] ?? "var(--text)";
  const renderRow=(row:typeof result.rows[number])=>{
    // Les avis attribués (« Nom — texte ») sont séparés de l'explication pour être lus comme des voix distinctes.
    const voiceOf=(line:string)=>[a,b].find(p=>line.startsWith(p.name+" — "));
    const lines=row.body.split("\n");
    const text=lines.filter(l=>!voiceOf(l)).join("\n");
    const voices=lines.flatMap(l=>{const p=voiceOf(l); return p?[{p,text:l.slice(p.name.length+3)}]:[];}).sort((x,y)=>Number(x.p===b)-Number(y.p===b));
    if(row.lead) return <div key={row.title} className="pj-lead"><h3>{row.title}</h3><p className="whitespace-pre-line">{row.body}</p></div>;
    const winner=row.win===a.name ? a : row.win===b.name ? b : null;
    const close = !winner && row.label === "Très proches";
    const level=close ? 0 : LEVELS[row.label] ?? 1;
    const batteryNotes=row.key==="autonomie"?[a,b].flatMap(p=>{const note=buyerPoints(p,["autonomie"]).find(n=>n.label==="Autonomie");return note&&p.editorial?[{p,reading:autonomyReading(note.text),sources:p.editorial.sources}]:[]}):[];
    return <article key={row.title} className="pj-criterion" data-win={winner ? "" : undefined} style={winner ? {"--win":color(winner)} as CSSProperties : undefined}>
      <div className="pj-criterion-heading">
        <h3>{row.title}</h3>
        {winner ? <span className="pj-winner"><span className="pj-dot" aria-hidden style={{background:"var(--win)"}}/>{winner.name}</span>
          : row.label && <span className="pj-level">{row.label}</span>}
      </div>
      {winner && row.label==="Avantage probable" && <span className="pj-level">{row.label}</span>}
      {row.basis==="eprel" && <p className="text-xs text-muted mb-1">Comparaison selon l’étiquette énergie européenne</p>}
      {(close || (winner && row.label!=="Avantage probable")) && row.basis!=="eprel" && <div className="pj-gap" data-gap={close ? "proche" : "avantage"} role="img" aria-label={close ? "Résultats très proches, aucun avantage net" : "Écart "+GAPS[level-1].toLowerCase()+" en faveur du "+winner!.name}>
        <span className="pj-gap-title" aria-hidden>Écart</span>
        {GAPS.map((g,i)=><span key={g} className={i<level?"on":""} aria-hidden><i/>{g}</span>)}
      </div>}
      {batteryNotes.length>0 && <div className="mt-3 space-y-3 text-sm">
        <p className="font-semibold">Au quotidien, selon les essais disponibles</p>
        {batteryNotes.map(({p,reading,sources})=><div key={p.id} className="leading-relaxed">
          <p className="font-semibold">{p.name}</p>
          {reading.practical.length ? <p>{reading.practical.join(" ")}</p> : <p className="text-muted">Pas de durée quotidienne chiffrée et isolée dans cet avis.</p>}
          {reading.observations.length>0 && <p>{reading.observations.join(" ")}</p>}
          {(p.condition==="reconditionne"||p.condition==="occasion") && <p className="text-xs text-muted mt-1">Pour un appareil reconditionné ou d’occasion, vérifie la capacité restante de sa batterie.</p>}
          {reading.supplemental.length>0 && <details className="mt-1 text-muted"><summary className="cursor-pointer min-h-8">Autres mesures, recharge et limites</summary><p>{reading.supplemental.join(" ")}</p></details>}
          <details className="text-xs text-muted"><summary className="cursor-pointer min-h-8">Sources de l’avis</summary><div className="flex flex-wrap gap-x-3">{sources.map(source=><a key={source.url} href={source.url} className="min-h-11 inline-flex items-center underline">{source.name}</a>)}<a href={p.href+"#avis-autonomie"} className="min-h-11 inline-flex items-center underline">Avis complet</a></div></details>
        </div>)}
        <p className="text-xs text-muted">Les protocoles, variantes et conditions peuvent différer. Ces observations ne constituent pas un duel direct.</p>
      </div>}
      {text && (row.basis==="eprel" && batteryNotes.length ? <details className="mt-2 text-sm text-muted"><summary className="cursor-pointer min-h-8 font-medium">Mesure européenne et capacité des batteries</summary><p className="whitespace-pre-line">{text}</p></details> : <p className="whitespace-pre-line">{text}</p>)}
      {voices.length>0 && <ul className="pj-voices">{voices.map((v,i)=><li key={v.p.id+i}><span className="pj-dot" aria-hidden style={{background:color(v.p)}}/><span><b>{v.p.name}</b> · {v.text}</span></li>)}</ul>}
    </article>;
  };
  return <section className="pj-duel mx-auto my-6 max-w-3xl bg-panel rounded-3xl border border-line p-4 sm:p-6">
    {phones.length===3 && <select aria-label="Duo à examiner" value={pair} onChange={e=>{select(e.target.value); own(""); choose(priority)}}>
      {["01","02","12"].map(p=><option key={p} value={p}>{p.split("").map(n=>phones[Number(n)].name).join(" ou ")}</option>)}
    </select>}
    <div className="grid grid-cols-2 gap-6 text-center relative my-3">
      {[a,b].map((p,i)=><div key={p.id} className="min-w-0">
        <small className="text-muted">{change ? i ? "Modèle envisagé" : "Ton téléphone" : "Modèle "+(i+1)}</small>
        <a href={p.href} className="block font-bold">
          <PhoneVisual visual={p.visual} alt={p.name} stage showcase eager className="mx-auto w-2/3 max-w-32 aspect-[100/136] my-2"/>
          {p.name}
        </a>
        <span className="block text-sm text-muted">{[launchRangeLabel(p.id,p.editorial?.summary),p.release?.slice(0,4)].filter(Boolean).join(" · ")}</span>
        {!change && <button className="text-sm underline min-h-11" onClick={()=>own(p.id)} aria-label={elide("Je possède le "+p.name)}>C’est le mien</button>}
      </div>)}
      {change && <button className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-panel rounded-full border border-line min-h-11 min-w-11 px-2" onClick={()=>own(b.id)} aria-label="Inverser les téléphones">⇄ <span className="hidden sm:inline">Inverser</span></button>}
    </div>
    <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
      <h2 className="text-xl font-bold">Ce qui change pour toi</h2>
      <select aria-label="Ta priorité" value={focus} onChange={e=>choose(e.target.value)}>
        {Object.entries(profiles).filter(([v])=>v.startsWith("film") ? !!(a.evidence?.scores && b.evidence?.scores) : v==="lenses" ? !!((a.evidence?.benchmarks && b.evidence?.benchmarks) || result.rows.some(r=>r.title==="Photos de groupe") || a.evidence?.observations.length || b.evidence?.observations.length || (a.evidence?.scores && b.evidence?.scores && Math.abs(a.evidence.scores[2]-b.evidence.scores[2])>=3)) : v==="zoom" ? !!(a.specs.optical_zoom && b.specs.optical_zoom) : !v.startsWith("battery_") || (a.evidence?.endurance && b.evidence?.endurance) || (a.evidence?.playback && b.evidence?.playback)).map(([v,label])=><option key={v} value={v}>{label}</option>)}
      </select>
    </div>
    {!overview && <button className="underline text-sm min-h-11" onClick={()=>choose("general")}>Retour à la vue d’ensemble</button>}
    <div aria-live="polite">
      {result.headToHead.some(note=>note.topic!=="autonomie") && (
        <section className="my-4 grid gap-3 rounded-2xl border border-line bg-panel p-4">
          <h3 className="font-bold">Les deux modèles face à face</h3>
          {result.headToHead.filter(note=>note.topic!=="autonomie").map(note => (
            <div key={note.topic} className="text-sm leading-relaxed">
              <strong>{{ photo: "Photo", zoom: "Zoom", portrait: "Portrait", autonomie: "Autonomie", video: "Vidéo" }[note.topic]} · </strong>
              {note.detail}
              <div className="flex flex-wrap gap-x-4">
                {note.links.map((link, index) => (
                  <a key={link} href={link} className="text-muted underline underline-offset-2 py-1">
                    {new URL(link).hostname.replace(/^www\./, "")}{note.links.length > 1 ? ` (${index + 1})` : ""}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
      <div className="pj-advice rounded-xl p-4" data-buyer-advice="true">
        <h3 className="font-bold"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m7.5 12 3 3 6-6"/></svg>L’avis GuidePhone</h3>
        {questionnaire && <p className="mt-2 text-sm font-medium">{priorityContext(order,format)}</p>}
        {contextLine && <p className="mt-2">{elide(contextLine)}</p>}
        {!contextLine || !advice.startsWith("Le ") || !advice.includes("gamme au-dessus") ? <p className="mt-2">{advice}</p> : <p className="mt-2">{advice.replace(/^[^.]+joue dans une gamme au-dessus\.\s*/,"")}</p>}
        {secondary && <p className="mt-2">{elide(secondary)}</p>}
        {notes.length>0 && <div className="grid gap-3 mt-4 sm:grid-cols-2" aria-label="Les avis GuidePhone selon ton usage">
          {notes.map(({p,points})=><div key={p.id} className="min-w-0 border border-line rounded-xl p-3 bg-panel">
            <h4 className="font-bold"><span aria-hidden className="inline-block w-2 h-2 rounded-full mr-2" style={{background:color(p)}}/>{p.name}</h4>
            {points.map(point=><p className="text-sm mt-2 leading-relaxed" key={point.label}><b>{point.label} :</b> {point.text}</p>)}
            {p.editorial && <details className="mt-2 text-xs"><summary className="cursor-pointer min-h-8">Sources de l’avis</summary><ul className="flex flex-wrap gap-x-3">{p.editorial.sources.map(s=><li key={s.url}><a href={s.url} className="underline min-h-11 inline-flex items-center">{s.name}</a></li>)}</ul><a href={p.href} className="underline min-h-11 inline-flex items-center">Lire l’avis complet</a></details>}
          </div>)}
        </div>}
      </div>
      {cameraHint && <p className="text-sm text-muted leading-relaxed mt-3" data-photo-language="true">{cameraHint}</p>}
      {visibleRows.map(renderRow)}
      {result.headToHead.some(note=>note.topic==="autonomie") && <details className="mt-3 text-sm text-muted"><summary className="cursor-pointer min-h-11 font-medium">Mesures d’autonomie comparables</summary>{result.headToHead.filter(note=>note.topic==="autonomie").map((note,i)=><div key={i} className="mt-2 leading-relaxed"><p>{note.detail}</p><div className="flex flex-wrap gap-x-3">{note.links.map((link,index)=><a key={link} href={link} className="underline min-h-11 inline-flex items-center">{new URL(link).hostname.replace(/^www\./, "")} {note.links.length>1 ? `(${index+1})` : ""}</a>)}</div></div>)}</details>}
    </div>
    {camera && <details key={camera} className="mt-4">
      <summary className="cursor-pointer font-semibold">Voir les tests {camera==="photo"?"photo":camera==="video"?"vidéo":"sur les couleurs"} en détail</summary>
      <div className="grid gap-5 mt-4 md:grid-cols-2">{[a,b].map(p=><CameraTests key={p.id} phone={p} aspect={camera}/>)}</div>
      {camera!=="colors" && <p className="text-sm text-muted mt-3">Compare les indices d’un même objectif entre téléphones. Chaque objectif a son propre barème.</p>}
    </details>}
    {overview && result.rows.length>4 && <details className="mt-4"><summary className="cursor-pointer font-semibold">Voir les autres différences ({result.rows.length-4})</summary>{displayed.slice(4).map(renderRow)}</details>}
    <details className="mt-4 text-sm text-muted"><summary className="cursor-pointer">Sources et limites</summary>
      <p>Les gammes indiquent le positionnement à la sortie, d’après les avis et les familles de produits. Ce n’est pas le niveau de puissance actuel. Un bon avis dans une gamme ne suffit pas à battre un autre téléphone. Les écarts indiqués reposent sur des mesures comparables ou des fonctions précises. Les illustrations sont indicatives lorsqu’une photo manque. Les avis groupés résument au moins deux médias. Les observations individuelles sont attribuées à leur testeur. Les mesures européennes et les tests en continu sont présentés séparément.</p>
      {[a,b].map(p=><div key={p.id} className="mt-3">
        {p.evidence?.benchmarks && <a className="underline block" href={p.evidence.benchmarks.url}>{p.name} · PhoneArena · Geekbench 6 multicœur {p.evidence.benchmarks.multi} · photo principale {p.evidence.benchmarks.mainPhoto} · relevé du 17/12/2026</a>}
        {p.evidence?.mainPhoto && !p.evidence.benchmarks && <a className="underline block" href="https://www.phonearena.com/phones/benchmarks/camera">{p.name} · PhoneArena · photo à 1× {p.evidence.mainPhoto} · relevé du 17/12/2026</a>}
        {p.evidence?.scores && <a className="underline block" href="https://www.phonearena.com/phones/benchmarks/camera">{p.name} · PhoneArena · photo {p.evidence.scores[0]}, vidéo {p.evidence.scores[1]} · ultra grand-angle {p.evidence.scores[2]} · zoom {p.evidence.scores[3]} · vidéo (principal, ultra grand-angle, zoom) {p.evidence.scores.slice(4).join(", ")} · relevé du 16/12/2026</a>}
        {[...new Map([...(p.evidence?.colors??[]),...(p.evidence?.notes??[]),...(p.evidence?.observations??[]),...(p.evidence?.individual??[])].map(n=>[n.url+n.aspect,n])).values()].map(note=><a className="underline block" key={note.url+note.aspect} href={note.url}>{p.name} · {note.aspect==="color"?"couleurs":note.aspect} · {note.source} · {["2026-12-16","2026-12-21"].includes(note.date)?"consulté le ":""}{note.date}</a>)}
        {p.evidence?.playback && <a className="underline block" href={p.evidence.playback.url}>{p.name} · Notebookcheck · navigation et film téléchargé · {p.evidence.playback.date}</a>}
        {p.evidence?.endurance && <a className="underline block" href={p.evidence.endurance.url}>{p.name} · {p.evidence.endurance.protocol} · {p.evidence.endurance.date}</a>}
      </div>)}
      {[a,b].some(p=>p.id==="xiaomi-17-ultra") && <a className="underline block" href="https://www.mi.com/fr/product/xiaomi-17-ultra/specs/">Xiaomi France · capteur principal de type 1 pouce</a>}
      <p>Un téléobjectif rapproche le sujet grâce à un objectif dédié. Entre deux niveaux de zoom optique, le téléphone peut agrandir l’image numériquement. Plus on zoome numériquement, plus on risque de perdre en qualité. Le soir, la lumière compte aussi.</p>
      <p>GuidePhone retient un écart d’au moins 5 points pour la photo ou la vidéo et 3 points pour le zoom ou l’ultra grand-angle. Les couleurs entre objectifs sont décrites uniquement quand un essai les compare. Un avis isolé ne désigne pas de gagnant. Pour les tests de batterie, il faut dépasser 20 minutes et 5 % de la durée la plus longue.</p>
      {[a,b].map((p,i)=><p key={p.id} className="mt-2"><a className="underline" href={p.href}>Fiche et sources du {p.name}</a>{sources[i].map(([url,name])=><a className="underline ml-3" key={url} href={url}>{name}</a>)}</p>)}
    </details>
    {change && <button className="underline text-sm min-h-11" onClick={()=>own("")}>Comparer sans téléphone actuel</button>}
    {overview && <details className="mt-2"><summary className="cursor-pointer">Voir les écarts chiffrés</summary>
      <Upgrade phones={[a,b].map(p=>({id:p.id,name:p.name,data:{...Object.fromEntries(["weight_g","refresh_hz","screen_in","width_mm","charge_w"].map(k=>[k,typeof p.specs[k]==="number"?p.specs[k]:null])),storage:p.storage}}))} change={change}/>
    </details>}
  </section>;
}
