// Audit de pertinence : 27 profils d'origine + profils exigeants (P29 et suivants), mode normal.
// Pour chaque choix : profil technique complet (8 critères), faiblesses marquées, gamme prouvée, et contrôle
// « un point fort ne masque pas une faiblesse générale » : chaque N°1 est comparé, critère par critère, aux autres
// candidats admissibles du même budget. Outil LOCAL, lecture seule, jamais importé par le site.
// Usage : npx tsx scripts/diagnostic/audit-exigeant.ts --catalogue=candidats.json --date=ISO --sortie=x.md [--json=x.json]
import fs from "node:fs";
import { admissibleEntries, datedEntries, quality, rangeEvidence, rangeMode, topChoices, verifyEntries, type Answers, type CandidateModel, type Choice, type Priority } from "../../src/lib/engine";
import { explainChoices } from "../../src/lib/explain";
import { AUDIT, auditAnswers } from "./audit27";

export const EXIGEANTS: { id: string; q: string; note: string }[] = [
  { id: "P29", q: "budget=1500&usage=intensif&usages=photo,video&prio=photo,video,autonomie", note: "premium Android, photo › vidéo › autonomie, 1 500 €" },
  { id: "P30", q: "budget=1000&usage=intensif&usages=jeux&prio=jeux,fluidite,autonomie", note: "joueur exigeant, 1 000 €" },
  { id: "P31", q: "budget=700&usages=photo&prio=autonomie,photo", note: "autonomie › photo, 700 €" },
  { id: "P32", q: "budget=2000&usage=intensif&usages=photo,video&prio=photo,video,ecran&os=any", note: "meilleur photophone, ouvert, 2 000 €" },
  { id: "P33", q: "budget=600&usages=photo,video&prio=photo,video", note: "photo › vidéo, 600 €" },
  { id: "P34", q: "budget=300&usage=intensif&usages=jeux&prio=autonomie,jeux", note: "autonomie › jeu, 300 €" },
  { id: "P35", q: "budget=1300&usage=intensif&usages=photo&prio=autonomie,photo,video&os=ios", note: "iPhone, autonomie › photo › vidéo, 1 300 €" },
  { id: "P36", q: "budget=900&usage=intensif&usages=travail&prio=longevite,photo,fluidite", note: "longévité › photo › fluidité, 900 €" },
  { id: "P37", q: "budget=1100&usages=video&prio=video,autonomie,fluidite&taille=compact", note: "vidéo › autonomie › fluidité, compact, 1 100 €" },
  { id: "P38", q: "budget=450&usages=photo&prio=photo,autonomie,fluidite", note: "photo › autonomie › fluidité, 450 €" },
];

const CRIT: Priority[] = ["photo", "video", "autonomie", "fluidite", "jeux", "ecran", "longevite", "resistance"];
const SHORT: Record<string, string> = { photo: "pho", video: "vid", autonomie: "aut", fluidite: "flu", jeux: "jeu", ecran: "écr", longevite: "lon", resistance: "rés" };
const WEAK = 0.25;

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const today = new Date(arg("date") ?? new Date().toISOString());
const models = (JSON.parse(fs.readFileSync(arg("catalogue")!, "utf8")) as { models: CandidateModel[] }).models;
const f2 = (v: number | null) => (v === null ? "?" : v.toFixed(2));
const eur = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(".", ","));

type Prof = Partial<Record<Priority, number | null>>;
function profileOf(e: { model: CandidateModel; config: { ram_gb?: number | null }; total?: number | null }, a: Answers): Prof {
  const p: Prof = {};
  for (const c of CRIT) p[c] = quality(c, { model: e.model, config: { ram_gb: e.config.ram_gb ?? null } as never, total: e.total ?? null }, a, today).value;
  return p;
}
/** Moyenne des critères généraux connus (photo, vidéo, autonomie, fluidité, écran). */
const general = (p: Prof) => { const v = (["photo", "video", "autonomie", "fluidite", "ecran"] as Priority[]).map((c) => p[c]).filter((x): x is number => x !== null && x !== undefined); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };

const rows: string[] = [];
const issues: { id: string; kind: string; text: string }[] = [];
const all = [...AUDIT.map((p) => ({ id: p.id, q: p.q, note: p.note })), ...EXIGEANTS];
const json: unknown[] = [];
for (const prof of all) {
  const a = auditAnswers(prof.q);
  const podium = topChoices(a, models, today);
  const pool = [...admissibleEntries(a, models, today), ...verifyEntries(a, models, today), ...datedEntries(a, models, today)];
  const poolIds = new Set(pool.map((e) => e.model.id));
  let ex: ReturnType<typeof explainChoices> | null = null;
  try { ex = podium.length ? explainChoices(podium, a, today) : null; } catch (err) { issues.push({ id: prof.id, kind: "explication", text: `explainChoices a échoué : ${(err as Error).message}` }); }
  const cells = podium.map((c: Choice, i) => {
    const p = profileOf(c, a);
    const weak = CRIT.filter((k) => k !== "resistance" && k !== "jeux" && p[k] !== null && p[k]! < WEAK);
    const lvl = rangeEvidence(c.model, today).level;
    const amount = c.kind === "date" && c.dated ? c.dated.amount : c.total ?? c.shown;
    const nature = c.kind === "date" ? "daté" : c.total === null ? "frais ?" : "confirmé";
    return { i, c, p, weak, lvl, amount, nature };
  });
  // Contrôles
  for (const x of cells) {
    if (x.amount > a.budget + 0.01 && x.nature === "confirmé") issues.push({ id: prof.id, kind: "budget", text: `${x.c.model.name} ${eur(x.amount)} € > ${a.budget} €` });
    const prios = a.priorities.filter((p) => p !== "prix" && p !== "une_main");
    const weakOnPrio = prios.filter((p) => x.weak.includes(p));
    if (weakOnPrio.length) issues.push({ id: prof.id, kind: "faiblesse-priorite", text: `N°${x.i + 1} ${x.c.model.name} faible sur une priorité demandée (${weakOnPrio.join(", ")})` });
    else if (x.weak.length && x.i === 0) issues.push({ id: prof.id, kind: "faiblesse-generale", text: `N°1 ${x.c.model.name} faible hors priorités (${x.weak.map((k) => `${k} ${f2(x.p[k]!)}`).join(", ")})` });
  }
  if (a.budget >= 900 && cells.length && cells[0].lvl !== "haut" && rangeMode(a) !== "eco") issues.push({ id: prof.id, kind: "gamme", text: `N°1 ${cells[0].c.model.name} : gamme ${cells[0].lvl} pour un budget de ${a.budget} €` });
  // Masquage : un autre candidat du budget domine-t-il le N°1 sur les priorités tout en ayant un profil général bien meilleur ?
  if (cells.length) {
    const first = cells[0];
    const g1 = general(first.p);
    const prios = a.priorities.filter((p) => p !== "prix" && p !== "une_main");
    const seen = new Set<string>();
    for (const e of pool) {
      if (seen.has(e.model.id) || e.model.id === first.c.model.id) continue;
      seen.add(e.model.id);
      const p = profileOf(e, a);
      const g = general(p);
      if (g1 === null || g === null) continue;
      const priosOk = prios.every((k) => (p[k] ?? 0) >= (first.p[k] ?? 0) - 0.03);
      if (priosOk && g - g1 >= 0.15) {
        issues.push({ id: prof.id, kind: "masquage", text: `${e.model.name} (${eur(e.total)} €) égale le N°1 ${first.c.model.name} sur ${prios.join("/")} avec un profil général bien meilleur (${f2(g)} contre ${f2(g1)})` });
        break;
      }
    }
  }
  rows.push(`| ${prof.id} | ${prof.note} | ${cells.length ? cells.map((x) => `${x.i + 1}. ${x.c.model.name} · ${x.c.config.storage_gb} Go · ${eur(x.amount)} € (${x.nature}) · gamme ${x.lvl} · ${CRIT.map((k) => `${SHORT[k]} ${f2(x.p[k] ?? null)}`).join(" ")}${x.weak.length ? ` · **faible : ${x.weak.join(", ")}**` : ""}`).join("<br>") : "aucun choix"} | ${poolIds.size} |`);
  json.push({ id: prof.id, q: prof.q, podium: cells.map((x) => ({ id: x.c.model.id, gb: x.c.config.storage_gb, amount: x.amount, nature: x.nature, range: x.lvl, profile: x.p, weak: x.weak, seller: x.c.offer.seller })), explanations: ex?.items?.map((it: { lead?: string }) => it.lead ?? null) ?? [] });
}
const out = [
  `# Audit de pertinence · ${all.length} profils (${today.toISOString().slice(0, 16)}Z)`, "",
  `Catalogue : \`${arg("catalogue")}\`. Critères notés de 0 à 1 (? = inconnu). « Faible » : note < ${WEAK} sur photo, vidéo, autonomie, fluidité, écran ou longévité.`, "",
  "| Profil | Demande | Podium · notes par critère | Modèles admissibles |", "|---|---|---|---|", ...rows, "",
  `## Contrôles (${issues.length})`, "", ...issues.map((x) => `- **${x.id}** · ${x.kind} · ${x.text}`), "",
];
if (arg("sortie")) fs.writeFileSync(arg("sortie")!, out.join("\n"));
if (arg("json")) fs.writeFileSync(arg("json")!, JSON.stringify({ issues, profiles: json }, null, 1));
const byKind = issues.reduce<Record<string, number>>((m, x) => ((m[x.kind] = (m[x.kind] ?? 0) + 1), m), {});
console.log(`${all.length} profils ; contrôles : ${JSON.stringify(byKind)}`);
