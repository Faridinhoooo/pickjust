/**
 * Veille quotidienne des prix relevés à la main que les flux ne renouvellent pas.
 *
 * Le contrôle ne publie RIEN : il signale dès 48 h les relevés qui vont dépasser
 * la limite actuelle de 72 h. Une personne relit les fiches et valide les nouveaux
 * constats réels via import-csv.ts --valider avant publication. Jamais de report
 * automatique de la date, de prix inventé, ni de prolongation de la fraîcheur.
 * Le dernier montant connu peut rester affiché à titre indicatif, daté, jamais
 * comme prix actuel ou garanti. Cette veille ne revalide aucun relevé.
 *
 * Usage : npx tsx scripts/prix/controle-periodique.ts [--date=ISO] [--sortie=rapport.md] [--resume=resume.md]
 */
import fs from "node:fs";
import path from "node:path";
import { ageDays, DATED_RULES, type PriceObservation } from "../../src/lib/dated-prices";
import { approvedIds, arg, readSources, readStore } from "./lib";

export const CONTROL_EVERY_DAYS = 1;
export const CONTROL_FROM_DAYS = DATED_RULES.verifiedMaxDays - CONTROL_EVERY_DAYS;

/** Jour de contrôle : tous les jours (rejouable sans état). */
export function isControlDay(today: Date, every = CONTROL_EVERY_DAYS): boolean {
  return Math.floor(today.getTime() / 864e5) % every === 0;
}

type ControlRecord = Pick<PriceObservation, "modelId" | "storageGb" | "condition" | "seller" | "platform" | "url" | "price" | "observedAt" | "sourceId" | "method" | "stock" | "shipping" | "mandatoryFees">;
export interface ControlItem {
  modelId: string; storageGb: number; condition: string; seller: string; sourceId: string; url: string; price: number;
  observedAt: string; expiresAt: string; age: number; incomplete: boolean;
  state: "avant_expiration" | "a_reverifier" | "hors_delai";
}

/** Dernier constat de chaque offre approuvée, tous modes confondus : ne pas redemander les relevés déjà remplacés. */
function listDue(records: ControlRecord[], approved: ReadonlySet<string>, today: Date, threshold = CONTROL_FROM_DAYS): ControlItem[] {
  const latest = new Map<string, ControlRecord>();
  for (const o of records) {
    if (!approved.has(o.sourceId) || !Number.isFinite(Date.parse(o.observedAt)) || Date.parse(o.observedAt) > today.getTime()) continue;
    const k = [o.modelId, o.storageGb, o.condition, o.platform ? "" : o.seller.toLowerCase(), o.url].join("\u0001");
    const cur = latest.get(k);
    if (!cur || Date.parse(o.observedAt) > Date.parse(cur.observedAt)) latest.set(k, o);
  }
  const out: ControlItem[] = [];
  for (const o of latest.values()) {
    if (o.method !== "manuel" || o.stock === "rupture") continue;
    const age = ageDays(o.observedAt, today);
    if (age < threshold) continue;
    const state = age <= DATED_RULES.verifiedMaxDays ? "avant_expiration" : age > DATED_RULES.displayMaxDays ? "hors_delai" : "a_reverifier";
    out.push({ modelId: o.modelId, storageGb: o.storageGb, condition: o.condition, seller: o.seller, sourceId: o.sourceId, url: o.url, price: o.price, observedAt: o.observedAt,
      expiresAt: new Date(Date.parse(o.observedAt) + DATED_RULES.verifiedMaxDays * 864e5).toISOString(),
      age: Math.floor(age), incomplete: o.shipping === null || o.mandatoryFees === null, state });
  }
  const priority = { avant_expiration: 0, a_reverifier: 1, hors_delai: 2 };
  return out.sort((a, b) => priority[a.state] - priority[b.state] || (a.state === "avant_expiration" ? a.expiresAt.localeCompare(b.expiresAt) : b.expiresAt.localeCompare(a.expiresAt)) || a.sourceId.localeCompare(b.sourceId) || a.modelId.localeCompare(b.modelId));
}

export function controlList(observations: PriceObservation[], approved: ReadonlySet<string>, today: Date, threshold = CONTROL_FROM_DAYS, legacy: ControlRecord[] = []): ControlItem[] {
  return listDue([...observations, ...legacy], approved, today, threshold);
}

/** Anciennes offres manuelles déjà publiées. Seule leur source identifiée (Electro Dépôt) est autorisée ici. */
export function legacyManualRecords(file = path.join(process.cwd(), "data", "sources", "offers-manual.json")): ControlRecord[] {
  if (!fs.existsSync(file)) return [];
  const list = (JSON.parse(fs.readFileSync(file, "utf8")) as { offers: (Omit<ControlRecord, "sourceId" | "method" | "observedAt"> & { checkedAt: string })[] }).offers;
  return list.filter(o => o.seller.trim().toLowerCase() === "electro dépôt").map(o => ({ ...o, sourceId: "manuel-electro-depot", method: "manuel", observedAt: o.checkedAt }));
}

export function controlReport(items: ControlItem[], today: Date, maxRows?: number): string {
  const day = today.toISOString().slice(0, 10);
  const counts = { avant_expiration: 0, a_reverifier: 0, hors_delai: 0 };
  for (const item of items) counts[item.state]++;
  const lines = [
    `# Contrôle des prix relevés à la main · ${day}`, "",
    `${items.length} offre(s) à revérifier : ${counts.avant_expiration} avant expiration, ${counts.a_reverifier} expirée(s), ${counts.hors_delai} hors délai de classement daté. Rien n'a été publié ni modifié.`, "",
    "Vérifier en priorité les relevés qui approchent de 72 h. Les dates ci-dessous sont les dates réelles de constat et d'échéance, en UTC.", "",
    "Pour chaque ligne : ouvrir la fiche, vérifier capacité, état, vendeur, stock et total (livraison comprise), saisir le constat",
    "daté dans un CSV (docs/modele-releves-prix.csv), prévisualiser avec `npx tsx scripts/prix/import-csv.ts lot.csv`, puis",
    "valider soi-même avec `--valider` et publier par un commit qui augmente la version. Une fiche introuvable ou en rupture",
    "se note aussi : aucun ancien montant ne doit être traité comme une offre actuelle. Un accès bloqué ne doit jamais être contourné.", "",
    "Le dernier montant connu peut rester affiché à titre indicatif, daté et à vérifier, jusqu'à remplacement ; ce contrôle ne le revalide pas.", "",
  ];
  if (!items.length) return lines.concat("Aucune offre à revérifier.").join("\n") + "\n";
  const label = { avant_expiration: "à renouveler avant 72 h", a_reverifier: "expiré (> 72 h)", hors_delai: "hors délai (> 30 j)" };
  const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/[\r\n]/g, " ");
  lines.push("| Source | Modèle | Capacité | État | Vendeur | Prix hors frais | Frais | Constat (UTC) | Échéance (UTC) | Statut | Fiche |", "|---|---|---|---|---|---|---|---|---|---|---|");
  let shown = 0;
  let length = lines.join("\n").length;
  for (const x of items) {
    const row = `| ${cell(x.sourceId)} | ${cell(x.modelId)} | ${x.storageGb} Go | ${cell(x.condition)} | ${cell(x.seller)} | ${x.price.toFixed(2).replace(".", ",")} € | ${x.incomplete ? "inconnus" : "connus"} | ${x.observedAt} | ${x.expiresAt} | ${label[x.state]} | ${cell(x.url)} |`;
    // Le ticket GitHub est limité à ~65 536 caractères. Le rapport complet reste dans l'artefact.
    if (maxRows !== undefined && (shown >= maxRows || length + row.length > 50000)) break;
    lines.push(row);
    length += row.length + 1;
    shown++;
  }
  if (shown < items.length) lines.push("", `Les ${items.length - shown} autres lignes sont dans le rapport complet de cette exécution.`);
  return lines.join("\n") + "\n";
}

if (/controle-periodique\.ts$/.test(process.argv[1] ?? "")) {
  const today = new Date(arg("date") ?? new Date().toISOString());
  const items = controlList(readStore().observations, approvedIds(readSources()), today, CONTROL_FROM_DAYS, legacyManualRecords());
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `due=${items.length ? 1 : 0}\n`);
  const file = arg("sortie");
  if (file) fs.writeFileSync(file, controlReport(items, today));
  const summary = arg("resume");
  if (summary) fs.writeFileSync(summary, controlReport(items, today, 60));
  console.log(`${items.length} offre(s) manuelle(s) à revérifier${file ? ` → ${file}` : ""}`);
}
