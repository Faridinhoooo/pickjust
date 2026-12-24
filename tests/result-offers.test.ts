import { describe, expect, it } from "vitest";
import { offerFunnel, recommend, type Answers } from "../src/lib/engine";
import { resultOfferGroups } from "../src/lib/result-offers";
import { model, offer, TODAY } from "./fixtures";
const a: Answers = { budget: 400, conditions: ["neuf"], priorities: ["prix", "autonomie"], os: "any" };
const fixture = [
  model({ id: "redmi", specs: { battery_mah: 6000 }, configs: [
    { id: "redmi-128", storage_gb: 128, ram_gb: null, offers: [
      offer({ id: "red-a", price: 250 }), offer({ id: "red-b", price: 245 }),
      offer({ id: "red-frais", price: 230, shipping: null }),
      offer({ id: "red-rupture", price: 100, stock: "rupture" }),
      offer({ id: "red-old", price: 100, checked_at: "2026-10-01" }),
    ] },
    { id: "redmi-256", storage_gb: 256, ram_gb: null, offers: [offer({ id: "red-256", price: 299 })] },
  ] }),
  ...Array.from({ length: 10 }, (_, n) => model({
    id: `m-${n}`, specs: { battery_mah: n % 2 === 0 ? 6000 : 2800 },
    configs: [{ id: `m-${n}-128`, storage_gb: 128, ram_gb: null, offers: [offer({ id: `o-${n}`, price: n + 250 })] }],
  })),
  model({ id: "verif-seul", configs: [{ id: "v-128", storage_gb: 128, ram_gb: null, offers: [offer({ id: "v", price: 200, shipping: null })] }] }),
  model({ id: "hors-budget", configs: [{ id: "h-128", storage_gb: 128, ram_gb: null, offers: [offer({ id: "h", price: 399, shipping: 10 })] }] }),
  model({ id: "mauvais-etat", configs: [{ id: "e-128", storage_gb: 128, ram_gb: null, offers: [offer({ id: "e", price: 200, condition: "reconditionne" })] }] }),
];
describe("Inventaire compact des résultats", () => {
  it("affiche l'ensemble des 15 offres, 12 modèles distincts, et pas seulement le podium", () => {
    const r = recommend(a, fixture, TODAY);
    expect(r.status === "ok" && r.picks.length <= 3).toBe(true);
    const groups = resultOfferGroups(a, fixture, TODAY, ["redmi"]);
    const f = offerFunnel(a, fixture, TODAY);
    expect(groups.offerCount).toBe(15);
    expect(groups.rows.length).toBe(12);
    expect(groups.confirmedCount).toBe(f.confirmee);
    expect(groups.verifyCount).toBe(f.a_verifier);
    expect(groups.rows.flatMap(g => g.offers)).toHaveLength(15);
    const row = groups.rows.find(g => g.model.id === "redmi")!;
    expect(row.offers.map(e => e.offer.id)).toEqual(["red-b", "red-a", "red-256", "red-frais"]);
    expect(row.featured.offer.id).toBe("red-b");
    expect(groups.rows.at(-1)?.model.id).toBe("verif-seul");
  });
  it("respecte le filtre prix vérifiés uniquement ainsi que le stockage et l'état", () => {
    const strict = { ...a, verifiedOnly: true, minStorage: 256 };
    const groups = resultOfferGroups(strict, fixture, TODAY);
    expect(groups.rows.map(g => g.model.id)).toEqual(["redmi"]);
    expect(groups.offerCount).toBe(1);
    expect(groups.verifyCount).toBe(0);
    expect(groups.rows[0].featured.offer.id).toBe("red-256");
  });
  it("ne retire pas les modèles moins forts sur la priorité secondaire ni les doublons de coloris comptés", () => {
    const groups = resultOfferGroups(a, fixture, TODAY);
    expect(groups.rows.some(g => g.model.id === "m-1")).toBe(true);
    expect(groups.rows.some(g => g.model.id === "m-3")).toBe(true);
    expect(groups.rows.find(g => g.model.id === "redmi")?.offers).toHaveLength(4);
  });
  it("n'invente aucun total et distingue un prix de départ d'un prix aux frais inclus", () => {
    const models = [model({ id: "depart", configs: [{ id: "depart-0", storage_gb: 0, ram_gb: null, offers: [
      offer({ id: "dep", price: 100, capacity_status: "prix_de_depart" }),
    ] }] })];
    const g = resultOfferGroups(a, models, TODAY);
    expect(g.confirmedCount).toBe(0);
    expect(g.verifyCount).toBe(1);
    expect(g.rows[0].featured.kind).toBe("frais");
    expect(g.rows[0].featured.total).toBe(100);
    expect(resultOfferGroups({ ...a, verifiedOnly: true }, models, TODAY).offerCount).toBe(0);
  });
});
