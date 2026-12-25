// Plancher principal : une faiblesse documentée sur la première priorité seule peut rétrograder un modèle.
import { describe, expect, it } from "vitest";
import { floorMisses, quality, topChoices, type Priority } from "../src/lib/engine";
import { PRIORITY_FLOOR, SECURITY_MIN_MONTHS } from "../src/lib/weights";
import { securityDeadline } from "../src/lib/support";
import { parseAnswers } from "../src/lib/answers";
import { catalogueFige, FIGE } from "./fixtures/classement/profils";

const answers = (q: string) => parseAnswers(Object.fromEntries(new URLSearchParams(q).entries()))!;

describe("plancher des priorités", () => {
  it("ne retient que les priorités connues sous le plancher, jamais le prix ni l'inconnu", () => {
    const prios: Priority[] = ["photo", "autonomie", "prix"];
    expect(floorMisses({ photo: 0.1, autonomie: 0.9, prix: 0 }, prios)).toEqual(["photo"]);
    expect(floorMisses({ photo: null, autonomie: 0.9 }, prios)).toEqual([]);
    expect(floorMisses({ photo: PRIORITY_FLOOR, autonomie: 0.24 }, prios)).toEqual(["autonomie"]);
  });

  for (const q of ["budget=400&etat=neuf&prio=photo,autonomie&usages=photo&os=android", "budget=400&etat=neuf&prio=autonomie,photo&usages=photo&os=android"]) {
    it(`aucun choix faible documenté sur la priorité principale quand d'autres modèles suffisent (${q})`, () => {
      const a = answers(q);
      const podium = topChoices(a, catalogueFige(), FIGE);
      expect(podium.length).toBe(3);
      for (const c of podium) {
        const p = a.priorities[0];
        const v = quality(p, { model: c.model, config: c.config, total: c.total }, a, FIGE);
        if (v.value !== null && (v.coverage === "mesure" || v.coverage === "fiche")) expect(v.value, `${c.model.name} · ${p}`).toBeGreaterThanOrEqual(PRIORITY_FLOOR);
      }
    });
  }

  for (const q of ["budget=150&usage=leger&usages=appels&prio=prix", "budget=400&etat=neuf", "budget=300&etat=reconditionne"]) {
    it(`aucun podium avec moins de ${SECURITY_MIN_MONTHS} mois de correctifs quand d'autres modèles suffisent (${q})`, () => {
      const a = answers(q);
      const podium = topChoices(a, catalogueFige(), FIGE);
      for (const c of podium) {
        const d = securityDeadline(c.model.support, FIGE);
        if (d.monthsLeft !== null && d.state !== "inconnue") expect(d.monthsLeft, c.model.name).toBeGreaterThanOrEqual(SECURITY_MIN_MONTHS);
      }
    });
  }
});
