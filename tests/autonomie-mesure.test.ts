import { describe, expect, it } from "vitest";
import { quality, rawMetric, topChoices, type Answers } from "../src/lib/engine";
import { factorFact } from "../src/lib/explain";
import { fictif } from "./fixtures/classement/profils";

const today = new Date("2026-12-19T14:00:00Z");
const answers: Answers = { conditions: ["neuf"], budget: 500, priorities: ["autonomie"], os: "android" };
const sources = [1, 2].map(n => ({ source: "Test " + n, url: "https://example.test/" + n, level: "tres_bon" as const }));
const reviews = { autonomie: { count: 2, verdict: "tres_bon" as const, sources } };

describe("autonomie et avis de la presse", () => {
  it("conserve la mesure UE brute, même lorsque la note atteint son plafond", () => {
    const model = fictif({ id: "fictif-endurant", price: 350, specs: {}, autonomy_h: 79.3, reviews });
    const e = { model, config: model.configs[0], total: 350 };
    expect(rawMetric("autonomie", e, answers, today)).toBe(79.3);
    expect(quality("autonomie", e, answers, today).value).toBe(1);
  });

  it("explique un avantage dû aux avis lorsque la durée mesurée est inférieure", () => {
    const a = fictif({ id: "fictif-test", price: 350, specs: {}, autonomy_h: 60, reviews });
    const b = fictif({ id: "fictif-mesure", price: 350, specs: {}, autonomy_h: 65 });
    const [first, second] = topChoices(answers, [a, b], today);
    expect(first.model.id).toBe(a.id);
    expect(factorFact("autonomie", first, second, answers, today)).toContain("avis des tests");
  });
});
