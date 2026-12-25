import { admissibleEntries, verifyEntries, rangeEvidence, rangeMode, rank, type Answers, type CandidateModel, type Entry } from "./engine";
import { PREMIUM_AUTO_FROM } from "./weights";
import { usedLinks } from "./shop-links";

export interface ResultOfferGroup {
  model: CandidateModel;
  /** Le prix visible privilégie un total confirmé, même s'il est supérieur à un prix hors frais. */
  featured: Entry;
  offers: Entry[];
}

/**
 * Inventaire des offres des résultats, distinct du podium : chaque offre comptée par offerFunnel
 * doit rester accessible, même si plusieurs coloris, capacités ou vendeurs appartiennent au même modèle.
 * Aucun nouveau critère d'admissibilité, aucun changement de score, aucun prix daté transformé en offre.
 */
export function resultOfferGroups(answers: Answers, models: CandidateModel[], today: Date, podiumIds: string[] = []) {
  const confirmed = admissibleEntries(answers, models, today);
  const toVerify = answers.verifiedOnly ? [] : verifyEntries(answers, models, today);
  const groups = new Map<string, ResultOfferGroup>();
  const certainty = (e: Entry) => e.kind === "frais" ? 1 : 0;
  const byPrice = (a: Entry, b: Entry) => certainty(a) - certainty(b) || a.total - b.total
    || b.config.storage_gb - a.config.storage_gb || a.offer.id.localeCompare(b.offer.id);
  for (const e of [...confirmed, ...toVerify]) {
    const group = groups.get(e.model.id);
    if (group) group.offers.push(e);
    else groups.set(e.model.id, { model: e.model, featured: e, offers: [e] });
  }
  for (const group of groups.values()) {
    group.offers.sort(byPrice);
    group.featured = group.offers[0];
  }
  const positions = new Map(podiumIds.map((id, i) => [id, i]));
  const rows = [...groups.values()].sort((a, b) => certainty(a.featured) - certainty(b.featured)
    || (positions.get(a.model.id) ?? Number.MAX_SAFE_INTEGER) - (positions.get(b.model.id) ?? Number.MAX_SAFE_INTEGER)
    || byPrice(a.featured, b.featured) || a.model.id.localeCompare(b.model.id));
  return { rows, confirmedCount: confirmed.length, verifyCount: toVerify.length, offerCount: confirmed.length + toVerify.length };
}

/** Préserver chaque offre, mais présenter les haut de gamme prouvés en tête lorsqu'ils sont demandés. */
function summarizeRows(rows: ResultOfferGroup[]) {
  const all = rows.flatMap(row => row.offers);
  const verifyCount = all.filter(e => e.kind === "frais").length;
  return { rows, confirmedCount: all.length - verifyCount, verifyCount, offerCount: all.length };
}

export function relevantOfferGroups(groups: ReturnType<typeof resultOfferGroups>, answers: Answers, today: Date, podiumIds: string[], premiumSelected: boolean) {
  const mode = rangeMode(answers);
  const premium = mode === "haut-auto" || mode === "haut-exige";
  if (!premium) return { primary: groups, other: summarizeRows([]), premium: false };
  const top = groups.rows.filter(row => rangeEvidence(row.model, today).level === "haut");
  if (!top.length && mode === "haut-auto" && !premiumSelected) {
    return { primary: groups, other: summarizeRows([]), premium: false };
  }
  const ids = new Set(top.map(row => row.model.id));
  const order = new Map(rank(answers, top.flatMap(row => row.offers), today).map((r, i) => [r.e.model.id, i]));
  const podium = new Map(podiumIds.map((id, i) => [id, i]));
  const sorted = [...top].sort((a, b) =>
    (podium.get(a.model.id) ?? Number.MAX_SAFE_INTEGER) - (podium.get(b.model.id) ?? Number.MAX_SAFE_INTEGER) ||
    (order.get(a.model.id) ?? Number.MAX_SAFE_INTEGER) - (order.get(b.model.id) ?? Number.MAX_SAFE_INTEGER));
  return { primary: summarizeRows(sorted), other: summarizeRows(groups.rows.filter(row => !ids.has(row.model.id))), premium: true };
}

export type OccasionSearchChoice = { id: string; name: string; brand_name: string; storageGb?: number | null; exactVerifiedTotal?: number | null };

/** Un lien de recherche, pas une annonce : chercher le même modèle, éventuellement sous son prix récent confirmé. */
export function occasionSearches(picks: OccasionSearchChoice[], budget: number) {
  const seen = new Set<string>();
  return picks.filter(p => !seen.has(p.id) && seen.add(p.id)).slice(0, 3).map(p => {
    const total = p.exactVerifiedTotal;
    const max = typeof total === "number" && Number.isFinite(total) && total > 1
      ? Math.min(Math.floor(budget), Math.ceil(total) - 1) : Math.floor(budget);
    return { ...p, max, cheaperTarget: typeof total === "number" && Number.isFinite(total) && max < total,
      url: usedLinks(p.brand_name, p.name, p.storageGb, max).find(l => l.id === "leboncoin")!.url };
  });
}

export function occasionAdviceText(answers: Answers, premiumSelected: boolean) {
  if (premiumSelected) return "Ta sélection comprend déjà du haut de gamme. Recherche les mêmes modèles d’occasion pour réduire la dépense, sans changer tes priorités.";
  if (answers.budget >= PREMIUM_AUTO_FROM) return "Retrouve les modèles conseillés d’occasion pour chercher un meilleur prix, sans changer tes priorités.";
  return "Un ancien haut de gamme peut satisfaire tes priorités sans dépasser ton budget. Tu peux aussi rechercher les modèles proposés d’occasion.";
}
