import type { EditorialReview as Review } from "@/lib/buyerBrief";
export { approvedReview } from "@/lib/approvedReviews";

export function ReviewText({ review }: { review: Review }) {
  return (
    <>
      <p>{review.summary}</p>
      <dl className="space-y-3">
        {review.sections.map(({ label, text }) => (
          <div key={label} id={label==="Autonomie" ? "avis-autonomie" : undefined}>
            <dt className="font-semibold">{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-muted">{review.advice}</p>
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
