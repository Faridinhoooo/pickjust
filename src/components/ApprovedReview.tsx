import type { ReactNode } from "react";
import type { EditorialReview as Review } from "@/lib/buyerBrief";
import { photoLanguage } from "@/lib/photo-language";
export { approvedReview } from "@/lib/approvedReviews";

export function ReviewText({ review, specs, autonomyDetails }: { review: Review; specs?: Record<string, unknown>; autonomyDetails?: ReactNode }) {
  // Un seul repère de lecture pour l'avis entier, inséré là où apparaît le jargon pour la première fois.
  const passages = [review.summary, ...review.sections.map(s => s.text), review.advice];
  const glossaryIndex = passages.findIndex(t => photoLanguage(t) !== null);
  const glossary = photoLanguage(passages.join(" "), specs);
  const reading = (text: string, index: number) => <>{text}{glossary && glossaryIndex === index && <span className="block mt-1 text-sm text-muted leading-relaxed">{glossary}</span>}</>;
  return (
    <>
      <p className="pj-editorial-lead">{reading(review.summary, 0)}</p>
      <dl className="pj-editorial-sections">
        {review.sections.map(({ label, text }, index) => (
          <div key={label} id={label==="Autonomie" ? "avis-autonomie" : undefined}>
            <dt id={label === "Autonomie" && autonomyDetails ? "autonomie" : undefined} className={label === "Autonomie" && autonomyDetails ? "scroll-mt-24" : undefined}>{label}</dt>
            <dd>{reading(text, index + 1)}{label === "Autonomie" && autonomyDetails}</dd>
          </div>
        ))}
        <div className="pj-editorial-conseil">
          <dt>Notre conseil</dt>
          <dd>{reading(review.advice, passages.length - 1)}</dd>
        </div>
      </dl>
      <details>
        <summary className="cursor-pointer py-2 text-sm">Sources de l’avis GuidePhone</summary>
        <ul className="flex flex-wrap gap-x-4 text-sm">
          {review.sources.map(({ name, url }) => (
            <li key={url}>
              <a className="inline-flex min-h-[44px] items-center underline underline-offset-4" href={url}>{name}</a>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
