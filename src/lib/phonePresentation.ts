// Le positionnement de commercialisation et la puissance actuelle sont deux informations distinctes.
// Les libellés de présentation ne sont jamais utilisés pour modifier les scores ou le classement.
import { positioning } from "./duelContext";
import { SEGMENT_LABELS, segmentOf } from "./chips";

const initialCategory = /^(?:Un |Une |Le |La |Cet |Cette )?(?:(?:ancien|ancienne|grand|grands|petit|compact|très|smartphone|modèle|téléphone|photophone|appareil|clapet|gaming|POCO|des) )*(?:de |d[’'])?(haut de gamme|milieu de gamme supérieur|milieu de gamme|entrée de gamme)\b/i;
export function launchRangeLabel(id: string, summary?: string): string | null {
  // Un positionnement annoncé au début de l'avis relu précise la famille (ex. Redmi Note Pro+, Galaxy A5x).
  const explicit = summary?.match(initialCategory)?.[1];
  if (explicit) return explicit[0].toUpperCase() + explicit.slice(1).toLowerCase();
  return positioning(id).label || null;
}

/** Pour les explications comparatives uniquement, la gamme explicitée par l’avis affine la famille. */
export function launchPosition(id:string, release?:string|null, summary?:string) {
  const label=launchRangeLabel(id,summary);
  const i=["Entrée de gamme","Milieu de gamme","Milieu de gamme supérieur","Haut de gamme"].indexOf(label??"");
  return positioning(id,release,i>=0?i:undefined);
}

const lower = (s: string) => s.toLocaleLowerCase("fr-FR");
const vowel = (s: string) => /^[aeiouyàâéèêîôû]/i.test(s);
export function phoneIntroduction(p: {
  id: string; name: string; brand: string; form: string | null; releaseLabel: string | null;
  specs: Record<string, unknown>; summary?: string;
}): string {
  const launch = launchRangeLabel(p.id, p.summary);
  const current = segmentOf(p.specs);
  const kind = p.form === "pliable" ? "pliable" : p.form === "clapet" ? "à clapet" : null;
  const when = p.releaseLabel ? (/^\d{1,2}(?:er)? \S+ \d{4}$/.test(p.releaseLabel) ? `le ${p.releaseLabel}` : `en ${p.releaseLabel}`) : null;
  const name = `${vowel(p.name) ? "L'" : "Le "}${p.name}`;
  const brand = `${vowel(p.brand) ? "d'" : "de "}${p.brand}`;
  const range = launch === "Entrée de gamme" ? "d’entrée de gamme" : launch ? (launch.startsWith("Milieu") ? `de ${lower(launch)}` : lower(launch)) : "";
  const lead = range
    ? `${name} a été lancé${when ? ` ${when}` : ""} comme un smartphone${kind ? ` ${kind}` : ""} ${range} ${brand}.`
    : `${name} est un smartphone${kind ? ` ${kind}` : ""} ${brand}${when ? `, sorti ${when}` : ""}.`;
  if (!launch || !current) return lead;
  const launchPower = launch === "Haut de gamme" ? "haut" : launch === "Entrée de gamme" ? "entree" : "milieu";
  if (launchPower === current) return lead;
  const level = current === "entree" ? "de l’entrée de gamme" : `du ${lower(SEGMENT_LABELS[current])}`;
  return `${lead} Sa puissance se situe aujourd’hui au niveau ${level}, selon l’indice GuidePhone.`;
}
