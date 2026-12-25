import { describe, expect, it } from "vitest";
import { budgetGuide, isGuideBudget, GUIDE_RANGES, resolveGuide, visibleGuideWinners } from "../src/lib/budget-guide";
import { model, offer, support, TODAY } from "./fixtures";

const cfg = (id: string, gb: number, offers: ReturnType<typeof offer>[]) => ({ id, storage_gb: gb, ram_gb: null, offers });

const cheapNoData = model({ id: "cheap", name: "Cheap", configs: [cfg("cheap-64", 64, [offer({ id: "c", price: 120, shipping: null })])] });
const photo = model({
  id: "photo", name: "Photo", specs: { optical_zoom: 3, ois: true, cameras: "50 Mpx principal, 12 Mpx ultra grand-angle", chip_tier: 3, width_mm: 74, weight_g: 190, battery_mah: 5000, screen_in: 6.6 },
  support: support({ security_end: "2031-01-01", security_end_precision: "jour" }),
  configs: [cfg("photo-128", 128, [offer({ id: "p", price: 280, shipping: 0 })])],
});
const tooExpensive = model({ id: "big", name: "Big", specs: { optical_zoom: 5, ois: true }, configs: [cfg("big-256", 256, [offer({ id: "b", price: 410, shipping: 0 })])] });
const start = model({ id: "start", name: "Start", configs: [cfg("start-0", 0, [offer({ id: "s", price: 199, shipping: 0, capacity_status: "prix_de_depart" })])] });

describe("Guides « meilleurs à X € »", () => {
  const g = budgetGuide(300, [cheapNoData, photo, tooExpensive, start], TODAY);

  it("ne retient que les offres sous le plafond, triées par prix, avec leur statut de frais", () => {
    expect(g.offers.map((o) => [o.entry.model.id, o.shown, o.total])).toEqual([
      ["cheap", 120, null],
      ["start", 199, null], // prix « à partir de » : jamais un coût total confirmé
      ["photo", 280, 280],
    ]);
    expect(g).toMatchObject({ models: 3, confirmed: 1, toVerify: 2 });
  });

  it("le moins cher de la tranche gagne en prix ; un gagnant par usage seulement si sa donnée est connue", () => {
    const w = Object.fromEntries(g.winners.map((x) => [x.priority, x.item?.entry.model.id ?? null]));
    // « photo » est le seul modèle renseigné : il ne départage personne, donc pas de gagnant par usage.
    // Tranche 250–300 € : le modèle à 120 € reste dans les offres, mais n'est pas « le moins cher » du guide.
    expect(w).toEqual({ prix: "photo", photo: null, autonomie: null, jeux: null, une_main: null, longevite: null });
    expect(g.winners.find((x) => x.priority === "prix")!.item!.why).toContain("sous ce budget");
  });

  it("aucun gagnant inventé quand rien n'est renseigné ou qu'un seul modèle est en lice", () => {
    const only = budgetGuide(150, [cheapNoData], TODAY);
    expect(only.winners.filter((x) => x.item).map((x) => x.priority)).toEqual(["prix"]);
    const single = budgetGuide(300, [photo], TODAY);
    expect(single.winners.filter((x) => x.item).map((x) => x.priority)).toEqual(["prix"]);
  });

  it("avec deux modèles renseignés, le meilleur de chaque usage est désigné", () => {
    const basic = model({
      id: "basic", name: "Basic", specs: { optical_zoom: 1, ois: false, cameras: "50 Mpx principal", chip_tier: 1, width_mm: 78, weight_g: 215, battery_mah: 4000, screen_in: 6.7 },
      support: support({ security_end: "2028-01-01", security_end_precision: "jour" }),
      configs: [cfg("basic-128", 128, [offer({ id: "bb", price: 260, shipping: 0 })])],
    });
    const w = Object.fromEntries(budgetGuide(300, [basic, photo], TODAY).winners.map((x) => [x.priority, x.item?.entry.model.id ?? null]));
    expect(w).toEqual({ prix: "basic", photo: "photo", autonomie: "photo", jeux: "photo", une_main: "photo", longevite: "photo" });
  });

  it("masque les catégories sans gagnant, puis les réaffiche quand deux offres de la gamme sont documentées", () => {
    const durable = (id: string, price: number, autonomy_h: number) => model({
      id, measured: { autonomy_h }, specs: { battery_mah: 5000 },
      configs: [cfg(`${id}-128`, 128, [offer({ id, price })])],
    });
    const low = durable("low", 359, 80);
    const premiumA = durable("premium-a", 899, 45);
    const premiumB = durable("premium-b", 999, 55);
    const one = budgetGuide(1000, [low, premiumA], TODAY);
    expect(visibleGuideWinners(one).map(w => w.priority)).toEqual(["prix"]);
    const two = budgetGuide(1000, [low, premiumA, premiumB], TODAY);
    expect(two.offers.map(o => o.entry.model.id)).toEqual(["low", "premium-a", "premium-b"]);
    expect(visibleGuideWinners(two).find(w => w.priority === "autonomie")?.item.entry.model.id).toBe("premium-b");
    expect(visibleGuideWinners(two).every(w => w.item.shown > 800 && w.item.shown <= 1000)).toBe(true);
    expect(visibleGuideWinners(budgetGuide(150, [cheapNoData], TODAY)).map(w => w.priority)).toEqual(["prix"]);
  });

  it("sépare l'autonomie de 400 à 2 500 € par tranche, sans partager le gagnant à 359 €", () => {
    const phone = (id: string, price: number, autonomy_h: number) => model({
      id, measured: { autonomy_h }, configs: [cfg(`${id}-128`, 128, [offer({ id, price })])],
    });
    const mid = phone("mid", 359, 80);
    const population = [mid, phone("mid2", 389, 45)];
    const higher = [[400, 500], [500, 600], [600, 700], [700, 800], [800, 1000], [1000, 2500]];
    for (const [floor, ceiling] of higher) {
      population.push(phone(`a-${ceiling}`, floor + 10, 45), phone(`b-${ceiling}`, ceiling, 60));
    }
    const winner = (budget: number) => visibleGuideWinners(budgetGuide(budget, population, TODAY)).find(w => w.priority === "autonomie")?.item.entry.model.id;
    expect(winner(400)).toBe("mid");
    for (const [, ceiling] of higher) expect(winner(ceiling)).toBe(`b-${ceiling}`);
  });

  it("budgets publiés uniquement", () => {
    expect(isGuideBudget(400)).toBe(true);
    expect(isGuideBudget(401)).toBe(false);
  });
});

describe("tranche de prix des guides", () => {
  it("le guide à 2 500 € ne met pas en avant un modèle à petit prix", () => {
    const low = model({ id: "low", name: "Low", configs: [cfg("low-0", 128, [offer({ id: "l", price: 129, shipping: 0 })])] });
    const high = model({ id: "high", name: "High", configs: [cfg("high-0", 256, [offer({ id: "h", price: 1999, shipping: 0 })])] });
    const g = budgetGuide(2500, [low, high], TODAY);
    expect(g.floor).toBe(1000);
    expect(g.pick?.entry.model.id).toBe("high");
    expect(g.winners.find((x) => x.priority === "prix")!.item!.entry.model.id).toBe("high");
    // Tranche vide : les offres moins chères restent visibles, sans gagnant hors gamme.
    const empty = budgetGuide(2500, [low], TODAY);
    expect(empty.offers.map(o => o.entry.model.id)).toEqual(["low"]);
    expect(empty.pick).toBeNull();
    expect(visibleGuideWinners(empty)).toEqual([]);
    expect(budgetGuide(150, [low], TODAY).pick?.entry.model.id).toBe("low");
  });
});


describe("Guides par tranches explicites", () => {
  const r = GUIDE_RANGES[0];
  const withOffer = (id: string, price: number, extra: Partial<ReturnType<typeof offer>> = {}) => model({
    id, name: id, specs: { optical_zoom: 3, ois: true, chip_tier: 4, rear_video: "4K 60 fps", battery_mah: 5000 },
    configs: [cfg(`${id}-128`, 128, [offer({ id, price, ...extra })])],
  });
  const low = withOffer("low", 399.99);
  const floor = withOffer("floor", 390, { shipping: 10 });
  const high = withOffer("high", 795, { mandatory_fees: 5 });
  const upper = withOffer("upper", 800.01);
  const feesUnknown = withOffer("frais", 410, { shipping: null });
  const outsideKnownPrice = withOffer("frais-low", 390, { shipping: null });
  const stale = withOffer("old", 500, { checked_at: "2026-10-12T08:00:00Z" });
  const sold = withOffer("sold", 520, { available: false });
  const startPrice = withOffer("startprice", 550, { capacity_status: "prix_de_depart" });

  it("ajoute uniquement des slugs canoniques publiés", () => {
    expect(isGuideBudget(800)).toBe(true);
    expect(resolveGuide("800")).toEqual({ budget: 800 });
    expect(resolveGuide("400-800")?.range).toEqual(r);
    expect(resolveGuide("500-1000")?.range?.floor).toBe(500);
    for (const bad of ["401", "0400", "4e2", "400.0", "400-801", "800-400", "400-800-"]) expect(resolveGuide(bad)).toBeNull();
  });

  it("garde les bornes inclusives, les frais connus, les offres fraîches et aucun faux prix", () => {
    const g = budgetGuide(r.budget, [low, floor, high, upper, feesUnknown, outsideKnownPrice, stale, sold, startPrice], TODAY, r);
    expect(g.offers.map((o) => [o.entry.model.id, o.shown, o.total])).toEqual([
      ["floor", 400, 400], ["frais", 410, null], ["startprice", 550, null], ["high", 800, 800],
    ]);
    expect(g).toMatchObject({ floor: 400, budget: 800, confirmed: 2, toVerify: 2, models: 4, inBand: true });
    expect(g.winners.find(w => w.priority === "prix")?.item?.entry.model.id).toBe("floor");
    expect(g.winners.find(w => w.priority === "video")).toBeDefined();
    for (const selected of [g.pick, ...g.winners.map(w => w.item)].filter(Boolean)) {
      expect(["floor", "high"]).toContain(selected!.entry.model.id);
      expect(selected!.total).not.toBeNull();
    }
  });

  it("ne décerne pas de sélection à des offres dont le coût final est inconnu et n'élargit pas la tranche", () => {
    const g = budgetGuide(r.budget, [feesUnknown, startPrice], TODAY, r);
    expect(g.offers).toHaveLength(2);
    expect(g.pick).toBeNull();
    expect(g.winners.every(w => !w.item)).toBe(true);
    const empty = budgetGuide(r.budget, [low, upper], TODAY, r);
    expect(empty.offers).toEqual([]);
    expect(empty.pick).toBeNull();
    expect(empty.inBand).toBe(false);
  });

  it("change réellement la population entre les deux tranches et ne réaffiche pas un prix sous la borne", () => {
    const r2 = GUIDE_RANGES[1];
    const g = budgetGuide(r2.budget, [floor, high, upper, withOffer("limit", 1000), withOffer("too-much", 1000.01)], TODAY, r2);
    expect(g.offers.map(o => o.entry.model.id)).toEqual(["high", "upper", "limit"]);
    expect(g.winners.find(w => w.priority === "prix")?.item?.shown).toBe(800);
  });
});
