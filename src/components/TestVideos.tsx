import { unstable_cache } from "next/cache";
import { IconExternal } from "@/components/Icons";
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
    <section id="tests-video" aria-labelledby="tests-video-title" className="rounded-2xl border border-line bg-panel p-4 sm:p-5 scroll-mt-24">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-11 shrink-0 items-center justify-center rounded-lg bg-[#c92732] text-white" aria-hidden="true">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d="M8 4.5v15L20 12z" /></svg>
        </span>
        <div className="min-w-0">
          <h2 id="tests-video-title" className="text-base sm:text-lg font-semibold">Tests sur YouTube</h2>
          <p className="text-xs text-muted">{videos.length} {videos.length === 1 ? "vidéo sélectionnée" : "vidéos sélectionnées"}</p>
        </div>
      </div>
      <ul className="mt-3 grid gap-2">
        {videos.map(video => (
          <li key={video.id} className="min-w-0">
            <a className="flex min-h-[48px] flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-line px-3 py-2.5 hover:bg-page focus-visible:outline-2"
              href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
              <span className="min-w-0 font-semibold [overflow-wrap:anywhere]">{video.channel}</span>
              <span className="inline-flex items-center gap-1 text-sm font-medium">Voir le test <IconExternal /></span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">Sélection à partir des informations publiques de YouTube ou après relecture. Sans effet sur les notes GuidePhone.</p>
    </section>
  );
}
