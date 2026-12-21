import fs from "node:fs";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";
import type { OfferInput } from "./import";
import { token } from "./ebay";

export const USED_MAX = 900;
export const OFFERS_MAX = 3000;
const file = path.join(".next", "cache", "guidephone-ebay-v1.json");
interface Used { id: string; config_id: string; price: number; observed_at: string }
export interface Snapshot { day?: string; offers?: OfferInput[]; used?: Used[] }

export function scheduled(date: Date, message: string, marker: string, cachedDay?: string) {
  const day = date.toISOString().slice(0, 10);
  return date.getUTCHours() * 60 + date.getUTCMinutes() >= 495 &&
    marker === day && message.trim() === "Relevé eBay du " + day && cachedDay !== day;
}

// Une reconstruction sans cache ne doit pas consommer une deuxième fois le quota.
export function enoughQuota(rate?: { count: number; remaining: number; reset: string }, now = Date.now()) {
  return !!rate && rate.count < 50 && rate.remaining >= USED_MAX + OFFERS_MAX + 500
    && Date.parse(rate.reset) > now + 30 * 60 * 1000;
}

export async function dailyAllowed(snap: Snapshot, date: Date): Promise<boolean> {
  const marker = "data/ebay-day.txt";
  if (process.env.VERCEL_ENV !== "production" || !fs.existsSync(marker) ||
      !scheduled(date, process.env.VERCEL_GIT_COMMIT_MESSAGE ?? "", fs.readFileSync(marker, "utf8").trim(), snap.day)) return false;
  try {
    const res = await fetch("https://api.ebay.com/developer/analytics/v1_beta/rate_limit/?api_name=browse&api_context=buy", {
      headers: { Authorization: "Bearer " + await token() }, signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const rate = data.rateLimits?.[0]?.resources?.find((r: { name: string }) => r.name === "buy.browse")
      ?.rates?.find((r: { timeWindow: number }) => r.timeWindow === 86400);
    if (enoughQuota(rate)) return true;
    console.warn("[eBay] quota déjà utilisé, inconnu ou insuffisant. Aucun appel Browse.");
  } catch {
    console.warn("[eBay] contrôle du quota impossible. Aucun appel Browse.");
  }
  return false;
}

// Cache de build uniquement. Ne jamais republier les données brutes dans Git
// ni transformer la date d'un ancien relevé en date du déploiement.
export function loadSnapshot(): Snapshot {
  try {
    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    return data && typeof data === "object" ? data : {};
  } catch { return {}; }
}
export function saveSnapshot(snap: Snapshot) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(snap), { mode: 0o600 });
}
export function captureUsed(db: DatabaseSync) {
  return db.prepare("SELECT id,config_id,price,observed_at FROM market_observations WHERE source='ebay-fr' AND excluded_reason IS NULL AND is_test=0").all() as unknown as Used[];
}
export function restoreUsed(db: DatabaseSync, rows: Used[]) {
  const insert = db.prepare(`INSERT OR IGNORE INTO market_observations
    (id,config_id,condition_class,price,observed_at,source,is_test)
    SELECT ?,id,'occasion',?,?,'ebay-fr',0 FROM configs WHERE id=?`);
  let added = 0;
  for (const r of rows) added += Number(insert.run(r.id, r.price, r.observed_at, r.config_id).changes);
  return added;
}
