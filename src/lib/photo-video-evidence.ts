import type { Answers, Choice } from "./engine";
type SourceLink = { label: string; url: string };
type PhotoVideoComparison = {
  photoModel: string;
  videoModels: readonly string[];
  source: SourceLink;
  videoSource: SourceLink;
  equivalentSource?: SourceLink;
  equivalentModel?: string;
  manufacturerSource: SourceLink;
  photoFinding: string;
  videoFinding: string;
  equipment: string;
};
/** Comparaison directe documentée et caractéristiques distinctement attribuées au fabricant.
 * Pas de score modifié, ni d'offre créée, ni de hiérarchie universelle. */
export const PHOTO_VIDEO_COMPARISONS: readonly PhotoVideoComparison[] = [{
  photoModel: "oppo-find-x10-pro-max",
  videoModels: ["apple-iphone-18-pro", "apple-iphone-18-pro-max"],
  source: { label: "Comparatif photo Frandroid", url: "https://www.frandroid.com/versus/3317759_oppo-find-x10-pro-max-vs-iphone-18-pro-comment-choisir-le-meilleur-smartphone" },
  videoSource: { label: "Test vidéo et photo iPhone 18 Pro", url: "https://www.frandroid.com/test/3254233_test-iphone-18-pro" },
  equivalentModel: "apple-iphone-18-pro-max",
  equivalentSource: { label: "Test iPhone 18 Pro Max (même caméra)", url: "https://www.frandroid.com/marques/apple/3263175_test-de-liphone-18-pro-max-si-puissant-si-endurant-et-si-cher" },
  manufacturerSource: { label: "Caractéristiques OPPO France", url: "https://www.oppo.com/fr/smartphones/series-find-x/find-x10-pro-max/" },
  photoFinding: "Frandroid relève davantage de détails sur les photos de l’OPPO, notamment à l’ultra grand-angle et au zoom. Cet avantage concerne les scènes comparées, pas toutes les photos.",
  videoFinding: "Dans son test de l’iPhone, Frandroid apprécie surtout la régularité des vidéos, la stabilisation et le rendu des tons chair en faible lumière. Ce n’est pas un test vidéo direct entre ces deux appareils.",
  equipment: "OPPO annonce trois modules arrière de 200 Mpx (principal, ultra grand-angle, téléobjectif), un capteur de couleurs à 24 canaux spectraux, la 4K à 120 i/s aux focales optiques et un mode Open Gate jusqu’à 60 i/s. Les modes ont leurs propres limites ; les mégapixels seuls ne prouvent pas la qualité.",
}];
export function photoVideoCompromises(
  answers: Answers, first: Choice | undefined, eligible: Choice[],
  comparisons: readonly PhotoVideoComparison[] = PHOTO_VIDEO_COMPARISONS,
) {
  const primary = answers.priorities.slice(0, 2);
  if (!first || !primary.includes("photo") || !primary.includes("video") || answers.range === "eco") return [];
  const admissible = (c: Choice) => c.offer.condition === "neuf" && answers.conditions.includes(c.offer.condition)
    && c.total !== null && c.total <= answers.budget && c.config.storage_gb > 0
    && c.offer.stock !== "rupture" && c.offer.capacity_status === "confirmee" && c.offer.variant_check === "ok"
    && (c.kind === "verifie" || (c.kind === "date" && !answers.verifiedOnly && c.dated?.configId === c.config.id
      && c.dated.condition === c.offer.condition && c.dated.amount === c.total));
  if (!admissible(first)) return [];
  const seen = new Set<string>();
  return comparisons.flatMap(comparison => eligible.flatMap(choice => {
    if (!admissible(choice) || choice.model.id === first.model.id || seen.has(choice.model.id)) return [];
    const photoAlternative = comparison.videoModels.includes(first.model.id) && choice.model.id === comparison.photoModel;
    const videoAlternative = first.model.id === comparison.photoModel && comparison.videoModels.includes(choice.model.id);
    if (!photoAlternative && !videoAlternative) return [];
    seen.add(choice.model.id);
    const equivalent = comparison.equivalentModel && (first.model.id === comparison.equivalentModel || choice.model.id === comparison.equivalentModel);
    return [{ choice, comparison, advantage: photoAlternative ? "photo" as const : "video" as const,
      referenceName: first.model.name, equivalentSource: equivalent ? comparison.equivalentSource : undefined }];
  }));
}

/** Une comparaison qui précise une carte ne doit pas compter comme un autre téléphone. */
export function splitPhotoVideoEvidence(answers: Answers, podium: Choice[], remainder: Choice[]) {
  const ids = new Set(podium.map(c => c.model.id));
  const evidence = photoVideoCompromises(answers, podium[0], [
    ...podium.filter(c => c.role === "alternative"), ...remainder,
  ]);
  return {
    cards: evidence.filter(item => ids.has(item.choice.model.id)),
    others: evidence.filter(item => !ids.has(item.choice.model.id)),
  };
}
