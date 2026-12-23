import { describe, expect, it } from "vitest";
import { makeMatcher } from "../scripts/prix/rapprocher";

const match = makeMatcher([
  { id: "apple-iphone-se-2022", name: "iPhone SE (2022)", brand: "Apple" },
  { id: "apple-iphone-13", name: "iPhone 13", brand: "Apple" },
  { id: "samsung-galaxy-a15", name: "Galaxy A15", brand: "Samsung" },
  { id: "samsung-galaxy-a15-5g", name: "Galaxy A15 5G", brand: "Samsung" },
]);

describe("iPhone SE : rapprochement de la 3e génération uniquement", () => {
  it.each([
    ["iPhone SE 5G 64Go noir 2022 reconditionné", 64, "reconditionne"],
    ["Apple iPhone SE (2022) 128 Go neuf", 128, "neuf"],
    ["Apple iPhone SE 3e génération 256 Go reconditionné", 256, "reconditionne"],
    ["Apple iPhone SE troisième A2783 64 Go", 64, "neuf"],
    ["Apple A2783 64Go reconditionné", 64, "reconditionne"],
    ["iPhone SE3 64Go occasion", 64, "occasion"],
    ["iPhone SE 3ème génération 128 Go", 128, "neuf"],
  ])("%s", (title, capacity, condition) => {
    expect(match(title as string)).toEqual({ modelId: "apple-iphone-se-2022", storageGb: capacity, condition, ambigu: null });
  });
  it.each([
    "Apple iPhone SE 64Go", "iPhone SE 5G 64Go", "iPhone SE 2 64Go", "iPhone SE (2020) 64Go",
    "iPhone SE 2e génération 2022 64Go", "iPhone SE 2020 A2783 64Go", "iPhone SE 2022 A2296 64Go",
    "iPhone SE 2022", "iPhone SE 2022 32Go", "iPhone SE 2022 64 Go 128 Go", "iPhone SE 2022 4G 64Go",
    "Coque iPhone SE 2022 64 Go", "iPhone SE 2022 64 Go + chargeur", "iPhone 13 iPhone SE 2022 64 Go",
  ])("écarte %s", title => {
    expect(match(title).ambigu).not.toBeNull();
    expect(match(title).modelId).toBeNull();
  });
  it("ne change pas les autres familles", () => {
    expect(match("Apple iPhone 13 128Go reconditionné").modelId).toBe("apple-iphone-13");
    expect(match("Samsung Galaxy A15 5G 128Go").modelId).toBe("samsung-galaxy-a15-5g");
  });
});
