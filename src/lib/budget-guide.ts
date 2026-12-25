// Guides « Meilleurs smartphones à X € » : calculés à partir des mêmes offres et du même moteur que les
// recommandations. Un gagnant n'est désigné que si la donnée qui le départage est connue.
import {
  admissibleEntries, offerTotal, rank, rawMetric, shownPrice, verifyEntries, whyOneLiner,
  type Answers, type CandidateModel, type Entry, type Priority,
} from "./engine";

export const GUIDE_BUDGETS = [150, 200, 250, 300, 350, 400, 500, 600, 700, 800, 1000, 2500] as const;

export const GUIDE_CATEGORIES: { priority: Priority; title: string; blurb: string }[] = [
  { priority: "prix", title: "Le moins cher", blurb: "Le prix le plus bas parmi les offres relevées dans cette tranche de prix." },
  { priority: "photo", title: "Pour la photo", blurb: "Équipement photo et avis des tests publiés, quand ils existent." },
  { priority: "autonomie", title: "Pour l'autonomie", blurb: "Indice à partir de l’étiquette énergie européenne ou de la batterie, pas une durée réelle garantie." },
  { priority: "jeux", title: "Pour jouer", blurb: "Performances de la puce, fluidité de l’écran et mémoire vive." },
  { priority: "une_main", title: "Le plus maniable", blurb: "Le plus étroit et le plus léger, pour l'utiliser à une main." },
  { priority: "longevite", title: "Le suivi le plus long", blurb: "Les correctifs de sécurité annoncés le plus longtemps." },
];

// Routes volontairement limitées aux tranches utiles à l'achat. Pas de génération arbitraire de combinaisons SEO.
export const GUIDE_RANGES = [
  {
    slug: "400-800", floor: 400, budget: 800, label: "de 400 à 800 €",
    title: "Meilleurs smartphones entre 400 et 800 €",
    description: "Compare les smartphones de 400 à 800 € : photo, vidéo, jeux et autonomie. Sélections par usage, prix récents en France et conseils pour choisir neuf ou reconditionné.",
    intro: "Entre 400 et 800 €, compare un milieu de gamme neuf avec les anciens modèles premium disponibles en reconditionné. La photo, l’autonomie et la durée de suivi peuvent faire la différence, même à prix proche.",
    tips: [
      "Photo : privilégie le rendu des tests publiés. Un téléobjectif (objectif dédié pour zoomer) est utile si tu prends souvent des photos de loin.",
      "Reconditionné : vérifie l’état de la batterie, la garantie et la durée restante des correctifs de sécurité. Un ancien haut de gamme n’est pas automatiquement un meilleur achat.",
      "Garde une marge pour la livraison si les frais ne sont pas publiés. Rien n’oblige à dépenser les 800 €.",
    ],
  },
  {
    slug: "500-1000", floor: 500, budget: 1000, label: "de 500 à 1 000 €",
    title: "Meilleurs smartphones entre 500 et 1 000 €",
    description: "Compare les téléphones de 500 à 1 000 € : modèles haut de gamme accessibles, photo, capture vidéo, gaming et suivi logiciel. Prix récents et sélection indépendante.",
    intro: "Entre 500 et 1 000 €, une partie du haut de gamme devient accessible. Choisis selon ton usage : filmer en mouvement, jouer longtemps ou garder ton appareil plusieurs années ne demande pas les mêmes qualités.",
    tips: [
      "Vidéo : consulte les essais de stabilisation, de mise au point et de rendu en basse lumière. La seule définition 4K ou 8K ne suffit pas à départager les modèles.",
      "Jeux : une puce puissante et un écran fluide comptent, mais aussi la chauffe et l’endurance pendant les longues sessions.",
      "À prix égal, regarde la capacité de stockage de l’offre exacte, la garantie, la fin de support annoncée et les frais de livraison. Un modèle moins cher peut déjà remplir tes besoins.",
    ],
  },
] as const;

export type GuideRange = (typeof GUIDE_RANGES)[number];

/** Slugs exacts pour éviter d'indexer des alias comme 0400 ou 4e2. */
export function resolveGuide(slug: string): { budget: number; range?: GuideRange } | null {
  const range = GUIDE_RANGES.find((r) => r.slug === slug);
  if (range) return { budget: range.budget, range };
  const budget = GUIDE_BUDGETS.find((b) => String(b) === slug);
  return budget === undefined ? null : { budget };
}

export interface GuideItem {
  entry: Entry;
  /** Coût total connu (frais inclus) ou null si des frais restent à vérifier. */
  total: number | null;
  shown: number;
  why: string;
}

export interface BudgetGuide {
  budget: number;
  /** Budget précédent (guide plafond) ou limite minimale incluse (guide tranche). */
  floor: number;
  /** Vrai quand il existe au moins une offre dans la tranche de sélection. */
  inBand: boolean;
  /** Notre choix : le meilleur équilibre puissance, photo et autonomie dans la tranche de prix du guide. */
  pick: GuideItem | null;
  winners: { priority: Priority; title: string; blurb: string; item: GuideItem | null }[];
  offers: GuideItem[];
  models: number;
  confirmed: number;
  toVerify: number;
}

/** Seules les recommandations nominatives sont affichées et indexées. */
export function visibleGuideWinners(g: BudgetGuide) {
  return g.winners.flatMap(w => w.item ? [{ ...w, item: w.item }] : []);
}

export function isGuideBudget(n: number): boolean {
  return (GUIDE_BUDGETS as readonly number[]).includes(n);
}

export function budgetGuide(budget: number, models: CandidateModel[], today: Date, range?: GuideRange): BudgetGuide {
  const base: Answers = { budget, conditions: ["neuf", "reconditionne"], priorities: ["prix"], os: "any" };
  const allEntries = [...admissibleEntries(base, models, today), ...verifyEntries(base, models, today)];
  // Tranche explicite (bornes inclusives) : offre réelle, fraîche, prix connu dans la tranche.
  // Si les frais manquent, le prix minimal connu appartient à la tranche mais le total reste à vérifier.
  // Aucun élargissement automatique de ces guides en cas d'absence d'offres.
  const entries = range ? allEntries.filter((e) => shownPrice(e.offer) >= range.floor) : allEntries;
  const item = (e: Entry, answers: Answers): GuideItem => ({
    entry: e,
    total: offerTotal(e.offer),
    shown: shownPrice(e.offer),
    why: whyOneLiner(e, answers, 0, today)
      .replace("qui respectent tes critères", range ? "dans cette tranche de prix" : "sous ce budget")
      .replace("pour tes critères", range ? "dans cette tranche de prix" : "sous ce budget"),
  });

  // Tranche du guide : au-dessus du budget précédent, pour qu'un guide à 1 000 € ne mette pas en avant un modèle à 130 €.
  // Une tranche vide ne reçoit aucun gagnant ; les offres moins chères restent dans la liste complète.
  const floor = range?.floor ?? [...GUIDE_BUDGETS].reverse().find((b) => b < budget) ?? 0;
  const inBand = range ? entries : entries.filter((e) => shownPrice(e.offer) > floor);
  const band = inBand;
  // Les nouveaux guides par tranche ne désignent de choix que parmi des totaux complets.
  // Les offres avec frais manquants restent consultables, mais ne sont pas promues comme choix dans la tranche.
  const confirmedBand = range ? band.filter((e) => offerTotal(e.offer) !== null) : band;

  const pickAnswers: Answers = { ...base, priorities: ["fluidite", "photo", "autonomie"] };
  const top = rank(pickAnswers, confirmedBand, today)[0];
  const pick = top ? item(top.e, pickAnswers) : null;

  const categories = range ? [...GUIDE_CATEGORIES, {
    priority: "video" as const, title: "Pour filmer", blurb: "Définition, cadence, stabilisation et avis des tests vidéo disponibles.",
  }] : GUIDE_CATEGORIES;
  const winners = categories.map((c) => {
    const answers: Answers = { ...base, priorities: [c.priority] };
    if (range && c.priority === "prix") {
      // Moins cher signifie le total vérifié minimal, pas un score technique ni un prix hors frais.
      const cheapest = [...confirmedBand].sort((a, b) => a.total - b.total)[0];
      return { ...c, item: cheapest ? item(cheapest, answers) : null };
    }
    const ranked = rank(answers, confirmedBand, today);
    const known = ranked.filter((x) => c.priority === "prix" || rawMetric(c.priority, x.e, answers, today) !== null);
    // Un « meilleur » n'a de sens que s'il départage au moins deux modèles dont la donnée est connue.
    const contenders = new Set(known.map((x) => x.e.model.id)).size;
    const best = c.priority === "prix" || contenders >= 2 ? known[0] : undefined;
    return { ...c, item: best ? item(best.e, answers) : null };
  });

  // Toutes les offres sous le budget, une par modèle/capacité/état/vendeur (la moins chère), par prix croissant.
  const byKey = new Map<string, Entry>();
  for (const e of entries) {
    const k = `${e.model.id}|${e.config.id}|${e.offer.condition}|${e.offer.platform ?? ""}|${e.offer.seller}`;
    const prev = byKey.get(k);
    if (!prev || (range && offerTotal(prev.offer) === null && offerTotal(e.offer) !== null) ||
      (!range || (offerTotal(prev.offer) === null) === (offerTotal(e.offer) === null)) && shownPrice(e.offer) < shownPrice(prev.offer)) byKey.set(k, e);
  }
  const offers = [...byKey.values()].sort((a, b) => shownPrice(a.offer) - shownPrice(b.offer)).map((e) => item(e, base));
  return {
    budget,
    floor,
    inBand: inBand.length > 0,
    pick,
    winners,
    offers,
    models: new Set(offers.map((o) => o.entry.model.id)).size,
    confirmed: offers.filter((o) => o.total !== null).length,
    toVerify: offers.filter((o) => o.total === null).length,
  };
}
