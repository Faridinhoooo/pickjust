import { expect, it } from "vitest";
import { placeModel } from "../src/lib/families";

it("range les Motorola dans leurs gammes, pliables à part", () => {
  const fam = (name: string) => placeModel({ brand_id: "motorola", name }).family?.id;
  expect(fam("Motorola razr Fold")).toBe("motorola-razr-fold");
  expect(fam("Motorola razr 70 Ultra")).toBe("motorola-razr");
  expect(fam("Motorola Razr 40S")).toBe("motorola-razr");
  expect(fam("Motorola edge 70 Pro+")).toBe("motorola-edge");
  expect(fam("Moto G77 power")).toBe("motorola-g");
  expect(fam("Moto E15")).toBe("motorola-e");
  expect(fam("ThinkPhone 25 by motorola")).toBe("motorola-thinkphone");
});
