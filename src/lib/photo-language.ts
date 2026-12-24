import { telephotoStatus } from "./engine";

/** Explications éditoriales : n'interviennent ni dans les caractéristiques, ni dans les scores. */
export const TELEPHOTO = "Téléobjectif : objectif dédié qui rapproche le sujet sans agrandir numériquement l’image à son niveau de zoom.";
export const DIGITAL_ZOOM = "Zoom numérique : le téléphone agrandit une partie de l’image. Plus tu zoomes, plus tu risques de perdre en qualité.";

/** Pour les explications publiques, exiger une absence documentée, pas une simple liste partielle de capteurs. */
export function documentedTelephotoStatus(specs: Record<string, unknown>) {
  const status = telephotoStatus(specs);
  if (status !== "non") return status;
  if (specs.optical_zoom === 1 || (typeof specs.cameras === "string" && /(?:sans|pas de|aucun)\s+(?:vrai\s+)?téléobjectif/i.test(specs.cameras))) return "non";
  return "inconnu";
}

/** Ne présume jamais de l'absence de téléobjectif quand la fiche est incomplète ou contradictoire. */
export function noTelephotoExplanation(specs: Record<string, unknown>): string | null {
  if (documentedTelephotoStatus(specs) !== "non") return null;
  const mainKnown = typeof specs.cameras === "string" && /\bprincipal(?:e)?\b/i.test(specs.cameras);
  return `Sans téléobjectif dédié, le téléphone agrandit ${mainKnown ? "l’image du capteur principal" : "une partie de l’image"} (zoom numérique). Plus tu zoomes, plus tu risques de perdre en qualité.`;
}

/** Une petite explication au premier passage sur le sujet, pas une réécriture automatique des avis. */
export function mentionsZoomLanguage(text: string): boolean {
  return /téléobjectif|zoom (?:optique|numérique)/i.test(text);
}
export function photoLanguage(text: string, specs?: Record<string, unknown>): string | null {
  if (!mentionsZoomLanguage(text)) return null;
  if (specs) {
    const noTele = noTelephotoExplanation(specs);
    if (noTele) return noTele;
  }
  return /téléobjectif|zoom optique/i.test(text) ? `${TELEPHOTO} ${DIGITAL_ZOOM}` : DIGITAL_ZOOM;
}

/** L'essentiel : le bénéfice concret ; les valeurs détaillées sont conservées dans la fiche technique. */
export function zoomGlance(specs: Record<string, unknown>): { value: string; note: string; muted: boolean } {
  const status = documentedTelephotoStatus(specs);
  if (status === "oui") {
    const zoom = typeof specs.optical_zoom === "number" && Number.isFinite(specs.optical_zoom) && specs.optical_zoom > 1 ? specs.optical_zoom.toLocaleString("fr-FR") : null;
    return { value: zoom ? `Zoom optique ${zoom}×` : "Téléobjectif", note: "Objectif dédié pour les sujets éloignés", muted: false };
  }
  if (status === "non") return { value: "Pas de téléobjectif", note: "Zoom numérique : moins de détails possibles de loin", muted: false };
  return { value: "Zoom à confirmer", note: typeof specs.cameras === "string" && specs.cameras.trim() ? "Voir les appareils photo annoncés" : "Caractéristiques à confirmer", muted: true };
}
