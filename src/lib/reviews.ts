// Avis des tests publiés (presse spécialisée) : verdict par aspect, calculé à partir des niveaux attribués par source.
// Données : data/sources/reviews.json → table press_reviews. Un avis de testeur n'est pas une mesure : il est affiché
// comme tel : les mesures priment, et les avis concordants peuvent renseigner l’autonomie si aucune mesure comparable n’existe.

export type Aspect = "photo" | "video" | "autonomie";
export type Level = "tres_bon" | "correct" | "faible";
export type Verdict = Level | "partage";

export interface ReviewSource { source: string; url: string; photo?: Level; video?: Level; autonomie?: Level }
export interface RatedReview { source: string; url: string; level: Level }
export interface EditorialReference extends RatedReview { publisher: string }
export interface AspectReview {
  /** Verdict prudent historique du moteur. Le repère éditorial n'est JAMAIS intégré à cette note. */
  verdict: Verdict; count: number; sources: RatedReview[];
  /** Départage de deux niveaux ex æquo ; null = aucun repère assez sûr. Les sources restent visibles. */
  editorial?: EditorialReference | null;
}
export type PressReviews = Partial<Record<Aspect, AspectReview>>;

export const ASPECTS: Aspect[] = ["photo", "video", "autonomie"];
const RANK: Record<Level, number> = { faible: 0, correct: 1, tres_bon: 2 };
const LEVELS: Level[] = ["faible", "correct", "tres_bon"];

// Hiérarchie de référence éditoriale : le nom ET le domaine d'un test doivent correspondre.
// Ce n'est pas une hiérarchie universelle des protocoles : une mesure directe comparable prime.
// Les niveaux sont des synthèses GuidePhone des essais déjà vérifiés pour CE modèle/critère.
const REFERENCE_OUTLETS = [
  { name: "Frandroid", labels: ["frandroid"], hosts: ["frandroid.com"] },
  { name: "Les Numériques", labels: ["les numeriques"], hosts: ["lesnumeriques.com"] },
  { name: "Notebookcheck", labels: ["notebookcheck"], hosts: ["notebookcheck.net", "notebookcheck.biz", "notebookcheck.com"] },
  { name: "GSMArena", labels: ["gsmarena"], hosts: ["gsmarena.com"] },
  { name: "PhoneArena", labels: ["phonearena"], hosts: ["phonearena.com"] },
  { name: "01net", labels: ["01net"], hosts: ["01net.com"] },
  { name: "DXOMARK", labels: ["dxomark"], hosts: ["dxomark.com"] },
  { name: "Tom's Guide", labels: ["tom's guide"], hosts: ["tomsguide.com", "tomsguide.fr"] },
  { name: "Android Authority", labels: ["android authority"], hosts: ["androidauthority.com"] },
  { name: "TechRadar", labels: ["techradar"], hosts: ["techradar.com"] },
] as const;

const publisherLabel = (label: string) => label.split(" · ")[0].trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/’/g, "'");
function publisherIndex(r: RatedReview): number {
  try {
    const url = new URL(r.url);
    if (url.protocol !== "https:") return -1;
    const label = publisherLabel(r.source);
    return REFERENCE_OUTLETS.findIndex(o => (o.labels as readonly string[]).includes(label) &&
      o.hosts.some(host => url.hostname === host || url.hostname.endsWith("." + host)));
  } catch { return -1; }
}

/** Repère éditorial pour un aspect, même quand un seul test est disponible.
 * Le niveau reste une appréciation attribuée, pas une mesure ni une majorité. Un autre aspect ne compte jamais.
 * Plusieurs essais discordants du même média pour ce critère : le média n'est pas utilisé comme départage.
 */
function referenceOf(rated: RatedReview[], levels?: Level[], accepted = rated): EditorialReference | null {
  for (let i = 0; i < REFERENCE_OUTLETS.length; i++) {
    const choices = rated.filter(r => publisherIndex(r) === i);
    if (!choices.length || new Set(choices.map(r => r.level)).size !== 1) continue;
    if (levels && !levels.includes(choices[0].level)) continue;
    const eligible = choices.filter(c => accepted.some(r => r.source === c.source && r.url === c.url && r.level === c.level));
    if (!eligible.length) continue;
    const pick = [...eligible].sort((a, b) => a.url.localeCompare(b.url))[0];
    return { ...pick, publisher: REFERENCE_OUTLETS[i].name };
  }
  return null;
}
export function referenceReviewSource(sources: ReviewSource[], aspect: Aspect): EditorialReference | null {
  return referenceOf(sources.flatMap(({source,url,[aspect]:level}) => level ? [{source,url,level}] : []));
}

export function reviewVotes(review: Pick<AspectReview, "sources">): Record<Level, number> {
  const result = { faible: 0, correct: 0, tres_bon: 0 };
  for (const {level} of review.sources) result[level]++;
  return result;
}
function leadingLevels(rated: RatedReview[]): Level[] {
  const counts = reviewVotes({sources: rated});
  const max = Math.max(...Object.values(counts));
  return max > 0 ? LEVELS.filter(k => counts[k] === max) : [];
}
/** Seul un ex æquo entre les niveaux les plus représentés autorise un repère de départage. */
function tiedReference(rated: RatedReview[], raw: RatedReview[]): EditorialReference | null {
  const leading = leadingLevels(rated);
  if (rated.length < 2 || leading.length < 2) return null;
  // Ne pas sélectionner une page qui n'a pas contribué aux avis indépendants (reprise/doublon).
  return referenceOf(raw, leading, rated);
}

/** Verdict de présentation : un niveau sans majorité absolue ne devient JAMAIS un consensus.
 * Ne change ni le verdict prudent historique (verdictOf), ni la note du moteur.
 */
export function reviewDisplayVerdict(review: AspectReview | undefined): Verdict | undefined {
  if (!review) return undefined;
  const counts = reviewVotes(review);
  return LEVELS.find(k => counts[k] * 2 > review.sources.length) ?? "partage";
}
export function reviewEditorialReference(review: AspectReview): EditorialReference | null {
  return review.editorial === undefined ? tiedReference(review.sources, review.sources) : review.editorial;
}
export function reviewHasDissent(review: AspectReview): boolean {
  return new Set(review.sources.map(r => r.level)).size > 1;
}
export function reviewVoteDetail(review: AspectReview): string {
  const votes = reviewVotes(review), words = { faible: "faible", correct: "correct", tres_bon: "très bon" };
  return LEVELS.filter(k => votes[k] > 0).reverse().map(k => `${votes[k]} avis « ${words[k]} »`).join(" · ");
}
export function editorialReferenceLabel(aspect: Aspect, review: AspectReview): string | null {
  const ref = reviewEditorialReference(review);
  return ref ? `Repère GuidePhone : ${ref.publisher} (${aspectPhrase(aspect, ref.level)}). Les avis restent partagés.` : null;
}

/**
 * Verdict d'un aspect : au moins deux tests ; la majorité absolue l'emporte ; sinon, si deux tests sont à deux niveaux
 * d'écart (très bon contre faible), « avis partagés » ; sinon le niveau le plus prudent.
 */
export function verdictOf(levels: Level[]): Verdict | null {
  if (levels.length < 2) return null;
  for (const l of LEVELS) if (levels.filter((x) => x === l).length * 2 > levels.length) return l;
  const ranks = levels.map((l) => RANK[l]);
  if (Math.max(...ranks) - Math.min(...ranks) >= 2) return "partage";
  return LEVELS[Math.min(...ranks)];
}

export function summarize(sources: ReviewSource[]): PressReviews {
  const out: PressReviews = {};
  for (const a of ASPECTS) {
    // Un média peut avoir plusieurs pages de test, notamment pour la batterie.
    const publishers = new Set<string>();
    const pages = new Set<string>();
    const rated: AspectReview["sources"] = [];
    const raw: RatedReview[] = [];
    for (const { source, url, [a]: level } of sources) {
      if (!level) continue;
      raw.push({ source, url, level });
      const publisher = source.split(" · ")[0].trim().toLowerCase().replace(/’/g, "'");
      const page = url.split("#")[0].replace(/\/$/, "");
      if (publishers.has(publisher) || pages.has(page)) continue;
      publishers.add(publisher);
      pages.add(page);
      rated.push({ source, url, level });
    }
    const v = verdictOf(rated.map((r) => r.level));
    if (v) out[a] = { verdict: v, count: rated.length, sources: rated, editorial: tiedReference(rated, raw) };
  }
  return out;
}

/** Correction du classement : +1 très bon, 0 correct / avis partagés / pas de test, −1 faible. */
export function reviewSign(v: Verdict | null | undefined): -1 | 0 | 1 {
  return v === "tres_bon" ? 1 : v === "faible" ? -1 : 0;
}

const LABEL: Record<Verdict, { m: string; f: string }> = {
  tres_bon: { m: "très bon", f: "très bonne" }, correct: { m: "correct", f: "correcte" }, faible: { m: "faible", f: "faible" }, partage: { m: "avis partagés", f: "avis partagés" },
};
/** « photo très bonne », « autonomie faible », « vidéo : avis partagés » */
export function aspectPhrase(a: Aspect, v: Verdict): string {
  const name = a === "video" ? "vidéo" : a;
  return v === "partage" ? `${name} : avis partagés` : `${name} ${LABEL[v].f}`;
}
export function verdictLabel(v: Verdict): string {
  return v === "partage" ? "Avis partagés" : LABEL[v].m.charAt(0).toUpperCase() + LABEL[v].m.slice(1);
}
