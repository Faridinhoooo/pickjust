import { describe, expect, it } from "vitest";
import { offerFunnel, recommend, type Answers } from "../src/lib/engine";
import { resultOfferGroups, relevantOfferGroups, occasionSearches, occasionAdviceText, newReferenceFor } from "../src/lib/result-offers";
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

describe("Cohérence de la gamme et de l’occasion", () => {
  const premium = (id: string, price: number, chip: number) => model({
    id, launchTier: 3, specs: { chip_score: chip, screen_tech: "OLED", refresh_hz: 120, optical_zoom: 5, ois: true, rear_video: "4K 60 fps" },
    measured: { autonomy_h: 60 },
    configs: [{ id: id + "-256", storage_gb: 256, ram_gb: 12, offers: [offer({ id: id + "-offer", price })] }],
  });
  const aHigh: Answers = { budget: 2500, conditions: ["neuf"], priorities: ["photo", "video", "fluidite"], os: "any" };
  const lower = model({ id: "redmi-entry", specs: { chip_score: 20, screen_tech: "LCD", refresh_hz: 60, optical_zoom: 1, ois: false, rear_video: "1080p 30 fps" }, measured: { autonomy_h: 45 },
    configs: [{ id: "cheap-128", storage_gb: 128, ram_gb: 4, offers: [offer({ id: "low", price: 250 })] }] });
  const phones = [lower, premium("high-a", 1400, 94), premium("high-b", 1600, 96), premium("high-c", 1200, 85)];
  it("sépare les modèles non haut de gamme à 2 500 € sans perdre un seul modèle ni une offre", () => {
    const groups = resultOfferGroups(aHigh, phones, TODAY, ["high-b", "high-a"]);
    const partition = relevantOfferGroups(groups, aHigh, TODAY, ["high-b", "high-a"], true);
    expect(partition.premium).toBe(true);
    expect(partition.primary.rows.map(r => r.model.id)).toEqual(["high-b", "high-a", "high-c"]);
    expect(partition.other.rows.map(r => r.model.id)).toEqual(["redmi-entry"]);
    expect(partition.primary.offerCount + partition.other.offerCount).toBe(groups.offerCount);
    expect(partition.primary.confirmedCount + partition.other.confirmedCount).toBe(groups.confirmedCount);
    expect(partition.primary.verifyCount + partition.other.verifyCount).toBe(groups.verifyCount);
    expect([...partition.primary.rows, ...partition.other.rows].flatMap(r => r.offers).map(e => e.offer.id).sort()).toEqual(groups.rows.flatMap(r => r.offers).map(e => e.offer.id).sort());
  });
  it("préserve les modèles économiques demandés et ne transforme pas les autres gammes en haut de gamme", () => {
    const groups = resultOfferGroups(aHigh, [lower], TODAY);
    expect(relevantOfferGroups(groups, { ...aHigh, range: "eco" }, TODAY, [], false).primary.rows).toHaveLength(1);
    expect(relevantOfferGroups(groups, aHigh, TODAY, [], false).primary.rows).toHaveLength(1);
    const explicit = relevantOfferGroups(groups, { ...aHigh, range: "haut" }, TODAY, [], false);
    expect(explicit.primary.rows).toHaveLength(0);
    expect(explicit.other.rows).toHaveLength(1);
    const datedPremium = relevantOfferGroups(groups, aHigh, TODAY, [], true);
    expect(datedPremium.primary.rows).toHaveLength(0);
    expect(datedPremium.other.rows).toHaveLength(1);
  });
  it("applique 20–25 % seulement au neuf exact, frais inclus, disponible et récent", () => {
    const n = (id: string, price: number, extra: Partial<ReturnType<typeof offer>> = {}) => offer({ id, price, stock: "en_stock", capacity_status: "confirmee", variant_check: "ok", ...extra });
    const fresh = model({ id: "fresh", configs: [
      { id: "128", storage_gb: 128, ram_gb: 8, offers: [n("wrong-capacity", 999)] },
      { id: "256", storage_gb: 256, ram_gb: 8, offers: [n("fresh-new", 1500), n("refurb", 900, { condition: "reconditionne" }), n("out-of-stock", 300, { stock: "rupture" }), n("stale", 500, { checked_at: "2026-10-01" }), n("unknown-shipping", 800, { shipping: null }), n("unknown-variant", 900, { variant_check: null }), n("unknown-stock", 100, { stock: "inconnu" })] },
    ] });
    const ref = newReferenceFor({ ...a, budget: 1200 }, [fresh], TODAY, "fresh", 256);
    expect(ref?.amount).toBe(1500);
    expect(newReferenceFor(a, [fresh], TODAY, "fresh", 512)).toBeNull();
    expect(newReferenceFor(a, [fresh], TODAY, "fresh", null)).toBeNull();
    const old = model({ id: "old", configs: [{ id: "old-256", storage_gb: 256, ram_gb: 8, offers: [n("used", 700, { condition: "reconditionne" }), n("expired", 1100, { checked_at: "2026-10-01" })] }] });
    expect(newReferenceFor(a, [old], TODAY, "old", 256)).toBeNull();
    const picks = [{ id: "fresh", name: "Fresh", brand_name: "Test", storageGb: 256, newReference: ref }, { id: "old", name: "Old", brand_name: "Test", storageGb: 256, exactVerifiedTotal: 700, newReference: null }];
    const r = occasionSearches(picks, 2500);
    expect([r[0].target20, r[0].target25, r[0].max]).toEqual([1200, 1125, 1200]);
    expect(new URL(r[0].url).searchParams.get("price")).toBe("0-1200");
    expect([r[1].target20, r[1].target25, r[1].max]).toEqual([null, null, 699]);
    expect(occasionSearches([{ ...picks[0], exactVerifiedTotal: 1000 }], 2500)[0].max).toBe(999);
    expect(occasionSearches(picks, 1000)[0].max).toBe(1000);
  });

  it("cherche les choix exacts sur Leboncoin sans afficher de prix d’annonce inventé", () => {
    const top = { id: "apple-iphone-pro", name: "iPhone 18 Pro", brand_name: "Apple", storageGb: 256, exactVerifiedTotal: 1499 };
    const alt = { id: "oppo-find", name: "OPPO Find X10 Pro Max", brand_name: "OPPO", storageGb: 512, exactVerifiedTotal: null };
    const r = occasionSearches([top, top, alt], 2500);
    expect(r.map(p => p.id)).toEqual([top.id, alt.id]);
    expect(r[0].max).toBe(1498);
    expect(r[0].cheaperTarget).toBe(true);
    expect(new URL(r[0].url).searchParams.get("text")).toBe("Apple iPhone 18 Pro 256 Go");
    expect(new URL(r[0].url).searchParams.get("price")).toBe("0-1498");
    expect(r[1].max).toBe(2500);
    expect(r[1].cheaperTarget).toBe(false);
    expect(new URL(r[1].url).searchParams.get("text")).toBe("OPPO Find X10 Pro Max 512 Go");
    expect(occasionAdviceText(aHigh, true)).toContain("mêmes modèles");
    expect(occasionAdviceText(aHigh, true)).not.toContain("ancien haut de gamme");
    expect(occasionAdviceText(aHigh, false)).not.toContain("ancien haut de gamme");
    expect(occasionAdviceText(a, false)).toContain("ancien haut de gamme");
  });
});
