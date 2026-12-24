import { admissibleEntries, verifyEntries, type Answers, type CandidateModel, type Entry } from "./engine";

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
