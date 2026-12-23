import { describe, expect, it } from "vitest";
import { DATED_FORBIDDEN, latestDated, type PriceObservation } from "../src/lib/dated-prices";
import { lastKnownPrice, LAST_KNOWN_LABELS } from "../src/lib/last-known-price";

const T = new Date("2026-12-23T12:00:00Z");
const approved = new Set(["src-a"]);
const ago = (days: number) => new Date(T.getTime() - days * 864e5).toISOString();
function obs(days: number, patch: Partial<PriceObservation> = {}): PriceObservation {
  return {
    id: `test-${days}`, modelId: "fictif", storageGb: 128, condition: "neuf",
    seller: "Vendeur A", url: "https://example.test/fiche", country: "FR", currency: "EUR", price: 200,
    shipping: 10, mandatoryFees: 2, stock: "en_stock", offerType: "comptant", conditions: null,
    validUntil: null, observedAt: ago(days), importedAt: T.toISOString(), method: "manuel",
    sourceId: "src-a", proof: "relevé fictif", variantCheck: "ok", ...patch,
  };
}
const get = (observations: PriceObservation[]) => lastKnownPrice(observations, T, approved);

describe("dernier prix relevé : information strictement historique", () => {
  it("montant partiel sans livraison connue : jamais un total ni une offre", () => {
    const o = obs(5, { shipping: null });
    expect(get([o])).toMatchObject({
      amount: 202, kind: "hors_frais", shipping: null, mandatoryFees: 2, observedAt: ago(5),
      modelId: "fictif", configId: "fictif-128", storageGb: 128, condition: "neuf", status: "a_verifier",
    });
    expect(get([o])).not.toHaveProperty("url");
    expect(get([o])).not.toHaveProperty("available");
  });
  it("frais obligatoires inconnus : montant du produit seul", () => {
    expect(get([obs(5, { mandatoryFees: null })])).toMatchObject({ amount: 200, kind: "hors_frais" });
  });
  it("conserve un total réel même quand le délai de 30 jours est dépassé", () => {
    expect(get([obs(90)])).toMatchObject({ amount: 212, kind: "total", observedAt: ago(90), status: "a_verifier" });
  });
  it("prend le dernier constat, pas le moins cher, avec sa capacité et son état exacts", () => {
    const old = obs(90, { price: 100 });
    const newer = obs(45, { price: 300, storageGb: 512, condition: "reconditionne" });
    expect(get([newer, old])).toMatchObject({ amount: 312, storageGb: 512, configId: "fictif-512", condition: "reconditionne" });
    expect(get([old, newer])).toEqual(get([newer, old]));
  });
  it("ne fait pas passer une rupture pour un prix disponible et garde la date du prix réel", () => {
    expect(get([obs(15), obs(5, { stock: "rupture", price: 100 })])).toMatchObject({
      amount: 212, observedAt: ago(15), status: "rupture", statusObservedAt: ago(5),
    });
  });
  it("une rupture sur une autre capacité ou boutique ne contredit pas ce relevé", () => {
    expect(get([obs(15), obs(5, { storageGb: 256, stock: "rupture" }), obs(4, { seller: "Autre vendeur", stock: "rupture" })]))
      .toMatchObject({ amount: 212, status: "a_verifier" });
  });
  it("une rupture au même instant l'emporte en cas de contradiction", () => {
    expect(get([obs(5), obs(5, { id: "rupture", stock: "rupture" })])).toMatchObject({ status: "rupture" });
  });
  it("la même annonce de marketplace peut changer de vendeur", () => {
    expect(get([obs(10, { platform: "Marché" }), obs(3, { platform: "Marché", seller: "B", stock: "rupture" })]))
      .toMatchObject({ status: "rupture" });
  });
  it("une preuve plus récente et incertaine ne remplace jamais le montant vérifié", () => {
    expect(get([obs(15), obs(7, { variantCheck: "incertaine", price: 1 })]))
      .toMatchObject({ amount: 212, status: "non_confirme", statusObservedAt: ago(7) });
  });
  it("conserve un constat ancien exact lorsque le lien a été retiré ultérieurement, sans le remettre dans les offres datées",()=>{
    const retired=obs(5,{variantCheck:"incertaine",archivedReference:{invalidatedAt:ago(2)}});
    expect(get([retired])).toMatchObject({amount:212,observedAt:ago(5),status:"non_confirme",statusObservedAt:ago(2)});
    expect(latestDated([retired],T,approved)).toBeNull();
    expect(get([obs(5,{variantCheck:"incertaine"})])).toBeNull();
  });
  it("les promotions passées restent historiques si valides à leur date de constat", () => {
    expect(get([obs(15, { validUntil: "2026-12-15" })])).toMatchObject({ status: "promotion_terminee" });
    expect(get([obs(5, { validUntil: "2026-12-15" })])).toBeNull();
  });
  it("ignore les preuves non autorisées, conditionnelles, fausses ou mal attribuées", () => {
    for (const patch of [
      { sourceId: "refusee" }, { variantCheck: "incertaine" }, { offerType: "coupon" },
      { conditions: "reprise obligatoire" }, { stock: "rupture" }, { price: 0 },
      { url: "http://example.test/" }, { proof: "" }, { country: "US" }, { currency: "USD" },
      { shipping: -1 }, { mandatoryFees: -1 },
    ] as Partial<PriceObservation>[]) expect(get([obs(5, patch)])).toBeNull();
    expect(get([obs(-1)])).toBeNull();
    expect(get([obs(15), obs(5, { sourceId: "refusee", stock: "rupture" })])).toMatchObject({ status: "a_verifier" });
  });
  it("les libellés historiques n'annoncent aucun prix actuel, garantie de budget ni rabais", () => {
    const strings = [
      LAST_KNOWN_LABELS.lastSeen("23/12/2026"), LAST_KNOWN_LABELS.priceKind("total"),
      LAST_KNOWN_LABELS.priceKind("hors_frais"), LAST_KNOWN_LABELS.historical,
      ...(["a_verifier", "rupture", "promotion_terminee", "non_confirme"] as const).map(LAST_KNOWN_LABELS.status),
    ];
    for (const s of strings) for (const forbidden of DATED_FORBIDDEN) expect(s).not.toMatch(forbidden);
  });
});
