/**
 * Artefact de preuve des boutiques officielles : lecture seule de la base éphémère,
 * jamais d'écriture du registre ni de publication. Les prix non vérifiables restent
 * absents du lot (jamais redatés). Le consommateur doit encore valider le lot et le build.
 */
import type { DatabaseSync } from "node:sqlite";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { PROTECTED_OFFER_SOURCES } from "../last-valid";
import { approvedIds, checkObservation, readSources, readStore } from "./lib";
import { freshness, observedTotal, rejectReason, type PriceObservation, type PriceSource } from "../../src/lib/dated-prices";
import { freshOfferOk } from "./charger";
import { slugify } from "../../src/lib/text";

/** Exact first scheduled invocation of the approved pilot; no dispatch or replay. */
export function assertOfficialSchedule(env: Record<string, string | undefined>, schedule: unknown) {
  if (env.GITHUB_ACTIONS !== "true" || env.GITHUB_EVENT_NAME !== "schedule" ||
      env.GITHUB_REF !== "refs/heads/main" || env.GITHUB_REPOSITORY !== "Faridinhoooo/pickjust" ||
      env.GITHUB_RUN_ATTEMPT !== "1" || schedule !== "17 5 * * *") {
    throw new Error("Seule la première exécution planifiée du pilote officiel est admise");
  }
}

export type OfficialSource = typeof PROTECTED_OFFER_SOURCES[number];
const OFFICIAL: Record<OfficialSource, { run: string; brand: string; seller: string; platform: string }> = {
  "apple-store-fr": { run: "Apple Store FR (neuf)", brand: "apple", seller: "Apple", platform: "apple.com/fr" },
  "apple-refurb-fr": { run: "Apple reconditionné FR", brand: "apple", seller: "Apple", platform: "Apple Store – produits reconditionnés" },
  "samsung-fr": { run: "Samsung Shop FR", brand: "samsung", seller: "Samsung", platform: "samsung.com/fr" },
  "google-store-fr": { run: "Google Store FR", brand: "google", seller: "Google", platform: "store.google.com/fr" },
};
export const isOfficialSource = (id: string): id is OfficialSource => (PROTECTED_OFFER_SOURCES as readonly string[]).includes(id);
export function approvedOfficialSources(sources: PriceSource[]): OfficialSource[] {
  return PROTECTED_OFFER_SOURCES.filter((id) => {
    const matches = sources.filter((s) => s.id === id);
    return matches.length === 1 && matches[0].kind === "boutique_officielle" && matches[0].reuse === "approuvee";
  });
}
const ISO = (s: unknown): s is string => typeof s === "string" && Number.isFinite(Date.parse(s)) && new Date(s).toISOString() === s;
function inWindow(s: unknown, from: string, to: string): s is string {
  return ISO(s) && s >= from && s <= to;
}

export interface KnownCatalog { models: Set<string>; configs: Set<string> }
export function captureKnownCatalog(db: DatabaseSync): KnownCatalog {
  const models = db.prepare("SELECT id FROM models WHERE is_test=0").all() as { id: string }[];
  const configs = db.prepare("SELECT c.id,c.model_id,c.storage_gb FROM configs c JOIN models m ON m.id=c.model_id WHERE m.is_test=0 AND c.storage_gb>0").all() as {id: string; model_id: string; storage_gb: number}[];
  return { models: new Set(models.map((x) => x.id)), configs: new Set(configs.filter((c) => Number.isInteger(c.storage_gb) && c.id === `${c.model_id}-${c.storage_gb}`).map((x) => x.id)) };
}

function capacityInPath(s: string, gb: number) {
  const values = new Set([...s.matchAll(/(?:^|[-_/])(\d+)-?(gb|go|tb|to)(?=$|[-_/])/gi)]
    .map((m) => Number(m[1]) * (/^t/i.test(m[2]) ? 1024 : 1)));
  return values.size === 1 && values.has(gb);
}
function exactSamsungCode(u: URL): string | null {
  const query = u.searchParams.get("modelCode");
  const suffix = u.pathname.match(/-(sm[-0-9a-z]+?)\/?$/i)?.[1];
  const code = query ?? suffix;
  return code && /^SM-[0-9A-Z]{5,24}$/i.test(code) ? code.toUpperCase() : null;
}
/** Un lien générique ou non autorisé ne suffit jamais à constituer une preuve de variante.
 * modelCode et hl=fr sont les seuls paramètres publics connus, pas de jeton ou redirection.
 */
export function officialUrlAllowed(source: OfficialSource, url: unknown): boolean {
  if (typeof url !== "string" || /\s/.test(url) || url.length > 1024) return false;
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" || u.username || u.password || u.port || u.hash) return false;
    const keys = [...u.searchParams.keys()];
    if (new Set(keys).size !== keys.length) return false;
    const p = decodeURIComponent(u.pathname).toLowerCase();
    if (source === "apple-refurb-fr") return ["www.apple.com", "apple.com"].includes(u.hostname) && !keys.length && /^\/fr\/shop\/product\/[a-z0-9]+\/a\/iphone[-a-z0-9é]+\/?$/.test(p);
    if (source === "apple-store-fr") return ["www.apple.com", "apple.com"].includes(u.hostname) && !keys.length && /^\/fr\/shop\/buy-iphone\/iphone-[a-z0-9-]+\/?$/.test(p);
    if (source === "samsung-fr") return ["www.samsung.com", "samsung.com"].includes(u.hostname) && keys.every((k) => k === "modelCode") && /^\/fr\/smartphones\/galaxy-[a-z0-9/-]+\/?$/.test(p) && exactSamsungCode(u) !== null;
    return u.hostname === "store.google.com" && keys.every((k) => k === "hl" && u.searchParams.get(k) === "fr") && /^\/fr\/product\/pixel_[a-z0-9_]+\/?$/.test(p);
  } catch { return false; }
}

/**
 * Le contrôle commercial du site cherche le prix et la capacité dans le HTML en général.
 * Pour un constat durable, ce n'est pas suffisant (une page peut proposer d'autres
 * coloris, variantes ou « indisponible »). Exiger une offre JSON-LD de produit par SKU,
 * prix EUR exact et explicitement InStock ; sans cette preuve, ne pas exporter.
 */
export function strictOfficialPageEvidence(html: string, r: { source: string; id: string; url: string; price: number; condition: string }): boolean {
  if (!isOfficialSource(r.source) || !officialUrlAllowed(r.source, r.url) || (r.source !== "samsung-fr" && r.source !== "apple-refurb-fr")) return false;
  const code = r.source === "samsung-fr" ? exactSamsungCode(new URL(r.url)) : r.id.slice("apple-refurb-fr:".length);
  if (!code) return false;
  const expected = code.toUpperCase();
  const matches: Record<string, unknown>[] = [];
  const typeIs = (x: unknown, name: string) => (Array.isArray(x) ? x : [x]).some((v) => v === name || v === "https://schema.org/" + name || v === "http://schema.org/" + name);
  const walk = (x: unknown, depth = 0): void => {
    if (depth > 8 || !x || typeof x !== "object") return;
    if (Array.isArray(x)) { x.forEach((v) => walk(v, depth + 1)); return; }
    const p = x as Record<string, unknown>;
    if (typeIs(p["@type"], "Product")) {
      const sku = typeof p.sku === "string" ? p.sku.toUpperCase() : null;
      const mpn = typeof p.mpn === "string" ? p.mpn.toUpperCase() : null;
      if ((sku === expected || mpn === expected) && (!sku || sku === expected) && (!mpn || mpn === expected)) matches.push(p);
    }
    // N'inspecter que les produits de premier niveau ou le graphe structuré,
    // pas la chaîne libre de produits associés, avis, ou recommandations.
    if (p["@graph"]) walk(p["@graph"], depth + 1);
  };
  for (const tag of html.matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi)) {
    try { walk(JSON.parse(tag[1])); } catch { /* JSON non lisible : aucune preuve tirée du texte libre */ }
  }
  if (!matches.length) return false;
  return matches.every((p) => {
    const offers = Array.isArray(p.offers) ? p.offers : [p.offers];
    return offers.length > 0 && offers.every((raw) => {
      if (!raw || typeof raw !== "object") return false;
      const o = raw as Record<string, unknown>;
      if (!typeIs(o["@type"], "Offer") || o.priceCurrency !== "EUR" || !typeIs(o.availability, "InStock")) return false;
      const price = typeof o.price === "number" ? o.price : typeof o.price === "string" && /^\d+(?:[.,]\d{1,2})?$/.test(o.price) ? Number(o.price.replace(",", ".")) : NaN;
      if (!finiteMoney(price) || Math.round(price * 100) !== Math.round(r.price * 100)) return false;
      const condition = o.itemCondition ?? p.itemCondition;
      if (condition && !typeIs(condition, r.condition === "reconditionne" ? "RefurbishedCondition" : "NewCondition")) return false;
      // Si la fiche indique une adresse commerciale, celle-ci doit rester la fiche demandée,
      // à une barre oblique près ; un renvoi vers un autre produit ne vaut pas preuve.
      if (typeof o.url === "string") {
        try {
          const u = new URL(o.url, r.url);
          const target = new URL(r.url);
          if (u.origin !== target.origin || u.pathname.replace(/\/$/,"") !== target.pathname.replace(/\/$/,"") || u.search !== target.search || u.hash) return false;
        } catch { return false; }
      }
      return true;
    });
  });
}

type Run = { id: number; source: string; started_at: string; finished_at: string | null; status: string };
type Row = {
  id: string; source: OfficialSource; config_id: string; model_id: string | null; storage_gb: number | null;
  brand_id: string | null; model_test: number | null; condition: string; seller: string; platform: string | null;
  price: number; mandatory_fees: number | null; shipping: number | null; grade: string | null; url: string;
  available: number; checked_at: string; is_test: number; market: string; stock: string; capacity_status: string;
  variant_check: string | null; variant_checked_at: string | null; is_demo: number; currency: string;
  price_conditions: string | null; variant_label: string | null; ram_gb: number | null;
};
type Entry = { status: "ok" | "absent" | "echec" | "non_approuvee" | "ambigu"; run?: { id: number; startedAt: string; finishedAt: string }; seen: number; accepted: number; duplicates: number; totalKnown: number; omissions: Record<string, number> };
export interface Evidence { observations: PriceObservation[]; sources: Record<OfficialSource, Entry>; window: { startedAt: string; finishedAt: string }; verificationRun: number | null; }
function finiteMoney(n: unknown, nullable = false): boolean {
  return (nullable && n === null) || (typeof n === "number" && Number.isFinite(n) && n >= 0 && n < 10000 && Math.abs(n * 100 - Math.round(n * 100)) < 1e-6);
}
const count = (e: Entry, key: string) => { e.omissions[key] = (e.omissions[key] ?? 0) + 1; };
function publicVariant(r: Pick<Row, "source" | "url" | "model_id" | "storage_gb" | "condition" | "id" | "variant_label">, baseline: KnownCatalog): boolean {
  if (!officialUrlAllowed(r.source, r.url) || !r.model_id || !r.storage_gb) return false;
  const u = new URL(r.url);
  const p = decodeURIComponent(u.pathname).toLowerCase();
  if (r.source === "apple-refurb-fr") {
    const sku = p.match(/^\/fr\/shop\/product\/([a-z0-9]+)\/a\//)?.[1];
    const label = r.model_id.replace(/^apple-/, "");
    return r.condition === "reconditionne" && !!sku && r.id.toLowerCase() === `apple-refurb-fr:${sku}/a` &&
      new RegExp(`/${label}-[0-9]+`, "i").test(p) && capacityInPath(p, r.storage_gb) && p.includes("reconditionné");
  }
  if (r.source === "apple-store-fr") {
    // Le lien de famille actuel ne sélectionne ni modèle Pro/Max ni capacité : ne pas exporter.
    return false;
  }
  if (r.source === "samsung-fr") {
    const code = exactSamsungCode(u);
    // Un code Icecat seul, même avec une capacité connue dans le catalogue, reste trop
    // ambigu ici : on retient uniquement les liens qui nomment la capacité vendue.
    const leaf = p.split("/").filter(Boolean).pop() ?? "";
    const label = r.model_id.replace(/^samsung-/, "");
    const exact = [...baseline.models].filter((m) => m.startsWith("samsung-"))
      .map((m) => m.replace(/^samsung-/, "")).filter((l) => leaf === l || leaf.startsWith(l + "-"))
      .sort((a,b) => b.length - a.length)[0];
    const tail = leaf.slice(label.length + 1);
    const wrongVariant = /^(?:ultra|plus|fe|pro|max|5g|4g|edge|lite)(?:-|$)/.test(tail);
    const rawLeaf = r.url.split("/").filter(Boolean).pop() ?? r.url;
    return !!code && r.variant_label === `Code ${code}` && exact === label && !wrongVariant &&
      capacityInPath(leaf, r.storage_gb) && r.id === "samsung-fr:" + slugify(rawLeaf);
  }
  // Le collecteur Google actuel lit seulement des « à partir de » sans capacité.
  return false;
}
/** Réutilise les règles de variante exacte côté consommateur, indépendamment du manifeste. */
export function officialObservationVariant(o: PriceObservation, baseline: KnownCatalog): boolean {
  if (!isOfficialSource(o.sourceId) || !baseline.models.has(o.modelId) || !baseline.configs.has(`${o.modelId}-${o.storageGb}`)) return false;
  const rule = OFFICIAL[o.sourceId];
  return o.seller === rule.seller && o.platform === rule.platform && o.modelId.startsWith(rule.brand + "-") &&
    o.id.endsWith("@" + o.observedAt) && publicVariant({ source:o.sourceId, url:o.url, model_id:o.modelId,
      storage_gb:o.storageGb, condition:o.condition, id:o.id.slice(0,-o.observedAt.length-1),
      variant_label:o.variantLabel ?? null }, baseline);
}
function identity(o: PriceObservation): string {
  // Seul le constat est immuable ; date de préparation du lot et libellé de preuve ne le sont pas.
  return JSON.stringify([o.id,o.modelId,o.storageGb,o.condition,o.seller,o.platform ?? null,o.url,o.country,o.currency,o.price,o.shipping,o.mandatoryFees,o.stock,o.offerType,o.conditions ?? null,o.observedAt,o.sourceId,o.method,o.variantCheck,o.grade ?? null,o.variantLabel ?? null,o.ramGb ?? null]);
}

export function buildOfficialEvidence(db: DatabaseSync, baseline: KnownCatalog, sources: PriceSource[], prior: PriceObservation[], startedAt: string, finishedAt: string): Evidence {
  if (!ISO(startedAt) || !ISO(finishedAt) || startedAt > finishedAt || Date.parse(finishedAt) - Date.parse(startedAt) > 24 * 3600e3) throw new Error("Fenêtre de collecte invalide");
  const now = new Date(finishedAt);
  const approved = new Set(approvedOfficialSources(sources));
  const historyApproved = approvedIds(sources);
  const peers = prior.filter((p) => historyApproved.has(p.sourceId) && p.variantCheck === "ok" && p.country === "FR" && p.currency === "EUR" && p.stock === "en_stock" && p.offerType === "comptant" && !p.conditions && ISO(p.observedAt) && p.observedAt <= finishedAt && finiteMoney(p.price) && p.price > 0);
  const prev = new Map<string, PriceObservation>();
  for (const p of prior) {
    if (prev.has(p.id)) throw new Error("Identifiant en doublon dans le registre de référence");
    prev.set(p.id, p);
  }
  const runs = db.prepare("SELECT id,source,started_at,finished_at,status FROM import_runs WHERE started_at>=? AND started_at<=? ORDER BY id").all(startedAt, finishedAt) as unknown as Run[];
  const validRun = (r: Run) => r.status === "ok" && inWindow(r.started_at, startedAt, finishedAt) && inWindow(r.finished_at, r.started_at, finishedAt);
  const verificationRuns = runs.filter((r) => r.source === "Contrôle des pages vendeurs");
  const verification = verificationRuns.length === 1 && validRun(verificationRuns[0]) ? verificationRuns[0] : null;
  const result = {} as Record<OfficialSource, Entry>;
  const observations: PriceObservation[] = [];
  for (const id of PROTECTED_OFFER_SOURCES) {
    const rule = OFFICIAL[id];
    const matched = runs.filter((r) => r.source === rule.run);
    const run = matched.length === 1 && validRun(matched[0]) ? matched[0] : null;
    const e: Entry = { status: !approved.has(id) ? "non_approuvee" : matched.length > 1 ? "ambigu" : run ? "ok" : matched.length ? "echec" : "absent", seen: 0, accepted: 0, duplicates: 0, totalKnown: 0, omissions: {} };
    result[id] = e;
    if (run) e.run = { id: run.id, startedAt: run.started_at, finishedAt: run.finished_at! };
    const rows = db.prepare(`SELECT o.id,o.source,o.config_id,c.model_id,c.storage_gb,m.brand_id,m.is_test AS model_test,o.condition,o.seller,o.platform,
      o.price,o.mandatory_fees,o.shipping,o.grade,o.url,o.available,o.checked_at,o.is_test,o.market,o.stock,o.capacity_status,
      o.variant_check,o.variant_checked_at,o.is_demo,o.currency,o.price_conditions,o.variant_label,o.ram_gb
      FROM offers o LEFT JOIN configs c ON c.id=o.config_id LEFT JOIN models m ON m.id=c.model_id WHERE o.source=? ORDER BY o.id`).all(id) as unknown as Row[];
    for (const r of rows) {
      e.seen++;
      if (e.status !== "ok" || !run) { count(e, "source_non_validee"); continue; }
      if (!inWindow(r.checked_at, run.started_at, run.finished_at!) || freshness(r.checked_at, now) !== "actuel") { count(e, "releve_hors_execution"); continue; }
      if (r.available !== 1 || r.stock !== "en_stock" || r.is_test !== 0 || r.is_demo !== 0) { count(e, "stock_ou_disponibilite_non_confirmes"); continue; }
      if (r.market !== "FR" || r.currency !== "EUR" || r.price_conditions !== null) { count(e, "marche_devise_ou_condition"); continue; }
      if (r.seller !== rule.seller || r.platform !== rule.platform || r.brand_id !== rule.brand || r.model_test !== 0 || !r.id.startsWith(id + ":") || !/^[a-zA-Z0-9._:/-]{1,200}$/.test(r.id)) { count(e, "provenance_non_exacte"); continue; }
      if (r.model_id === null || !/^[a-z0-9-]+$/.test(r.model_id) || r.storage_gb === null || !Number.isInteger(r.storage_gb) || r.storage_gb <= 0 || r.capacity_status !== "confirmee" ||
          r.config_id !== `${r.model_id}-${r.storage_gb}` || !baseline.models.has(r.model_id) || !baseline.configs.has(r.config_id)) { count(e, "modele_ou_capacite_non_reference"); continue; }
      if (!verification || verification.started_at < run.finished_at! || r.variant_check !== "ok" || !inWindow(r.variant_checked_at, verification.started_at, verification.finished_at!) || r.variant_checked_at < r.checked_at) { count(e, "variante_non_controlee"); continue; }
      if (!officialUrlAllowed(id, r.url) || !publicVariant(r, baseline)) { count(e, "lien_non_exact_ou_non_autorise"); continue; }
      if (r.condition !== "neuf" && r.condition !== "reconditionne") { count(e, "etat_non_confirme"); continue; }
      if (!finiteMoney(r.price) || r.price <= 0 || !finiteMoney(r.mandatory_fees, true) || !finiteMoney(r.shipping, true) ||
          (r.ram_gb !== null && (!Number.isFinite(r.ram_gb) || r.ram_gb <= 0 || r.ram_gb > 128))) { count(e, "montant_frais_ou_variante_invalides"); continue; }
      if (r.grade !== null && !["Reconditionné par Apple (programme officiel, sans grade esthétique publié)", "Reconditionné Premium par Samsung (grade esthétique non publié sur la page)"].includes(r.grade)) { count(e, "grade_non_confirme"); continue; }
      const o: PriceObservation = {
        id: r.id + "@" + r.checked_at, modelId: r.model_id, storageGb: r.storage_gb, condition: r.condition,
        seller: r.seller, platform: r.platform, url: r.url, country: "FR", currency: "EUR", price: r.price,
        shipping: r.shipping, mandatoryFees: r.mandatory_fees, stock: "en_stock", offerType: "comptant",
        conditions: null, observedAt: r.checked_at, importedAt: finishedAt, method: "collecteur", sourceId: id,
        proof: `Relevé natif ${id} ; import SQLite n°${run.id}, vérification page n°${verification.id} à ${r.variant_checked_at} ; capacité et stock confirmés.`,
        variantCheck: "ok", variantLabel: id === "samsung-fr" ? r.variant_label : null, grade: r.grade, ramGb: r.ram_gb,
      };
      const old = prev.get(o.id);
      if (old && identity(old) !== identity(o)) throw new Error("Conflit de constat sur un identifiant immuable");
      const check = checkObservation(o, { sources, knownModels: baseline.models, knownConfigs: baseline.configs, now, peers });
      if (!check.ok || check.errors.length || check.pending.length || !freshOfferOk(rejectReason(o, now, approved))) { count(e, "controle_registre_ou_prix_aberrant"); continue; }
      if (old) { e.duplicates++; continue; }
      prev.set(o.id, o);
      observations.push(o); e.accepted++;
      if (observedTotal(o) !== null) e.totalKnown++;
    }
  }
  return { observations, sources: result, window: { startedAt, finishedAt }, verificationRun: verification?.id ?? null };
}

const SOURCE_FILES = [
  "data/sources/releves-prix.json", "data/sources/sources-prix.json", "data/sources/price-history.json",
  "data/sources/shipping-policies.json", "data/sources/specs.json", "data/sources/editorial-models.json",
  "data/sources/fr-inventory.json", "data/sources/catalog-proofs.json", "data/sources/brands.json",
  "data/sources/brand-policy.json", "data/sources/capacites-verifiees.json",
] as const;
const hash = (bytes: Buffer | string) => createHash("sha256").update(bytes).digest("hex");
export function bindBase(root: string, expectedCommit: string) {
  if (!/^[0-9a-f]{40}$/.test(expectedCommit)) throw new Error("SHA de commit absent ou invalide");
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
  if (git("rev-parse", "HEAD") !== expectedCommit) throw new Error("Le commit de collecte n'est pas celui annoncé");
  const blobs = Object.fromEntries(SOURCE_FILES.map((f) => {
    const gitBlob = git("rev-parse", `HEAD:${f}`);
    const bytes = fs.readFileSync(path.join(root, f));
    // Calcul Git en lecture seule : une modification de fichier rend l'artefact invalide.
    const actual = createHash("sha1").update(`blob ${bytes.length}\0`).update(bytes).digest("hex");
    if (actual !== gitBlob) throw new Error("Un fichier de référence a changé");
    return [f, { gitBlob, sha256: hash(bytes) }];
  }));
  return { commit: expectedCommit, tree: git("rev-parse", "HEAD^{tree}"), blobs };
}

/** Écriture exclusivement dans une nouvelle sous-arborescence du RUNNER_TEMP, hors dépôt. */
export function writeOfficialArtifact(root: string, runnerTemp: string, runId: string, attempt: string, expectedCommit: string, db: DatabaseSync, baseline: KnownCatalog, startedAt: string, finishedAt: string) {
  if (!/^[1-9]\d{0,19}$/.test(runId) || !/^[1-9]\d{0,4}$/.test(attempt) || !runnerTemp) throw new Error("Métadonnées GitHub non valides");
  const base = bindBase(root, expectedCommit);
  const temp = fs.realpathSync(runnerTemp), repo = fs.realpathSync(root);
  if (temp === repo || temp.startsWith(repo + path.sep)) throw new Error("Les artefacts doivent rester hors dépôt");
  const read = readStore(path.join(root, "data/sources/releves-prix.json"));
  const sources = readSources(path.join(root, "data/sources/sources-prix.json"));
  const e = buildOfficialEvidence(db, baseline, sources, read.observations, startedAt, finishedAt);
  const text = JSON.stringify({ observations: e.observations }, null, 2) + "\n";
  const manifest = {
    schema: "guidephone-official-price-artifact/v1", state: "review_required",
    runId, attempt, base, window: e.window, verificationRun: e.verificationRun,
    baseline: { models: baseline.models.size, configs: baseline.configs.size,
      sha256: hash(JSON.stringify({ models: [...baseline.models].sort(), configs: [...baseline.configs].sort() })) }, sources: e.sources,
    files: { "observations.json": { sha256: hash(text), count: e.observations.length } },
    // Le lot officiel n'est pas l'ensemble des offres concurrentes. Le minimum historique global
    // serait biaisé si on le recalculait sur ce sous-ensemble ; aucun fichier historique n'est proposé.
    history: { state: "omitted", reason: "partial_official_sources_only" },
  };
  const out = path.join(temp, `guidephone-official-${runId}-${attempt}`);
  fs.mkdirSync(out); // refus si le lot existe déjà : aucune réécriture
  fs.writeFileSync(path.join(out, "observations.json"), text, { flag: "wx" });
  fs.writeFileSync(path.join(out, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", { flag: "wx" });
  // Un nouveau contrôle en lecture seule empêche la livraison d'un registre de référence modifié.
  bindBase(root, expectedCommit);
  return { out, manifest };
}
