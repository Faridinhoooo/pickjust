// Aucun choix dans l'état demandé : proposer le meilleur choix dans l'état suivant, plutôt qu'une piste sans prix.
import { describe, expect, it } from "vitest";
import { topChoices, widenedConditions, type Answers } from "../src/lib/engine";
import { model, offer, TODAY } from "./fixtures";

const iphone = model({
  id: "iphone-pro", name: "iPhone Pro", brand_id: "apple", os: "ios",
  specs: { chip_tier: 5, ois: true, screen_in: 6.1, battery_mah: 3200 },
  configs: [{ id: "iphone-pro-128", storage_gb: 128, ram_gb: 6, offers: [
    offer({ id: "neuf-cher", price: 899 }),
    offer({ id: "reco", price: 489, condition: "reconditionne" }),
    offer({ id: "occ", price: 420, condition: "occasion" }),
  ] }],
});
const ask = (p: Partial<Answers> = {}): Answers => ({ budget: 500, conditions: ["neuf"], priorities: ["video", "photo"], os: "ios", ...p });

describe("Repli sur un autre état", () => {
  it("neuf seul sans offre sous le budget : le reconditionné est proposé, et lui seul", () => {
    expect(topChoices(ask(), [iphone], TODAY)).toHaveLength(0);
    const w = widenedConditions(ask(), [iphone], TODAY)!;
    expect(w.added).toEqual(["reconditionne"]);
    expect(w.answers.conditions).toEqual(["neuf", "reconditionne"]);
    expect(w.choices[0].offer.id).toBe("reco");
    expect(w.answers.priorities).toEqual(["video", "photo"]);
  });
  it("l'occasion n'est ajoutée que si le reconditionné ne suffit pas", () => {
    const w = widenedConditions(ask({ budget: 450 }), [iphone], TODAY)!;
    expect(w.added).toEqual(["reconditionne", "occasion"]);
    expect(w.choices[0].offer.id).toBe("occ");
  });
  it("aucun repli si l'état demandé donne déjà des choix, ou si rien ne passe", () => {
    expect(widenedConditions(ask({ budget: 900 }), [iphone], TODAY)).toBeNull();
    expect(widenedConditions(ask({ budget: 300 }), [iphone], TODAY)).toBeNull();
    expect(widenedConditions(ask({ conditions: ["neuf", "reconditionne", "occasion"], budget: 300 }), [iphone], TODAY)).toBeNull();
  });
});
