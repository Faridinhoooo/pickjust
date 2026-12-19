/**
 * Contrôle périodique (tous les 20 jours) des prix relevés à la main, que les flux automatiques ne renouvellent pas.
 *
 * Le contrôle ne publie RIEN : il liste les relevés manuels de sources approuvées dont le dernier constat a 20 jours
 * ou plus (à revérifier sur la fiche) et ceux qui ont dépassé 30 jours (plus affichés comme prix daté). Une personne relit
 * chaque fiche, saisit les nouveaux constats dans un CSV, puis les publie elle-même après vérification :
 *   npx tsx scripts/prix/import-csv.ts lot.csv            (prévisualisation, contrôles automatiques)
 *   npx tsx scripts/prix/import-csv.ts lot.csv --valider  (validation humaine explicite)
 * puis commit avec le numéro de version augmenté (AGENTS.md). Les sources en attente restent dans la file locale.
 *
 * Exécuté chaque jour par .github/workflows/controle-prix.yml : sans état ni commit, le contrôle n'a lieu que les jours
 * où le nombre de jours écoulés depuis le 1er janvier 1970 est un multiple de 20 (un jour sur 20, régulièrement).
 *
 * Usage : npx tsx scripts/prix/controle-periodique.ts [--date=ISO] [--sortie=rapport.md] [--si-echu]
 */
import fs from "node:fs";
import path from "node:path";
import { ageDays, DATED_RULES, type PriceObservation } from "../../src/lib/dated-prices";
import { approvedIds, arg, flag, readSources, readStore } from "./lib";

export const CONTROL_EVERY_DAYS = 20;

/** Jour de contrôle : un jour sur CONTROL_EVERY_DAYS, calculé sur la date UTC (aucun état à conserver). */
export function isControlDay(today: Date, every = CONTROL_EVERY_DAYS): boolean {
  return Math.floor(today.getTime() / 864e5) % every === 0;
}

export interface ControlItem { modelId: string; storageGb: number; condition: string; seller: string; sourceId: string; url: string; price: number; observedAt: string; age: number; state: "a_reverifier" | "hors_delai" }

/** Dernier constat de chaque offre manuelle approuvée (modèle, capacité, état, vendeur, adresse), s'il a vieilli. */
export function controlList(observations: PriceObservation[], approved: ReadonlySet<string>, today: Date, every = CONTROL_EVERY_DAYS): ControlItem[] {
  const latest = new Map<string, PriceObservation>();
  for (const o of observations) {
    if (o.method !== "manuel" || !approved.has(o.sourceId)) continue;
    const k = [o.modelId, o.storageGb, o.condition, o.platform ? "" : o.seller.toLowerCase(), o.url].join("\u0001");
    const cur = latest.get(k);
    if (!cur || o.observedAt > cur.observedAt) latest.set(k, o);
  }
  const out: ControlItem[] = [];
  for (const o of latest.values()) {
    const age = ageDays(o.observedAt, today);
    if (age < every) continue;
    out.push({ modelId: o.modelId, storageGb: o.storageGb, condition: o.condition, seller: o.seller, sourceId: o.sourceId, url: o.url, price: o.price, observedAt: o.observedAt, age: Math.floor(age), state: age > DATED_RULES.displayMaxDays ? "hors_delai" : "a_reverifier" });
  }
  return out.sort((a, b) => a.sourceId.localeCompare(b.sourceId) || b.age - a.age || a.modelId.localeCompare(b.modelId));
}

/** Offres saisies à la main dans data/sources/offers-manual.json (déjà publiées) : même règle de 20 jours. */
export function manualOffersToControl(today: Date, file = path.join(process.cwd(), "data", "sources", "offers-manual.json"), every = CONTROL_EVERY_DAYS): ControlItem[] {
  if (!fs.existsSync(file)) return [];
  const list = (JSON.parse(fs.readFileSync(file, "utf8")) as { offers: { modelId: string; storageGb: number; condition: string; seller: string; url: string; price: number; checkedAt: string }[] }).offers;
  return list.flatMap((o) => {
    const age = ageDays(o.checkedAt, today);
    return age < every ? [] : [{ modelId: o.modelId, storageGb: o.storageGb, condition: o.condition, seller: o.seller, sourceId: "offers-manual.json", url: o.url, price: o.price, observedAt: o.checkedAt, age: Math.floor(age), state: age > DATED_RULES.displayMaxDays ? "hors_delai" as const : "a_reverifier" as const }];
  });
}

export function controlReport(items: ControlItem[], today: Date): string {
  const day = today.toISOString().slice(0, 10);
  const lines = [
    `# Contrôle des prix relevés à la main · ${day}`, "",
    `${items.length} offre(s) dont le dernier constat a ${CONTROL_EVERY_DAYS} jours ou plus. Rien n'a été publié ni modifié.`, "",
    "Pour chaque ligne : ouvrir la fiche, vérifier capacité, état, vendeur, stock et total (livraison comprise), saisir le constat",
    "daté dans un CSV (docs/modele-releves-prix.csv), prévisualiser avec `npx tsx scripts/prix/import-csv.ts lot.csv`, puis",
    "valider soi-même avec `--valider` et publier par un commit qui augmente la version. Une fiche introuvable ou en rupture",
    "se note aussi : l'ancien prix cesse alors d'être affiché.", "",
  ];
  if (!items.length) return lines.concat("Aucune offre à revérifier.").join("\n") + "\n";
  lines.push("| Source | Modèle | Capacité | État | Vendeur | Dernier prix | Constaté le | Âge | Statut | Fiche |", "|---|---|---|---|---|---|---|---|---|---|");
  for (const x of items) {
    lines.push(`| ${x.sourceId} | ${x.modelId} | ${x.storageGb} Go | ${x.condition} | ${x.seller} | ${x.price.toFixed(2).replace(".", ",")} € | ${x.observedAt.slice(0, 10)} | ${x.age} j | ${x.state === "hors_delai" ? "plus affiché (> 30 j)" : "à revérifier"} | ${x.url} |`);
  }
  return lines.join("\n") + "\n";
}

if (/controle-periodique\.ts$/.test(process.argv[1] ?? "")) {
  const today = new Date(arg("date") ?? new Date().toISOString());
  const due = isControlDay(today);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `due=${due || !flag("si-echu") ? 1 : 0}\n`);
  if (flag("si-echu") && !due) {
    console.log(`Pas de contrôle aujourd'hui (un jour sur ${CONTROL_EVERY_DAYS}).`);
  } else {
    const items = [...controlList(readStore().observations, approvedIds(readSources()), today), ...manualOffersToControl(today)];
    const report = controlReport(items, today);
    const file = arg("sortie");
    if (file) fs.writeFileSync(file, report);
    console.log(`${items.length} offre(s) manuelle(s) à revérifier${file ? ` → ${file}` : ""}.`);
  }
}
