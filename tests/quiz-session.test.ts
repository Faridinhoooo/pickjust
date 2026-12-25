import { describe, expect, it } from "vitest";
import { FULL_STEPS, QUICK_STEPS, REFINE_STEPS, migrateLegacyStep, readDraft, quickFormat } from "../src/lib/quiz-session";

describe("parcours du questionnaire", () => {
  it("annonce les trois questions rapides, puis les quatre questions supplémentaires", () => {
    expect(QUICK_STEPS).toEqual(["etat", "priorites", "os"]);
    expect(FULL_STEPS).toEqual([...QUICK_STEPS, ...REFINE_STEPS]);
    expect(FULL_STEPS).toHaveLength(7);
  });
  it("migre les anciens numéros vers la bonne question nommée", () => {
    expect([0, 1, 2, 3, 4, 5, 6].map((step) => migrateLegacyStep("full", step))).toEqual([3, 0, 4, 1, 5, 2, 6]);
    expect(migrateLegacyStep("quick", 2)).toBe(2);
    expect(migrateLegacyStep("refine", 3)).toBe(3);
    expect(migrateLegacyStep("full", 99)).toBe(0);
  });
  it("ne reprend que le brouillon de l'URL demandée", () => {
    const draft = { context: "new:400", state: { mode: "quick", step: 1 }, budgetText: "400", askBudget: false };
    const raw = JSON.stringify(draft);
    expect(readDraft(raw, "new:400")).toEqual(draft);
    expect(readDraft(raw, "new:250")).toBeNull();
    expect(readDraft(raw, "result:budget=400&etat=neuf")).toBeNull();
    expect(readDraft(raw, "new:")).toBeNull();
  });
  it("préserve un brouillon avec une saisie invalide sans l'appliquer à un autre lien", () => {
    const draft = { context: "new:", state: { mode: "full", step: 0 }, budgetText: "abc", askBudget: true };
    expect(readDraft(JSON.stringify(draft), "new:")).toEqual(draft);
    expect(readDraft("invalide", "new:")).toBeNull();
    expect(readDraft('{"context":"new:","state":{},"budgetText":1}', "new:")).toBeNull();
  });
  it("choisit explicitement un pliable, sans modifier l'OS et sans format strict obsolète", () => {
    const before = { size: "grand", sizeStrict: true, os: "ios" };
    expect(quickFormat(before, true)).toEqual({ size: "pliable", sizeStrict: false });
    expect(quickFormat({ size: "pliable", sizeStrict: true }, false)).toEqual({ size: null, sizeStrict: false });
    expect(quickFormat(before, false)).toEqual({ size: "grand", sizeStrict: true });
    expect(quickFormat({ size: null, sizeStrict: false }, false)).toEqual({ size: null, sizeStrict: false });
  });
});
