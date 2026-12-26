// Avis court sous chaque choix : un verdict d'une ligne, ce qu'on aime, ce qui peut gêner, et des notes sur 10.
//
// Règles (mêmes exigences que explain.ts) :
//  - chaque point vient d'une donnée publiée (fiche, étiquette énergie UE, échéance de sécurité, avis des tests) ;
//  - les seuils situent le modèle dans le catalogue (quartiles mesurés sur les fiches), jamais un jugement inventé ;
//  - une donnée absente n'est jamais présentée comme un défaut : elle est dite « non évaluée » ;
//  - les notes sur 10 reprennent la qualité du moteur sur son échelle fixe (engine.quality), identique pour tous.

import { dxomarkPhoto, dxomarkVideo, quality, telephotoStatus, videoClass, type Answers, type Choice, type Priority } from "./engine";
import { sizeClass } from "./size";
import { reviewDisplayVerdict } from "./reviews";
import { documentedTelephotoStatus, noTelephotoExplanation } from "./photo-language";
import { securityDeadline } from "./support";
import { PHOTO_BEST_MEASURED, PRIORITY_FLOOR, VIDEO_BEST_MEASURED } from "./weights";

/** value null : non évalué ; estimate : déduit d'une autre donnée (ex. capacité de batterie), affiché « non mesurée » sans note. */
export interface Note { key: Priority; label: string; value: number | null; estimate: boolean }
export interface Review { verdict: string; pros: string[]; cons: string[]; notes: Note[]; photoContext?: string }

const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);
const dec = (v: number) => String(Math.round(v * 10) / 10).replace(".", ",");
const eur = (n: number) => `${Math.round(n).toLocaleString("fr-FR")} €`;
const amount = (c: Choice) => c.total ?? c.shown;
/** « 1er avril 2032 » → « avril 2032 » : le mois suffit dans une phrase courte. */
const month = (label: string) => label.replace(/^\d+(er)?\s+/, "");

export const NOTE_LABELS: Record<Priority, string> = {
  photo: "Photo", video: "Vidéo", autonomie: "Autonomie", fluidite: "Puissance", jeux: "Jeux", ecran: "Écran",
  une_main: "Prise en main", longevite: "Mises à jour", resistance: "Résistance", prix: "Prix",
};

/** Critères notés quand la personne n'en a pas demandé assez : l'essentiel d'un smartphone. */
const GENERAL: Priority[] = ["photo", "autonomie", "fluidite", "longevite"];
const NOTES_MAX = 4;

function q(p: Priority, c: Choice, answers: Answers, today: Date) {
  return quality(p, { model: c.model, config: c.config, total: c.total }, answers, today);
}

export function notesFor(c: Choice, answers: Answers, today: Date): Note[] {
  const keys = [...new Set([...answers.priorities.filter((p) => p !== "prix"), ...GENERAL])].slice(0, NOTES_MAX);
  return keys.map((key) => {
    const r = q(key, c, answers, today);
    const estimate = r.coverage === "estimation";
    // Une estimation n'est pas une note : on ne la chiffre pas.
    return { key, label: key === "photo" && answers.preferZoom ? "Photo (zoom)" : NOTE_LABELS[key], value: r.value === null || estimate ? null : Math.round(r.value * 10), estimate };
  });
}

// ───────── Verdict d'une ligne ─────────

const BEST: Partial<Record<Priority, string>> = {
  autonomie: "Le plus endurant de ta sélection",
  photo: "Le meilleur en photo de ta sélection",
  video: "Le meilleur pour filmer de ta sélection",
  fluidite: "Le plus puissant de ta sélection",
  jeux: "Le meilleur pour jouer de ta sélection",
  ecran: "Le plus bel écran de ta sélection",
  une_main: "Le plus maniable de ta sélection",
  longevite: "Celui qui restera à jour le plus longtemps",
  resistance: "Le plus résistant de ta sélection",
};
/** Écart minimal sur l'échelle fixe pour dire « le meilleur » : en dessous, c'est une égalité. */
const LEAD_GAP = 0.04;

function verdicts(choices: Choice[], answers: Answers, today: Date): { text: string; key: string | null }[] {
  const n = choices.length;
  const used = new Set<string>();
  const keys = [...new Set([...answers.priorities.filter((p) => p !== "prix"), ...GENERAL, "video", "ecran"] as Priority[])];
  const values = new Map(keys.map((k) => [k, choices.map((c) => q(k, c, answers, today))]));
  const allPriced = choices.every((c) => c.total !== null && c.kind !== "date");
  const cheapest = allPriced && n > 1 ? choices.reduce((m, c, i) => (amount(c) < amount(choices[m]) ? i : m), 0) : -1;
  return choices.map((c, i) => {
    if (n === 1) return { text: "Le meilleur choix pour ce que tu demandes", key: null };
    for (const k of keys) {
      // Le N°1 est présenté par ce que tu as demandé, pas par un critère que tu n'as pas coché.
      if (used.has(k) || !BEST[k] || (i === 0 && !answers.priorities.includes(k))) continue;
      const vs = values.get(k)!;
      const mine = vs[i];
      // Jamais « le meilleur » sur une estimation, ni sur une valeur modeste.
      if (mine.value === null || mine.coverage === "estimation" || mine.value < 0.55) continue;
      const rest = vs.filter((_, j) => j !== i);
      if (rest.every((v) => v.value !== null && v.coverage !== "estimation" && mine.value! - v.value >= LEAD_GAP
        && Math.round(mine.value! * 10) > Math.round(v.value * 10))) { used.add(k); return { text: BEST[k]!, key: k }; }
    }
    if (i === cheapest && !used.has("prix")) { used.add("prix"); return { text: "Le moins cher de ta sélection", key: "budget" }; }
    if (i === 0) return { text: "Le plus complet pour ce que tu demandes", key: null };
    const gap = amount(choices[0]) - amount(c);
    return { text: allPriced && gap >= 30 ? `Presque aussi bon que le N°1, pour ${eur(gap)} de moins` : "Une alternative solide au N°1", key: null };
  });
}

// ───────── Ce qu'on aime ─────────

interface Point { key: Priority | "poids" | "charge" | "budget"; text: string }

function pros(c: Choice, answers: Answers, today: Date): Point[] {
  const s = c.model.specs;
  const r = c.model.reviews ?? {};
  const out: Point[] = [];
  const h = num(c.model.measured.autonomy_h);
  const capacity = num(s.battery_mah);
  // Quartile supérieur du catalogue : 68 h environ sur l'étiquette énergie UE.
  if (h !== null && h >= 68) out.push({ key: "autonomie", text: `Grosse autonomie : ${dec(h)} h sur l'étiquette énergie européenne, parmi les meilleures du catalogue.` });
  else if (h !== null && h >= 62) out.push({ key: "autonomie", text: `Bonne autonomie : ${dec(h)} h sur l'étiquette énergie européenne.` });
  else if (reviewDisplayVerdict(r.autonomie) === "tres_bon") out.push({ key: "autonomie", text: "Autonomie saluée par les tests." });
  else if (h === null && !r.autonomie && capacity !== null && capacity >= 6000)
    out.push({ key: "autonomie", text: `Batterie de grande capacité (${capacity.toLocaleString("fr-FR")} mAh). C’est un atout pour les longues journées, selon ton usage et la consommation de l’écran.` });

  const zoom = num(s.optical_zoom);
  const photoGood = !answers.preferZoom && reviewDisplayVerdict(r.photo) === "tres_bon";
  const dp = dxomarkPhoto(c.model);
  const zoomTail = zoom !== null && zoom >= 3 && telephotoStatus(s) === "oui" ? `, avec un téléobjectif ${dec(zoom)}× pour photographier de loin` : "";
  const dpTwin = dp?.twin ? " (mesure du modèle jumeau, même caméra)" : "";
  if (!answers.preferZoom && dp && dp.score >= 165) out.push({ key: "photo", text: `Parmi les meilleurs appareils photo mesurés : ${dp.score} points chez DXOMARK${dpTwin}${zoomTail}.` });
  else if (!answers.preferZoom && dp && dp.score >= 140) out.push({ key: "photo", text: `Bon résultat photo : ${dp.score} points chez DXOMARK${dpTwin}${zoomTail}.` });
  else if (!answers.preferZoom && dp && dp.score >= 130) out.push({ key: "photo", text: `Bonnes photos selon les mesures : ${dp.score} points chez DXOMARK${dpTwin}${zoomTail}.` });
  else if (zoom !== null && zoom >= 3 && telephotoStatus(s) === "oui") out.push({ key: "photo", text: photoGood ? `Photo appréciée dans les tests, avec un téléobjectif ${dec(zoom)}× (objectif dédié pour photographier de loin).` : `Téléobjectif ${dec(zoom)}× : un objectif dédié pour photographier de loin.` });
  else if (photoGood) out.push({ key: "photo", text: "Les tests apprécient la qualité des photos." });

  // Vidéo : la mesure DXOMARK d'abord (seule comparable d'un modèle à l'autre), puis l'équipement et les avis.
  const dxo = dxomarkVideo(c.model);
  const vtext = typeof s.video === "string" ? s.video : "";
  const pro = [/\bLog\b/.test(vtext) ? "Log" : null, /ProRes/.test(vtext) ? (/ProRes RAW/.test(vtext) ? "ProRes RAW" : "ProRes") : null].filter(Boolean);
  const proTail = pro.length ? `, avec ${pro.join(" et ")} pour le montage` : "";
  const twinOf = dxo?.twin ? " (mesure du modèle jumeau, même caméra)" : "";
  if (dxo && dxo.score >= VIDEO_BEST_MEASURED) out.push({ key: "video", text: `La meilleure vidéo mesurée par DXOMARK : ${dxo.score} points${twinOf}${proTail}.` });
  else if (dxo && dxo.score >= 165) out.push({ key: "video", text: `Une référence en vidéo : ${dxo.score} points chez DXOMARK${twinOf}, parmi les meilleures mesures${proTail}.` });
  else if (dxo && dxo.score >= 150) out.push({ key: "video", text: `Bon résultat vidéo : ${dxo.score} points chez DXOMARK${twinOf}${proTail}.` });
  else if (!dxo && videoClass(s) === "4k60" && s.ois === true) out.push({ key: "video", text: reviewDisplayVerdict(r.video) === "tres_bon" ? "Vidéo appréciée dans les tests : 4K à 60 i/s, stabilisée." : "Filme en 4K à 60 i/s avec stabilisation optique." });

  const score = num(s.chip_score);
  const chip = typeof s.chip === "string" ? s.chip : null;
  const gaming = num(s.chip_gaming);
  if (gaming !== null && gaming >= 85 && answers.priorities.includes("jeux"))
    out.push({ key: "jeux", text: "Très bonnes performances graphiques pour les jeux exigeants." });
  if (score !== null && score >= 85) out.push({ key: "fluidite", text: `Puce très rapide${chip ? ` (${chip})` : ""} pour les applications exigeantes.` });
  else if (score !== null && score >= 70) out.push({ key: "fluidite", text: `Puce rapide${chip ? ` (${chip})` : ""} : fluide au quotidien, sans attente.` });

  const nits = num(s.peak_nits), hz = num(s.refresh_hz);
  if (nits !== null && nits >= 3000 && hz !== null && hz >= 120) out.push({ key: "ecran", text: `Écran jusqu’à ${hz} Hz et pic de ${nits.toLocaleString("fr-FR")} nits annoncés. Le pic ne garantit pas la lisibilité en plein soleil.` });

  const d = securityDeadline(c.model.support, today);
  if ((d.state === "en_cours" || d.state === "dernier_jour") && d.monthsLeft !== null && d.monthsLeft >= 48 && d.dateLabel)
    out.push({ key: "longevite", text: `Mises à jour de sécurité jusqu'en ${month(d.dateLabel)} : tu peux le garder ${Math.floor(d.monthsLeft / 12)} ans l'esprit tranquille.` });

  const w = num(s.charge_w);
  if (w !== null && w >= 80) out.push({ key: "charge", text: `Recharge très rapide (${w} W).` });

  // Petits budgets : ce qui compte vraiment à ce prix, dit sans promettre une autonomie qu'aucune mesure ne confirme.
  const mah = num(s.battery_mah);
  if (h === null && mah !== null && mah >= 6000) out.push({ key: "autonomie", text: `Grosse batterie de ${mah.toLocaleString("fr-FR")} mAh annoncée.` });
  if (hz !== null && hz >= 120 && !(nits !== null && nits >= 3000)) out.push({ key: "ecran", text: `Écran jusqu’à ${hz} Hz annoncé ; la fréquence réelle dépend du mode et de l’usage.` });

  const ip = typeof s.ip === "string" ? s.ip : null;
  if (ip && /IP6[89]/.test(ip)) out.push({ key: "resistance", text: `Étanche (${ip}) : protégé de la poussière et d'une immersion.` });

  const width = num(s.width_mm), g = num(s.weight_g);
  if (width !== null && g !== null && width <= 72 && g <= 185) out.push({ key: "une_main", text: `Compact et léger (${dec(g)} g) : il se manie facilement d'une main.` });

  if (c.total !== null && c.kind !== "date") {
    const left = answers.budget - c.total;
    if (left >= Math.max(50, answers.budget * 0.15)) out.push({ key: "budget", text: `Il te laisse ${eur(left)} sur ton budget, de quoi prendre une coque et un chargeur.` });
  }
  return out;
}

// ───────── Ce qui peut gêner ─────────

function cons(c: Choice, choices: Choice[], answers: Answers, today: Date): Point[] {
  const s = c.model.specs;
  const r = c.model.reviews ?? {};
  const out: Point[] = [];
  const asked = (p: Priority) => answers.priorities.includes(p);

  const d = securityDeadline(c.model.support, today);
  if (d.state === "periode_terminee" || d.state === "support_termine")
    out.push({ key: "longevite", text: "Il ne reçoit plus de mises à jour de sécurité : à éviter pour la banque ou les paiements." });
  else if ((d.state === "en_cours" || d.state === "dernier_jour") && d.monthsLeft !== null && d.monthsLeft < 30 && d.dateLabel)
    out.push({ key: "longevite", text: `Mises à jour de sécurité jusqu'en ${month(d.dateLabel)} seulement : un bon choix pour deux ans, moins pour le garder longtemps.` });
  else if (d.state === "inconnue" && !d.announcedYears)
    out.push({ key: "longevite", text: "Pas de date de fin des mises à jour connue : impossible de savoir combien de temps il restera protégé." });

  // Un critère demandé, connu et faible : dit en premier, avec ce que ça change concrètement.
  for (const p of answers.priorities) {
    const v = q(p, c, answers, today);
    if (v.value === null || v.value >= PRIORITY_FLOOR || v.coverage === "estimation" || v.coverage === "partielle") continue;
    if (p === "photo") out.unshift({ key: "photo", text: "Note photo faible pour tes besoins." });
    if (p === "autonomie") out.unshift({ key: "autonomie", text: "Autonomie en retrait sur ce que tu demandes : tu pourrais avoir besoin de recharger plus souvent selon ton usage." });
    if (p === "fluidite" || p === "jeux") out.unshift({ key: p, text: "Puce modeste pour ce que tu demandes : les jeux lourds tourneront en qualité réduite." });
  }

  const h = num(c.model.measured.autonomy_h);
  if (!asked("autonomie") && h !== null && h <= 50) out.push({ key: "autonomie", text: `Autonomie juste selon l’étiquette énergie européenne (${dec(h)} h sur son protocole) ; la durée réelle dépend de ton usage.` });
  else if (reviewDisplayVerdict(r.autonomie) === "faible") out.push({ key: "autonomie", text: "Autonomie jugée décevante par les tests." });

  const dxo = dxomarkVideo(c.model);
  if (dxo && dxo.score < 120 && (asked("video") || amount(c) >= 500)) out.push({ key: "video", text: `Vidéo en retrait dans les mesures DXOMARK (${dxo.score} points, le meilleur en a ${VIDEO_BEST_MEASURED}) : correcte pour des souvenirs, pas pour filmer souvent.` });

  const zoom = num(s.optical_zoom);
  if (!answers.preferZoom && zoom !== null && zoom < 2 && documentedTelephotoStatus(s) === "non" && (amount(c) >= 500 || reviewDisplayVerdict(r.photo) === "tres_bon")) out.push({ key: "photo", text: "Pas de téléobjectif dédié : le zoom numérique agrandit l’image, avec une perte de qualité possible." });
  if (s.ois === false) out.push({ key: "photo", text: "Pas de stabilisation optique : vidéos plus tremblantes et photos de nuit moins nettes." });
  if (reviewDisplayVerdict(r.photo) === "faible") out.push({ key: "photo", text: "Photo jugée décevante par les tests." });
  const dp = dxomarkPhoto(c.model);
  if (!answers.preferZoom && dp && dp.score < 120 && (asked("photo") || amount(c) >= 500)) out.push({ key: "photo", text: `Photo en retrait dans les mesures DXOMARK (${dp.score} points, le meilleur en a ${PHOTO_BEST_MEASURED}) : bien de jour, plus juste de nuit.` });

  const g = num(s.weight_g), width = num(s.width_mm);
  const largeRequested = answers.size === "grand" && !asked("une_main");
  if (g !== null && g >= 215) out.push({ key: largeRequested ? "poids" : "une_main", text: largeRequested
    ? `Ses ${dec(g)} g peuvent se faire sentir sur la durée.`
    : asked("une_main") ? `Avec ses ${dec(g)} g, il peut fatiguer la main à la longue.` : `Lourd (${dec(g)} g) : ça se sent en poche et à une main sur la durée.` });
  else if (!largeRequested && width !== null && width >= 77.5) out.push({ key: "une_main", text: `Large (${dec(width)} mm) : difficile de tout atteindre d'une main.` });

  const w = num(s.charge_w);
  if (w !== null && w <= 25) out.push({ key: "charge", text: `Recharge lente (${w} W) : compte du temps pour faire le plein.` });

  const ip = typeof s.ip === "string" ? s.ip : null;
  if (s.ip_aucun === true || (ip && /IP[0-6][0-4]\b/.test(ip) && !/IP6[789]/.test(ip)))
    out.push({ key: "resistance", text: `${ip ? `Peu protégé de l'eau (${ip})` : "Aucune étanchéité annoncée"} : attention à la pluie et aux éclaboussures.` });

  const ram = c.config.ram_gb ?? num(s.ram_gb);
  if ((asked("jeux") || answers.usage === "intensif") && ram !== null && ram < 8) out.push({ key: "fluidite", text: `${ram} Go de mémoire vive seulement : les applis se rechargeront plus souvent.` });

  // Réserves plus légères, utilisées seulement si rien de plus important n'a été relevé.
  if (out.length < 2) {
    const soft: Point[] = [];
    if (!largeRequested && g !== null && g >= 205 && g < 215) soft.push({ key: "une_main", text: `Un peu lourd (${dec(g)} g) pour une utilisation à une main.` });
    const score = num(s.chip_score);
    if (score !== null && score < 50 && amount(c) >= 350) soft.push({ key: "fluidite", text: "Puce modeste pour les applications exigeantes." });
    if (h === null && !r.autonomie && (num(s.battery_mah) ?? 0) < 6000 && (asked("autonomie") || out.length === 0)) soft.push({ key: "autonomie", text: "Autonomie non évaluée dans le classement : consulte les essais disponibles avant de choisir." });
    const repair = typeof s.eu_repairability === "string" ? s.eu_repairability : null;
    if (repair && /^[DE]$/.test(repair)) soft.push({ key: "resistance", text: `Difficile à réparer (indice de réparabilité ${repair} sur l'étiquette européenne).` });
    const inch = num(s.screen_in);
    if (!largeRequested && inch !== null && inch >= 6.7 && (width === null || width < 77.5) && (g === null || g < 205)) soft.push({ key: "une_main", text: `Grand format (${dec(inch)}″) : il dépasse vite d'une petite poche.` });
    if (ip && /IP6[5-6]/.test(ip) && !/IP6[789]/.test(ip)) soft.push({ key: "resistance", text: `Protégé des projections d'eau (${ip}), pas d'une immersion.` });
    if (s.wireless === false && amount(c) >= 600) soft.push({ key: "charge", text: "Pas de recharge sans fil, rare à ce prix." });
    out.push(...soft.filter((x) => !out.some((o) => o.key === x.key)));
  }

  // Rien à redire dans les données : on dit au moins ce qu'il coûte de plus que les autres, plutôt qu'une carte sans réserve.
  if (!out.length && choices.length > 1 && choices.every(o => o.total !== null && o.kind !== "date")) {
    const priced = choices.filter((o) => o !== c);
    const cheaper = priced.filter((o) => amount(o) < amount(c) - 20);
    if (cheaper.length === priced.length) out.push({ key: "budget", text: `Le plus cher de ta sélection : ${eur(amount(c) - Math.max(...cheaper.map(amount)))} de plus que l'option suivante.` });
  }
  return out;
}

/** Priorités demandées d'abord, puis le reste, sans doublon de critère. */
function rank(list: Point[], answers: Answers, max: number, lead: string | null = null): string[] {
  const seen = new Set<string>();
  // Le point qui justifie le verdict passe en tête : le titre et la liste disent la même chose.
  const at = (p: Point) => { if (p.key === lead) return -1; const k = answers.priorities.indexOf(p.key as Priority); return k < 0 ? answers.priorities.length : k; };
  const ordered = list.map((p, i) => ({ p, i })).sort((a, b) => at(a.p) - at(b.p) || a.i - b.i).map((x) => x.p);
  return ordered.filter((p) => (seen.has(p.key) ? false : (seen.add(p.key), true))).slice(0, max).map((p) => p.text);
}

export function reviewChoices(choices: Choice[], answers: Answers, today: Date): Review[] {
  const v = verdicts(choices, answers, today);
  return choices.map((c, i) => {
    // Même arrondi que le graphique. À 5/10, pas de jugement tranché.
    const notes = notesFor(c, answers, today);
    const scores = new Map(notes.map(n => [n.key, n.value]));
    function compatible({ key }: Point, positive: boolean) {
      if (key === "poids" || key === "budget" || key === "charge") return true;
      if (!scores.has(key)) {
        const r = q(key, c, answers, today);
        scores.set(key, r.value === null || r.coverage === "estimation" ? null : Math.round(r.value * 10));
      }
      const score = scores.get(key);
      return score == null || (positive ? score >= 6 : score <= 4);
    }
    const p = pros(c, answers, today).filter(x => compatible(x, true));
    // Un pliable est large et lourd par nature : ce n'est pas une réserve à lui opposer.
    const k = cons(c, choices, answers, today).filter((x) => compatible(x, false) && !((x.key === "une_main" || x.key === "poids") && sizeClass(c.model) === "pliable"));
    // Un même critère n'apparaît pas des deux côtés : la réserve prime.
    const blocked = new Set(k.map((x) => x.key));
    return {
      verdict: v[i].text,
      pros: rank(p.filter((x) => !blocked.has(x.key)), answers, 3, v[i].key),
      cons: answers.preferZoom && telephotoStatus(c.model.specs) !== "oui"
        ? [telephotoStatus(c.model.specs) === "non"
            ? noTelephotoExplanation(c.model.specs) ?? "Téléobjectif non confirmé : vérifie la présence d’un objectif dédié pour photographier de loin."
            : "Téléobjectif non confirmé : vérifie la présence d’un objectif dédié pour photographier de loin.",
          ...rank(k.filter(x => x.key !== "photo"), answers, 1)]
        : rank(k, answers, 2),
      notes,
      photoContext: notes.some(n => n.key === "photo" && n.value !== null && n.value <= 5)
        && reviewDisplayVerdict(c.model.reviews?.photo) === "tres_bon"
        ? photoExplanation(c, answers) : undefined,
    };
  });
}

function photoExplanation(c: Choice, answers: Answers): string {
  const zoom = num(c.model.specs.optical_zoom);
  const dx = dxomarkPhoto(c.model);
  if (!answers.preferZoom && dx) return "Les avis sont favorables, mais la note photo suit la mesure DXOMARK.";
  if (zoom !== null && zoom < 2 && documentedTelephotoStatus(c.model.specs) === "non")
    return "Les tests apprécient les photos, mais sans téléobjectif dédié, zoomer de loin peut faire perdre en qualité. Cela explique la note.";
  return answers.preferZoom
    ? "Les tests apprécient les photos dans l’ensemble. Ici, la note privilégie le zoom."
    : "Les avis sont favorables. La note tient aussi compte de l’équipement photo.";
}
