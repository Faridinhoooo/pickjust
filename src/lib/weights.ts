// Pondérations PROVISOIRES du moteur de recommandation, regroupées ici pour être ajustées plus tard
// (simulations de profils clients, catalogue et prix finalisés). Aucune autre valeur de pondération ne doit
// être ajoutée ailleurs : modifier ce fichier suffit à recalibrer le classement.

/** Poids des priorités selon leur rang (1, 2 ou 3 priorités choisies). Chaque ligne somme à 1. */
export const PRIORITY_RANK_WEIGHTS: Record<1 | 2 | 3, number[]> = {
  1: [1],
  2: [0.65, 0.35],
  3: [0.6, 0.3, 0.1],
};

/**
 * Besoins secondaires (usages cochés, intensité « intensif », « pour qui ») : préférence, moins forte que les priorités.
 * Répartie sur les seules qualités qu'ils ajoutent aux priorités (engine.ts : effectiveWeights).
 */
export const USAGES_WEIGHT = 0.25;

/** Profil hors qualités (taille d'écran souhaitée, durée de conservation, lisibilité pour un senior) : complémentaire. */
export const PROFILE_WEIGHT = 0.35;

/**
 * Échelles FIXES des critères exprimés dans une unité (les autres critères sont déjà notés de 0 à 1 par leur barème,
 * voir rawMetric). Une valeur est placée sur l'échelle quel que soit l'ensemble des candidats : ajouter ou retirer un
 * téléphone ne change plus la note des autres, et 1 h d'écart ne vaut plus mécaniquement « tout l'écart disponible ».
 * - autonomie : heures du protocole de l'étiquette énergie UE (EPREL, cycle d'usage commun à toutes les marques).
 *   Catalogue figé du 19-12-2026 : 116 valeurs mesurées, de 37 h à 84,4 h (médiane 53,9 h). Bornes arrondies vers
 *   l'extérieur : 35 h → 0, 85 h → 1, soit 0,02 par heure. Choix métier : progression linéaire.
 * - longevite : mois de correctifs de sécurité restants à la date du calcul. Catalogue : de 2 à 81 mois. Borne haute
 *   84 mois (7 ans, l'engagement le plus long publié par un constructeur) → 1, 0 mois → 0. Choix métier : linéaire.
 */
export const SCALES = {
  autonomie: { min: 35, max: 85, unit: "h (EPREL)" },
  longevite: { max: 84, unit: "mois de sécurité restants" },
  /** Sous-score Vidéo DXOMARK (data/sources/dxomark.json) : 90 = bas du catalogue testé, 180 = au-dessus du meilleur relevé (176). */
  video: { min: 90, max: 180, unit: "points DXOMARK Vidéo" },
  /** Sous-score Photo DXOMARK, même échelle (meilleur relevé : 175). */
  photo: { min: 90, max: 180, unit: "points DXOMARK Photo" },
} as const;

/**
 * Vidéo sans mesure DXOMARK : la note d'équipement et d'avis (0..1) est ramenée sur l'échelle DXOMARK par une droite
 * ajustée le 20-12-2026 sur les 70 modèles qui ont les deux (pente 1,024, ordonnée −0,303, corrélation 0,60).
 * Effet : un modèle non testé au meilleur équipement annoncé vaut environ 155 points, le niveau d'un bon haut de gamme
 * mesuré, jamais celui des meilleurs mesurés. Sans cette mise à l'échelle, l'équipement annoncé plafonnait à 1
 * et un milieu de gamme non testé égalait les meilleurs téléphones mesurés. Sous `knee` (0,5), la droite donnerait 0 aux
 * modèles modestes et effacerait leurs écarts : on y passe en proportionnel (même valeur au point de raccord), pour
 * garder l'ordre entre eux.
 */
/** Meilleur sous-score Vidéo relevé chez DXOMARK le 20-12-2026 (iPhone 18 Pro) : à mettre à jour avec dxomark.json. */
export const VIDEO_BEST_MEASURED = 176;

/** Meilleur sous-score Photo relevé chez DXOMARK le 20-12-2026 (OPPO Find X9 Ultra). */
export const PHOTO_BEST_MEASURED = 175;

/**
 * Photo sans mesure DXOMARK : même principe que la vidéo, droite ajustée le 20-12-2026 sur les 70 modèles qui ont les
 * deux (pente 0,591, ordonnée 0,185, corrélation 0,64), puis abaissée de 0,09 par prudence : l'équipement
 * annoncé surestime le rendu des milieux de gamme (REDMI Note 14 Pro, Galaxy A54/A55 : 0,2 à 0,34 sous la droite).
 * Un modèle non testé est donc présumé dans le bas des modèles mesurés au même équipement : le meilleur équipement
 * annoncé vaut environ 143 points, un milieu de gamme avec stabilisation environ 116.
 */
const discount = 0.09;
export const PHOTO_UNTESTED = { slope: 0.591, intercept: 0.185 - discount, discount } as const;

export const VIDEO_UNTESTED = { slope: 1.024, intercept: -0.303, knee: 0.5 } as const;

/** Note vidéo d'un modèle sans mesure DXOMARK, sur l'échelle DXOMARK (voir VIDEO_UNTESTED). */
export function untestedVideo(raw: number): number {
  const { slope, intercept, knee } = VIDEO_UNTESTED;
  const at = (x: number) => slope * x + intercept;
  return Math.max(0, Math.min(1, raw >= knee ? at(raw) : raw * (at(knee) / knee)));
}

/**
 * Taille hors du format souhaité (préférence, non exigée) : la note décroît de 1 à 0 sur cet écart, en pouces, au-delà
 * de la borne du format (bornes : size.ts). 0,5″ : reprise de la tolérance de la version 4.20.22 pour compact et grand.
 */
export const SIZE_TOLERANCE_IN = 0.5;

/**
 * Donnée inconnue (aucune mesure, aucune fiche, aucune estimation possible) : même règle partout, priorités, usages
 * et profil. Elle ne vaut ni 0 (la pire, qui écarte un modèle seulement peu documenté) ni la moyenne (qui avantage un
 * modèle dont les lacunes seraient ignorées) : elle vaut le 1er décile (10 % des modèles font moins bien) des valeurs
 * connues du catalogue figé du 19-12-2026, calculé par scripts/diagnostic/deciles.ts. La trace l'indique « inconnu ».
 */
export const UNKNOWN_VALUE = {
  photo: 0.16, video: 0.24, autonomie: 0.04, fluidite: 0.42, jeux: 0.29, ecran: 0.55, resistance: 0.41, une_main: 0.16, longevite: 0.29, prix: 0,
} as const satisfies Record<string, number>;

/**
 * Part du profil inconnue (taille, durée, lisibilité) : pas de distribution de référence pour ces parts (elles dépendent
 * de la réponse) ; choix métier prudent, un quart de l'échelle, sous la valeur neutre de 0,5 utilisée en 4.20.22.
 * Prix inconnu : 0 (un prix non vérifié ne peut jamais faire gagner sur le prix).
 */
export const UNKNOWN_PROFILE = 0.25;

/** Sans mesure EPREL, une majorité concordante d'au moins deux médias apporte une estimation qualitative
 * (jamais une durée d'usage). Repères prudents arrondis vers le bas des médianes de scores EPREL du catalogue
 * figé du 19-12-2026 : faible 40,04 h (n=4), correct 50,48 h (n=54), très bon 67,035 h (n=20).
 * Pas de score de cette nature si avis partagés, insuffisants ou non concordants. */
export const AUTONOMY_PRESS_SCORE = { faible: 0.10, correct: 0.30, tres_bon: 0.60 } as const;

/**
 * Plancher de la priorité PRINCIPALE (engine.ts : rank). Une faiblesse documentée sur le critère n°1
 * passe après les modèles qui le satisfont, si au moins PRIORITY_FLOOR_MIN modèles différents le satisfont.
 * Les critères n°2 et n°3 comptent dans le score sans rétrogradation automatique : une autonomie estimée
 * ou une faiblesse secondaire ne neutralise pas une excellente photo/vidéo. Les estimations et données
 * partielles ne déclenchent pas de rétrogradation. Le seuil reste un quart de l'échelle fixe.
 */
export const PRIORITY_FLOOR = 0.25;
export const PRIORITY_FLOOR_MIN = 3;
/** Suivi minimal (mois de correctifs de sécurité restants, échéance connue) avant d'être classé derrière les autres.
 * Choix métier : un téléphone acheté aujourd'hui doit rester protégé au moins un an. */
export const SECURITY_MIN_MONTHS = 12;

/**
 * Préférence automatique « haut de gamme » à partir de ce budget (inclus), sans priorité prix ni choix explicite
 * dans la question budget. Aucun plancher de prix : la gamme se juge sur les qualités (engine.ts : rangeEvidence).
 */
export const PREMIUM_AUTO_FROM = 1000;

/**
 * Repères du haut de gamme actuel (engine.ts : rangeEvidence). Choix métier, calés sur le catalogue figé du
 * 19-12-2026 : puissance ≥ 80/100 (≈ quart supérieur, p75 = 82), écran OLED à 120 Hz ou plus, téléobjectif optique ≥ 3×
 * stabilisé, vidéo 4K à 60 i/s, endurance EPREL ≥ 54 h (médiane mesurée 53,9 h), au moins 36 mois de sécurité restants.
 */
export const RANGE_MARKS = { chipScore: 80, refreshHz: 120, opticalZoom: 3, autonomyH: 54, monthsLeft: 36 } as const;
/** Nombre de repères à atteindre (sur 6) pour être classé haut de gamme. */
export const RANGE_MIN_STRONG = 4;
/** Dont au moins ce nombre de repères distinctifs (puissance, téléobjectif stabilisé, vidéo 4K à 60 i/s). */
export const RANGE_MIN_DISTINCT = 2;

/**
 * Emplacement réservé aux sources de tests indépendants, NON BRANCHÉES pour l'instant.
 * - Geekbench : mesures de puissance (critères fluidité et jeux).
 * - EPREL : endurance de la batterie, classe de résistance aux chutes, années de mises à jour (critères autonomie, résistance, durée).
 * - Testseek : note GLOBALE agrégée uniquement ; elle ne sera jamais répartie en notes par critère.
 * Règles : une source absente ne crée aucune note, une donnée inconnue n'avantage aucun modèle et ne valide aucune exigence.
 */
export const INDEPENDENT_SOURCES = {
  geekbench: { active: false, criteria: ["fluidite", "jeux"] },
  eprel: { active: false, criteria: ["autonomie", "resistance", "longevite"] },
  testseek: { active: false, criteria: [] as string[], globalOnly: true, weight: 0 },
} as const;
