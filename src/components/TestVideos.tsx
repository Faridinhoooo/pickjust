import { unstable_cache } from "next/cache";
import { Fold } from "@/components/Sheet";
import { videosFor } from "@/lib/test-videos";

const feed = unstable_cache(async (): Promise<unknown> => {
  const res = await fetch("https://raw.githubusercontent.com/Faridinhoooo/pickjust/guidephone-videos/videos.json", {
    cache: "no-store", signal: AbortSignal.timeout(1800), redirect: "error",
  });
  if (!res.ok) return null;
  const text = await res.text();
  return text.length <= 500000 ? JSON.parse(text) : null;
}, ["public-test-videos-v1"], { revalidate: 900 });

export async function TestVideos({ model }: { model: string }) {
  const videos = videosFor(await feed().catch(() => null), model);
  if (!videos.length) return null;
  return (
    <Fold id="tests-video" title="Tests sur YouTube">
      <p className="text-sm text-muted">
        Sélection à partir des informations publiques de YouTube ou après relecture.
        Ces liens externes ne modifient pas les notes GuidePhone.
      </p>
      <ul className="mt-3 grid gap-2">
        {videos.map(video => (
          <li key={video.id} className="min-w-0">
            <a className="flex min-h-[48px] flex-wrap items-center justify-between gap-2 rounded-xl border border-line p-3 hover:underline focus-visible:outline-2"
              href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
              <span className="min-w-0 font-semibold [overflow-wrap:anywhere]">{video.channel}</span>
              <span className="text-sm">Voir sur YouTube ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </Fold>
  );
}
