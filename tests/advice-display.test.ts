import { describe, expect, it } from "vitest";
import { adviceDisplay } from "../src/lib/adviceDisplay";

describe("Repères rapides et avis détaillé", () => {
  it("ne crée pas de carte vide à côté d'un avis détaillé", () => {
    expect(adviceDisplay(3, 0, 0, true)).toEqual({ visible: true, showPros: true, showCons: false });
    expect(adviceDisplay(0, 1, 0, true)).toEqual({ visible: true, showPros: false, showCons: true });
  });
  it("conserve une limite réellement identifiée ou un défaut relevé par les tests", () => {
    expect(adviceDisplay(2, 1, 0, true)).toEqual({ visible: true, showPros: true, showCons: true });
    expect(adviceDisplay(1, 0, 2, true)).toEqual({ visible: true, showPros: true, showCons: true });
  });
  it("indique les données manquantes si aucun avis détaillé n'existe", () => {
    expect(adviceDisplay(1, 0, 0, false)).toEqual({ visible: true, showPros: true, showCons: true });
  });
  it("ne présente aucune section si aucun point n'est documenté", () => {
    expect(adviceDisplay(0, 0, 0, true)).toEqual({ visible: false, showPros: false, showCons: false });
    expect(adviceDisplay(0, 0, 0, false)).toEqual({ visible: false, showPros: false, showCons: false });
  });
});
