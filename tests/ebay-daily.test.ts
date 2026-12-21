import { afterEach, expect, it, vi } from "vitest";
import { DatabaseSync } from "node:sqlite";
import { enoughQuota, scheduled, restoreUsed, captureUsed, dailyAllowed } from "../scripts/ebay-daily";
import { importEbayUsed, EbayRateLimit } from "../scripts/ebay";

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

it("réserve la recherche au commit quotidien après le renouvellement UTC", () => {
  const day = "2026-12-21", msg = "Relevé eBay du " + day;
  const now = new Date(day + "T08:15:00Z");
  expect(scheduled(now, msg, day)).toBe(true);
  expect(scheduled(new Date(day + "T08:14:59Z"), msg, day)).toBe(false);
  expect(scheduled(now, msg, day, day)).toBe(false);
  expect(scheduled(now, msg, "2026-12-20")).toBe(false);
  expect(scheduled(now, "5.0.1 — correction", day)).toBe(false);
});

it("aucun appel sur une prévisualisation", async () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  expect(await dailyAllowed({}, new Date())).toBe(false);
  expect(fetch).not.toHaveBeenCalled();
});

it("refuse un quota entamé, insuffisant ou inconnu même après perte du cache", () => {
  const rate = { count: 0, remaining: 5000, reset: new Date(Date.now() + 86400000).toISOString() };
  expect(enoughQuota(rate)).toBe(true);
  expect(enoughQuota({ ...rate, count: 600 })).toBe(false);
  expect(enoughQuota({ ...rate, remaining: 4399 })).toBe(false);
  expect(enoughQuota(undefined)).toBe(false);
});

it("interrompt la cote dès le premier 429", async () => {
  const fetch = vi.fn().mockResolvedValueOnce(Response.json({ access_token: "test" }))
    .mockResolvedValue(new Response(null, { status: 429 }));
  vi.stubGlobal("fetch", fetch);
  const db = new DatabaseSync(":memory:");
  const config = { configId: "test", modelName: "test", storageGb: 128 };
  await expect(importEbayUsed(db, { added: 0, updated: 0, notes: [] }, [config, config])).rejects.toThrow(EbayRateLimit);
  expect(fetch).toHaveBeenCalledTimes(2);
  db.close();
});

it("rejoue la cote sans renouveler sa date ni créer de doublons", () => {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE configs(id TEXT PRIMARY KEY); INSERT INTO configs VALUES ('a'); CREATE TABLE market_observations(id TEXT PRIMARY KEY, config_id TEXT, price REAL, condition_class TEXT, observed_at TEXT, source TEXT, is_test INTEGER, excluded_reason TEXT)");
  const rows = [{ id: "1", config_id: "a", price: 250, observed_at: "2026-12-20T09:00:00.000Z" }];
  expect(restoreUsed(db, rows)).toBe(1);
  expect(restoreUsed(db, rows)).toBe(0);
  expect(captureUsed(db)).toEqual(rows);
  db.close();
});
