import type { EditorialReview as Review } from "@/lib/buyerBrief";
export { approvedReview } from "@/lib/approvedReviews";

export function ReviewText({ review }: { review: Review }) {
  return (
    <>
      <p className="pj-editorial-lead">{review.summary}</p>
      <dl className="pj-editorial-sections">
        {review.sections.map(({ label, text }) => (
          <div key={label} id={label==="Autonomie" ? "avis-autonomie" : undefined}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
        <div className="pj-editorial-conseil">
          <dt>Notre conseil</dt>
          <dd>{review.advice}</dd>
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
