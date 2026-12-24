import { describe, expect, it } from "vitest";
import { DIGITAL_ZOOM, TELEPHOTO, noTelephotoExplanation, photoLanguage, zoomGlance } from "../src/lib/photo-language";
import { buildFaq } from "../src/lib/faq";

describe("photo en langage courant", () => {
  it("explique le zoom depuis le capteur principal seulement s'il est annoncé", () => {
    const specs = { optical_zoom: 1, cameras: "50 Mpx principal, 12 Mpx ultra grand-angle" };
    expect(noTelephotoExplanation(specs)).toBe("Sans téléobjectif dédié, le téléphone agrandit l’image du capteur principal (zoom numérique). Plus tu zoomes, plus tu risques de perdre en qualité.");
    expect(photoLanguage("Il n’y a pas de téléobjectif.", specs)).toBe(noTelephotoExplanation(specs));
    expect(noTelephotoExplanation({ optical_zoom: 1 })).not.toContain("capteur principal");
    expect(zoomGlance(specs).value).toBe("Pas de téléobjectif");
  });
  it("ne déduit ni présence ni absence d'une fiche contradictoire ou inconnue", () => {
    for (const specs of [{}, { cameras: "50 Mpx principal" }, { optical_zoom: 1, cameras: "50 Mpx téléobjectif" }, { optical_zoom: 2, cameras: "Sans téléobjectif" }]) {
      expect(noTelephotoExplanation(specs)).toBeNull();
      expect(zoomGlance(specs)).toMatchObject({ value: "Zoom à confirmer", muted: true });
      expect(photoLanguage("Téléobjectif à confirmer", specs)).toBe(`${TELEPHOTO} ${DIGITAL_ZOOM}`);
    }
  });
  it("traduit le bénéfice sans garantir zéro perte, et sans extrapoler un grossissement", () => {
    expect(zoomGlance({ optical_zoom: 3, cameras: "50 Mpx téléobjectif" }).value).toBe("Zoom optique 3×");
    expect(zoomGlance({ cameras: "Téléobjectif périscopique" }).value).toBe("Téléobjectif");
    expect(photoLanguage("Zoom numérique")).toBe(DIGITAL_ZOOM);
    expect(photoLanguage("La batterie tient la journée.")).toBeNull();
    expect(TELEPHOTO).not.toContain("sans perte");
    expect(TELEPHOTO).toContain("à son niveau de zoom");
  });
  it("conserve l'incertitude et explique une absence connue dans la FAQ", () => {
    const fixture = { name: "Exemple", brand: "Test", release: null, net5g: null, priceNew: null, priceRefurb: null };
    const answer = (specs: Record<string, unknown>) => buildFaq({ ...fixture, specs }).find(f => f.q.startsWith("Combien d'appareils photo"))?.a;
    expect(answer({ cameras: "50 Mpx principal", optical_zoom: 1 })).toContain("capteur principal (zoom numérique)");
    expect(answer({ cameras: "50 Mpx téléobjectif", optical_zoom: 1 })).not.toContain("Sans téléobjectif");
  });
});
