// Ce texte complète les avis éditoriaux approuvés, sans toucher au moteur de classement.
// Les données du catalogue et les constats des essais restent séparés : jamais de note déduite d'un texte.
import { positioning } from "./duelContext";
import { launchRangeLabel } from "./phonePresentation";
import { sizeClass, SIZE_LABELS, type SizePref } from "./size";

export type EditorialReview = {
  summary: string;
  sections: { label:string; text:string }[];
  advice: string;
  sources: { name:string; url:string }[];
};
export type BuyerPhone = {
  id:string; name:string; release?:string|null; specs:Record<string,unknown>;
  formFactor?:string|null; months?:number|null; condition?:string|null;
  editorial?:EditorialReview;
};
export type BuyerPoint = {label:string; text:string};
const n=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)&&v>0?v:null;
const dec=(v:number)=>v.toLocaleString("fr-FR",{maximumFractionDigits:2});
const names:Record<string,string>={photo:"la photo",video:"la vidéo",autonomie:"l’autonomie",jeux:"le jeu",ecran:"l’écran",fluidite:"la fluidité",une_main:"la prise en main",longevite:"la durée de suivi",resistance:"la résistance",prix:"le prix"};
const sections:Record<string,string>={photo:"Photo",zoom:"Photo",colors:"Photo",lenses:"Photo",video:"Capture vidéo",filmMain:"Capture vidéo",filmZoom:"Capture vidéo",filmWide:"Capture vidéo",autonomie:"Autonomie",battery_web:"Autonomie",battery_video:"Autonomie"};
const join=(xs:string[])=>xs.length<2?xs[0]??"":xs.slice(0,-1).join(", ")+" et "+xs.at(-1);
const tier=(label:string|null)=>label?label==="Entrée de gamme"?"un modèle d’entrée de gamme":`un ${label.toLowerCase()}`:null;
const year=(x:ReturnType<typeof positioning>)=>x.year?(" de "+x.year):"";
const article=(name:string)=>/^[aeiouyàâéèêîôû]/i.test(name)?`l’${name}`:`le ${name}`;
export function rangeContext(a:BuyerPhone,b:BuyerPhone) {
  const x=positioning(a.id,a.release),y=positioning(b.id,b.release);
  const ax=tier(launchRangeLabel(a.id,a.editorial?.summary)),by=tier(launchRangeLabel(b.id,b.editorial?.summary));
  if(!ax||!by)return "";
  if(ax!==by) return `À leur lancement, ${article(a.name)} était ${ax}${year(x)}, et ${article(b.name)} ${by}${year(y)}. Ils ne jouent pas dans la même catégorie : compare leurs usages, pas seulement leurs notes.`;
  if(x.year&&y.year&&Math.abs(x.year-y.year)>=2) return `Ils appartenaient à la même gamme à leur sortie, mais pas à la même génération : ${a.name} (${x.year}) et ${b.name} (${y.year}). Les essais les situent face aux concurrents de leur année.`;
  if(ax===by&&x.year&&y.year) return x.year===y.year
    ? `Ils appartenaient à la même gamme à leur sortie en ${x.year}. Le bon choix dépend avant tout de ce que tu privilégies.`
    : `Ils appartenaient à la même gamme à leur sortie : ${a.name} (${x.year}) et ${b.name} (${y.year}). Chacun peut avoir des atouts différents selon ton usage.`;
  return "";
}

export function priorityContext(priorities:readonly string[],size?:SizePref|null){
  const wanted=[...new Set(priorities)].filter(p=>names[p]).map(p=>names[p]);
  const first=wanted.length?`Tu privilégies ${wanted.join(", puis ")}.`:"";
  const format=size?` Tu préfères ${size==="grand"?"un grand écran":size==="pliable"?"un téléphone pliable":"un format "+SIZE_LABELS[size]}.`:"";
  return (first+format).trim();
}

function point(p:BuyerPhone,key:string):BuyerPoint|null{
  const label=sections[key];
  if(label){
    const text=p.editorial?.sections.find(s=>s.label===label)?.text;
    if(text){
      const batteryCaution=label==="Autonomie"&&(p.condition==="reconditionne"||p.condition==="occasion")&&!/occasion|reconditionn|usure|état de (?:la )?batterie/i.test(text)
        ?" Ces constats portent sur les essais à neuf : vérifie l’état de la batterie de l’exemplaire vendu.":"";
      return {label:label==="Capture vidéo"?"Vidéo":label,text:text+batteryCaution};
    }
  }
  if(key==="jeux"||key==="fluidite"){
    const score=n(p.specs[key==="jeux"?"chip_gaming":"chip_score"]);
    const chip=typeof p.specs.chip==="string"?p.specs.chip:null;
    const game=/\b(?:jeu(?:x)?|jouer|gaming|joueurs?)\b/i;
    const gameNote=key==="jeux"?p.editorial?.summary.match(/[^.!?]+[.!?]?/g)?.find(s=>game.test(s))?.trim():undefined;
    if(gameNote){
      const split=gameNote.split(/, mais /i);
      // Une remarque de jeu suffit si le début de la phrase porte sur un autre usage.
      const clause=split.length===2&&!game.test(split[0])&&game.test(split[1])?split[1]:gameNote;
      return {label:"Jeux",text:clause[0].toUpperCase()+clause.slice(1)};
    }
    if(score!==null&&score<=100) return {label:key==="jeux"?"Jeux":"Fluidité",text:`Indice ${key==="jeux"?"graphique":"de puissance"} GuidePhone : ${dec(score)}/100${chip?` (${chip})`:""}. Il situe la puce, sans garantir les performances de chaque jeu ou application.`};
    if(chip)return {label:key==="jeux"?"Jeux":"Fluidité",text:`Puce annoncée : ${chip}. Les données disponibles ne suffisent pas à chiffrer ses performances dans ton usage.`};
  }
  if(key==="ecran"){
    const d=n(p.specs.screen_in);
    if(d)return {label:"Écran",text:`Diagonale annoncée de ${dec(d)} pouces${p.formFactor==="pliable"?" une fois déplié":""}. La taille ne suffit pas à juger la qualité d’affichage.`};
  }
  if(key==="une_main"){
    const w=n(p.specs.weight_g),width=n(p.specs.width_mm);
    const facts=[w?`${dec(w)} g`:null,width?`${dec(width)} mm de large`:null].filter((x):x is string=>!!x);
    if(facts.length)return {label:"Prise en main",text:`${join(facts)}. Le poids et la largeur comptent pour utiliser le téléphone d’une main.`};
  }
  if(key==="longevite"&&typeof p.months==="number"&&p.months>=0)return {label:"Suivi logiciel",text:p.months===0?"Le suivi de sécurité calculé est arrivé à son terme.":`Environ ${p.months} mois de suivi de sécurité restant d’après les données publiées.`};
  return null;
}

/** Les priorités ignorées faute de données ne deviennent jamais un défaut ou une égalité. */
export function buyerPoints(p:BuyerPhone,priorities:readonly string[],size?:SizePref|null, options:{fallbackProfile?:boolean}={}):BuyerPoint[]{
  const out:BuyerPoint[]=[];
  for(const key of [...new Set(priorities)]){
    const item=point(p,key);
    if(item&&!out.some(x=>x.label===item.label))out.push(item);
    if(out.length>=2)break;
  }
  if(options.fallbackProfile!==false&&!out.length&&p.editorial?.summary)out.push({label:"Profil",text:p.editorial.summary});
  if(size&&sizeClass({form_factor:p.formFactor??null,specs:p.specs})!==null){
    const c=sizeClass({form_factor:p.formFactor??null,specs:p.specs});
    const d=n(p.specs.screen_in);
    out.push({label:"Format souhaité",text:`${c===size?"Il correspond":"Il ne correspond pas"} à ta préférence ${size==="grand"?"de grand écran":"de format "+SIZE_LABELS[size]}${d?` (${dec(d)} pouces)`:""}.`});
  }
  return out;
}

/** Les conseils par usage ne reprennent jamais le contexte global ni un autre critère du questionnaire. */
export function duelBuyerScope(focus:string, priorities?:readonly string[], size?:SizePref|null) {
  const overview=focus==="general";
  return {
    overview,
    questionnaire:overview&&!!priorities?.length,
    order:overview&&priorities?.length?priorities:[focus],
    format:overview?size:null,
  };
}

/** Le score ou le classement n'est pas touché. Cette phrase n'utilise que des écarts vérifiables. */
export function secondaryComparison(a:BuyerPhone,b:BuyerPhone,priority:string|undefined,size?:SizePref|null):string{
  if(size&&(!priority||priority==="ecran"||priority==="une_main")){
    const aa=sizeClass({form_factor:a.formFactor??null,specs:a.specs}),bb=sizeClass({form_factor:b.formFactor??null,specs:b.specs});
    if(aa&&bb&&(aa===size)!==(bb===size))return `Côté format, le ${aa===size?a.name:b.name} correspond à ta préférence ${size==="grand"?"de grand écran":"de format "+SIZE_LABELS[size]}, contrairement à l’autre.`;
  }
  if(priority==="jeux"||priority==="fluidite"){
    const key=priority==="jeux"?"chip_gaming":"chip_score",aa=n(a.specs[key]),bb=n(b.specs[key]);
    if(aa!==null&&bb!==null&&aa<=100&&bb<=100&&Math.abs(aa-bb)>4)return `Pour ${priority==="jeux"?"les jeux 3D":"la puissance"}, le ${aa>bb?a.name:b.name} dispose de plus de marge selon l’indice GuidePhone (${dec(Math.max(aa,bb))}/100 contre ${dec(Math.min(aa,bb))}/100). Ce n’est pas une mesure de fluidité sur chaque jeu.`;
  }
  if(priority==="autonomie"){
    const aa=n(a.specs.autonomy_h),bb=n(b.specs.autonomy_h);
    if(aa!==null&&bb!==null&&Math.abs(aa-bb)>1)return `Pour l’autonomie, l’étiquette énergie européenne indique ${dec(aa)} h au ${a.name} et ${dec(bb)} h au ${b.name}. Le test est comparable, mais tes usages et l’état de la batterie peuvent modifier la durée réelle.`;
  }
  return "";
}

/* Préférence éditoriale étroite et sourcée, pas de règle Apple > Android ni de score attribué au Pro Max par assimilation au Pro. */
export function videoEditorialPreference(a:BuyerPhone,b:BuyerPhone,focus:string):string|null{
  if(focus!=="video")return null;
  const apple=a.id==="apple-iphone-18-pro-max"?a:b.id==="apple-iphone-18-pro-max"?b:null;
  const peer=apple===a?b:a;
  if(!apple||!apple.editorial?.sources.some(s=>s.name==="Frandroid"&&s.url.includes("3263175"))||!peer.editorial?.sources.length)return null;
  const other=positioning(peer.id,peer.release);
  if(other.year!==2026||other.tier!==3||!other.top||!["samsung-galaxy-s26-ultra","xiaomi-17-ultra","xiaomi-18-pro-max","vivo-x300-ultra"].includes(peer.id))return null;
  return `Si filmer est ta priorité, notre préférence éditoriale va à l’iPhone 18 Pro Max : Frandroid le distingue pour la stabilité, les transitions fluides et la maîtrise de la lumière. Le ${peer.name} reste un très bon vidéophone. C’est une préférence d’après les essais individuels, pas un score issu d’un duel direct.`;
}
