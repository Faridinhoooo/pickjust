export type TestVideoBranch = "guidephone-videos" | "guidephone-videos-manual";

const RAW_ROOT = "https://raw.githubusercontent.com/Faridinhoooo";
const MAX_FEED_LENGTH = 500000;
export const TEST_VIDEO_FEED_TIMEOUT_MS = 5000;

/** Le dépôt change de nom, pas ses deux branches de vidéos. La nouvelle adresse
 * est prioritaire ; l'ancienne reste une solution de secours pendant la transition.
 * Les deux requêtes exactes partagent le même délai maximum : aucun suivi de
 * redirection, ni concaténation de deux versions du même flux. */
export async function readPublicTestVideoFeed(branch: TestVideoBranch, fetcher: typeof fetch = fetch, timeoutMs = TEST_VIDEO_FEED_TIMEOUT_MS): Promise<unknown> {
  const signal = AbortSignal.timeout(timeoutMs);
  async function read(repo: "guidephone" | "pickjust"): Promise<unknown> {
    try {
      const res = await fetcher(`${RAW_ROOT}/${repo}/${branch}/videos.json`, {
        cache: "no-store", signal, redirect: "error",
      });
      if (!res.ok || res.redirected) return null;
      const body = await res.text();
      if (body.length > MAX_FEED_LENGTH) return null;
      const data: unknown = JSON.parse(body);
      if (!data || typeof data !== "object" || !("version" in data) || data.version !== 1 ||
          !("models" in data) || !data.models || typeof data.models !== "object" || Array.isArray(data.models)) return null;
      return data;
    } catch { return null; }
  }
  // Démarrer les deux à la fois protège le repli contre un dépassement du délai
  // par le premier hôte ; le flux canonique garde la priorité même s'il est plus lent.
  const preferred = read("guidephone");
  const legacy = read("pickjust");
  return (await preferred) ?? (await legacy);
}

/** Le cache Next ne doit mémoriser que les lectures valides. Une indisponibilité
 * temporaire est une erreur (et non un flux vide) : le cache peut conserver sa
 * dernière réponse valide lors d'une revalidation, ou retenter au prochain accès. */
export async function requirePublicTestVideoFeed(branch: TestVideoBranch, fetcher: typeof fetch = fetch, timeoutMs = TEST_VIDEO_FEED_TIMEOUT_MS): Promise<unknown> {
  const data = await readPublicTestVideoFeed(branch, fetcher, timeoutMs);
  if (data === null) {
    console.warn("[test-video-feed] Flux temporairement indisponible :", branch);
    throw new Error("Flux vidéo temporairement indisponible");
  }
  return data;
}
