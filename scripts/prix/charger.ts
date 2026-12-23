/**
 * Charge le registre des relevés (data/sources/releves-prix.json) dans la base, sources approuvées seulement.
 * Appelé par scripts/import.ts (étape « offers ») ; utilisable seul : npx tsx scripts/prix/charger.ts
 */
import { loadShippingPolicies, withManualShipping } from "../shipping";
import fs from "node:fs";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";
import { freshness, rejectReason, type PriceObservation, type PriceSource } from "../../src/lib/dated-prices";

/**
 * Offre du jour : mêmes refus que pour un prix daté, sauf la livraison inconnue. Une offre récente dont la livraison
 * n'est pas publiée entre en base avec livraison NULL : le site l'affiche « frais à vérifier » (jamais 0 € supposé) et
 * le moteur ne la compte pas comme coût total confirmé. Un prix DATÉ exige toujours un total complet.
 */
export const freshOfferOk = (reason: string | null) => reason === null || reason.startsWith("total incomplet");

export function loadObservationsIntoDb(db: DatabaseSync, root: string, today = new Date()): { observations: number; offers: number; skipped: number; superseded: number } {
  const storeFile = path.join(root, "data", "sources", "releves-prix.json");
  const srcFile = path.join(root, "data", "sources", "sources-prix.json");
  db.exec(`CREATE TABLE IF NOT EXISTS price_observations (id TEXT PRIMARY KEY, config_id TEXT NOT NULL, model_id TEXT NOT NULL,
    observed_at TEXT NOT NULL, source_id TEXT NOT NULL, data TEXT NOT NULL)`);
  if (!fs.existsSync(storeFile) || !fs.existsSync(srcFile)) return { observations: 0, offers: 0, skipped: 0, superseded: 0 };
  const approved = new Set((JSON.parse(fs.readFileSync(srcFile, "utf8")) as { sources: PriceSource[] }).sources.filter((s) => s.reuse === "approuvee").map((s) => s.id));
  // Une redirection confirmée invalide uniquement les relevés antérieurs de cette URL.
  // Une nouvelle fiche ou un relevé ultérieur peuvent à nouveau être retenus.
  const retiredFile = path.join(root, "data", "sources", "liens-retires.json");
  const retired = new Map<string, number>();
  if (fs.existsSync(retiredFile)) {
    const links: { url: string; checkedAt: string }[] = JSON.parse(fs.readFileSync(retiredFile, "utf8"));
    for (const link of links) {
      const ms = Date.parse(link.checkedAt);
      if (ms <= today.getTime()) retired.set(link.url, Math.max(ms, retired.get(link.url) ?? 0));
    }
  }
  const policies = loadShippingPolicies(root);
  // Une source retirée doit aussi disparaître d'une base déjà chargée.
  // Seule la projection SQLite est concernée, jamais les relevés bruts.
  const disable = db.prepare("DELETE FROM offers WHERE id=? AND source='releve-manuel'");
  const forget = db.prepare("DELETE FROM price_observations WHERE id=?");
  const list = (JSON.parse(fs.readFileSync(storeFile, "utf8")) as { observations: PriceObservation[] }).observations;
  for (const row of db.prepare("SELECT id, source_id FROM price_observations").all()) {
    if (!approved.has(String(row.source_id))) {
      disable.run("releve:" + row.id);
      forget.run(row.id);
    }
  }
  const hasModel = db.prepare("SELECT 1 FROM models WHERE id=?");
  const ins = db.prepare("INSERT INTO price_observations (id, config_id, model_id, observed_at, source_id, data) VALUES (?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data WHERE price_observations.data <> excluded.data");
  // Réappliquer ou retirer la déduction au rechargement, sans recréer ni réactiver une offre.
  const syncShipping = db.prepare("UPDATE offers SET shipping=? WHERE id=? AND source='releve-manuel' AND (shipping IS NULL OR shipping=0) AND shipping IS NOT ?");
  const cfg = db.prepare("INSERT INTO configs (id, model_id, storage_gb) VALUES (?,?,?) ON CONFLICT(id) DO NOTHING");
  const hasOffer = db.prepare("SELECT 1 FROM offers WHERE id=?");
  const offer = db.prepare(`INSERT INTO offers (id, config_id, condition, seller, platform, price, mandatory_fees, shipping, grade, url, available,
    checked_at, source, is_test, market, stock, capacity_status, first_seen_at, is_demo, currency, price_conditions, variant_label, ram_gb, variant_check)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?, 'releve-manuel', 0, 'FR', ?, 'confirmee', ?, 0, ?, ?, ?, ?, 'ok') ON CONFLICT(id) DO NOTHING`);
  // Le relevé le plus récent d'une même fiche (vendeur, variante, état, grade, URL) fait foi (étape 3 bis) :
  // une rupture ou un nouveau prix plus frais retire l'offre tirée d'un relevé plus ancien (l'historique reste intact).
  const latestKey = new Map<string, string>();
  // Grade et URL dans la clé : deux reconditionnés de grades différents chez le même vendeur restent deux offres.
  // Une fiche de place de marché peut changer de vendeur principal sans changer d’URL.
  // Deux liens distincts, spécifiques à chaque vendeur, restent deux offres comparables.
  const keyOf = (o: PriceObservation) => [`${o.modelId}-${o.storageGb}`, o.condition, o.platform ?? "", o.platform ? "" : o.seller, o.grade ?? "", o.url].join("\u0001");
  for (const o of list) if (approved.has(o.sourceId)) { const k = keyOf(o), cur = latestKey.get(k); if (!cur || o.observedAt > cur) latestKey.set(k, o.observedAt); }
  const retire = db.prepare("UPDATE offers SET available=0 WHERE id LIKE 'releve:%' AND config_id=? AND condition=? AND IFNULL(platform,'')=? AND (platform IS NOT NULL AND platform<>'' OR seller=?) AND IFNULL(grade,'')=? AND url=? AND checked_at < ? AND available=1");
  let observations = 0, offers = 0, skipped = 0, superseded = 0;
  for (const raw of list) {
    if (!approved.has(raw.sourceId) || !hasModel.get(raw.modelId)) { skipped++; continue; }
    const cutoff = retired.get(raw.url);
    const o: PriceObservation = cutoff !== undefined && Date.parse(raw.observedAt) <= cutoff
      ? { ...raw, variantCheck: "incertaine", proof: raw.proof + " | Fiche retirée, lien non vérifiable.",
        ...(raw.variantCheck === "ok" ? { archivedReference: { invalidatedAt: new Date(cutoff).toISOString() } } : {}) }
      : withManualShipping(raw, policies[raw.sourceId]);
    if (raw.method === "manuel" && raw.shipping === null) syncShipping.run(o.shipping, "releve:" + o.id, o.shipping);
    const configId = `${o.modelId}-${o.storageGb}`;
    cfg.run(configId, o.modelId, o.storageGb);
    ins.run(o.id, configId, o.modelId, o.observedAt, o.sourceId, JSON.stringify(o));
    observations++;
    // Relevé manuel ou importé encore récent : offre comme les autres (les collecteurs ont déjà la leur).
    if ((o.method === "manuel" || o.method === "api" || o.method === "flux") && freshness(o.observedAt, today) === "actuel"
      && freshOfferOk(rejectReason(o, today, approved)) && !hasOffer.get(o.id.split("@")[0])) {
      // Compte seulement les offres réellement insérées (ON CONFLICT DO NOTHING : un rechargement n'en crée aucune).
      offers += Number(offer.run(`releve:${o.id}`, configId, o.condition, o.seller, o.platform ?? null, o.price, o.mandatoryFees, o.shipping, o.grade ?? null, o.url,
        o.stock === "rupture" ? 0 : 1, o.observedAt, o.stock, o.observedAt, o.currency, o.conditions ?? null, o.variantLabel ?? null, o.ramGb ?? null).changes);
    }
  }
  for (const [k, at] of latestKey) {
    const [configId, condition, platform, seller, grade, url] = k.split("\u0001");
    superseded += Number(retire.run(configId, condition, platform, seller, grade, url, at).changes);
  }
  if (retired.size) {
    const hide = db.prepare("UPDATE offers SET available=0 WHERE url=? AND julianday(checked_at)<=julianday(?) AND available=1 AND source IN ('manuel','releve-manuel')");
    for (const [url, cutoff] of retired) superseded += Number(hide.run(url, new Date(cutoff).toISOString()).changes);
  }
  return { observations, offers, skipped, superseded };
}

if (process.argv[1]?.endsWith("charger.ts")) {
  void import("../../src/lib/db").then(({ openDb }) => {
    const r = loadObservationsIntoDb(openDb(), process.cwd());
    console.log(`Relevés chargés : ${r.observations} ; offres récentes créées : ${r.offers} ; ignorés : ${r.skipped} ; offres retirées par un relevé plus récent : ${r.superseded}`);
  });
}
