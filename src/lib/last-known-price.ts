/**
 * Repère historique pour l'affichage du catalogue et de la fiche uniquement.
 * Contrairement à DatedPrice, ce type ne porte ni lien d'achat ni promesse de budget.
 * Il ne doit être transmis ni au moteur, ni aux alertes, ni aux compteurs d'offres actuelles.
 */
import { observedTotal, type PriceObservation } from "./dated-prices";

export type LastKnownStatus = "a_verifier" | "rupture" | "promotion_terminee" | "non_confirme";
export interface LastKnownPrice {
  id: string;
  modelId: string;
  configId: string;
  storageGb: number;
  condition: PriceObservation["condition"];
  amount: number;
  kind: "total" | "hors_frais";
  price: number;
  shipping: number | null;
  mandatoryFees: number | null;
  observedAt: string;
  seller: string;
  sourceId: string;
  status: LastKnownStatus;
  /** Date réelle du constat justifiant le statut, pas une date de réactualisation. */
  statusObservedAt: string;
}

const validDate = (s: string) => Number.isFinite(Date.parse(s));
const validFee = (fee: number | null) => fee === null || (Number.isFinite(fee) && fee >= 0);
const validDay = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && validDate(s) && new Date(s).toISOString().slice(0, 10) === s;
const normalized = (s: string) => s.trim().toLowerCase();
function preciseHttps(value: string): boolean {
  try { const u = new URL(value); return u.protocol === "https:" && !u.username && !u.password && !/\s/.test(value); }
  catch { return false; }
}

// Même variante et même fiche marchande : une rupture sur une autre capacité ou un autre grade ne contredit pas celle-ci.
// Pour une place de marché, le vendeur principal peut changer sur une même URL : la preuve la plus récente compte.
function offerKey(o: PriceObservation): string {
  return JSON.stringify([o.modelId, o.storageGb, o.condition, normalized(o.platform ?? ""),
    o.platform ? "" : normalized(o.seller), normalized(o.grade ?? ""), o.url]);
}

function eligibleEvidence(o: PriceObservation, today: Date, approved: ReadonlySet<string>): boolean {
  const t = Date.parse(o.observedAt);
  return approved.has(o.sourceId) && Number.isFinite(t) && t <= today.getTime()
    && typeof o.modelId === "string" && !!o.modelId.trim() && Number.isInteger(o.storageGb) && o.storageGb > 0
    && ["neuf", "reconditionne", "occasion"].includes(o.condition)
    && o.currency === "EUR" && o.country === "FR" && typeof o.seller === "string" && !!o.seller.trim()
    && typeof o.proof === "string" && !!o.proof.trim() && preciseHttps(o.url);
}
function validArchive(o:PriceObservation):boolean{
  return o.variantCheck==="incertaine" && !!o.archivedReference && validDate(o.archivedReference.invalidatedAt)
    && Date.parse(o.archivedReference.invalidatedAt)>=Date.parse(o.observedAt);
}
function validReference(o: PriceObservation): boolean {
  return (o.variantCheck === "ok" || validArchive(o)) && o.offerType === "comptant" && !o.conditions
    && (o.stock === "en_stock" || o.stock === "inconnu")
    && Number.isFinite(o.price) && o.price > 0 && o.price < 10000
    && validFee(o.shipping) && validFee(o.mandatoryFees)
    && (!o.validUntil || (validDay(o.validUntil) && o.validUntil >= new Date(o.observedAt).toISOString().slice(0, 10)));
}

/**
 * Le dernier montant réel et exact, quel que soit son âge, si aucun prix actuel/daté ne peut être affiché.
 * L'appelant peut passer les observations d'une variante/état, ou d'un modèle entier : la variante exacte
 * est toujours renvoyée et doit être affichée. Ne jamais extrapoler ce montant à une autre capacité/condition.
 * Pas de minimum de l'historique : une nouvelle observation de prix remplace une ancienne, même si le prix augmente.
 * Une preuve négative n'efface pas un ancien montant vérifié, mais invalide son statut d'offre ; aucune URL d'achat
 * n'est renvoyée. Un prix erroné, promotion déjà expirée au constat ou variante incertaine n'est jamais un repère.
 */
export function lastKnownPrice(observations: readonly PriceObservation[], today: Date, approved: ReadonlySet<string>): LastKnownPrice | null {
  const evidence = observations.filter(o => eligibleEvidence(o, today, approved));
  let reference: PriceObservation | undefined;
  for (const o of evidence) {
    if (!validReference(o)) continue;
    if (!reference || Date.parse(o.observedAt) > Date.parse(reference.observedAt)
      || (Date.parse(o.observedAt) === Date.parse(reference.observedAt)
        && ((observedTotal(o) !== null && observedTotal(reference) === null)
          || ((observedTotal(o) === null) === (observedTotal(reference) === null) && o.id < reference.id)))) reference = o;
  }
  if (!reference) return null;
  const key = offerKey(reference);
  // En cas d'égalité de date, retenir la preuve négative par prudence. Le prix conserve sa propre date.
  const newerNegatives = evidence.filter(o => o.id !== reference.id && offerKey(o) === key
    && Date.parse(o.observedAt) >= Date.parse(reference.observedAt) && !validReference(o));
  const contradictory = newerNegatives.sort((a, b) => Date.parse(b.observedAt) - Date.parse(a.observedAt)
    || Number(b.stock === "rupture") - Number(a.stock === "rupture") || a.id.localeCompare(b.id))[0];
  const status: LastKnownStatus = contradictory
    ? (contradictory.stock === "rupture" && contradictory.variantCheck === "ok" ? "rupture" : "non_confirme")
    : validArchive(reference) ? "non_confirme"
    : reference.validUntil && reference.validUntil < today.toISOString().slice(0, 10) ? "promotion_terminee" : "a_verifier";
  const total = observedTotal(reference);
  return {
    id: reference.id, modelId: reference.modelId, configId: `${reference.modelId}-${reference.storageGb}`,
    storageGb: reference.storageGb, condition: reference.condition, seller: reference.seller,
    price: reference.price, shipping: reference.shipping, mandatoryFees: reference.mandatoryFees,
    amount: total ?? Math.round((reference.price + (reference.mandatoryFees ?? 0)) * 100) / 100,
    kind: total === null ? "hors_frais" : "total", observedAt: reference.observedAt,
    sourceId: reference.sourceId, status, statusObservedAt: contradictory?.observedAt ?? (validArchive(reference)?reference.archivedReference!.invalidatedAt:reference.observedAt),
  };
}

/** À utiliser près du montant et de la variante ; aucun libellé de prix actuel ou de budget garanti. */
export const LAST_KNOWN_LABELS = {
  lastSeen: (dateFr: string) => `Dernier prix relevé le ${dateFr}`,
  priceKind: (kind: LastKnownPrice["kind"]) => kind === "total" ? "Total constaté à cette date" : "Total non confirmé à cette date (frais inconnus)",
  status: (status: LastKnownStatus) => ({
    a_verifier: "Prix et disponibilité à vérifier",
    rupture: "Offre signalée en rupture depuis le relevé",
    promotion_terminee: "Promotion terminée",
    non_confirme: "Offre non confirmée depuis le relevé",
  })[status],
  historical: "Montant historique, pas une offre actuelle",
} as const;
