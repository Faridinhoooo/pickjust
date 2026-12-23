/**
 * Rapprochement prudent d'intitulés de vendeurs (« Smartphone MOTOROLA G56 5G 256Go Bleu ») avec le catalogue publié.
 * Aucun rapprochement deviné : un intitulé ambigu (4G/5G non précisé alors que les deux existent, lot avec accessoire,
 * capacité absente, plusieurs modèles possibles) est marqué « ambigu » et part en revue humaine.
 *
 * Usage : CATALOG_DB=… npx tsx scripts/prix/rapprocher.ts entree.json sortie.json
 *   entree.json : [{ "t": "intitulé", ...autres champs conservés }]
 *   sortie.json : mêmes objets + { modelId, storageGb, condition, ambigu: string | null }
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export interface CatalogName { id: string; name: string; brand: string }
export interface Match { modelId: string | null; storageGb: number | null; condition: "neuf" | "reconditionne" | "occasion"; ambigu: string | null }

const COLORS = /\b(noir|bleu|blanc|vert|rose|rouge|gris|violet|jaune|or|argent|orange|mauve|graphite|lavande|navy|corail|sable|beige|creme|crème|titane|naturel|sideral|sidéral|minuit|lumiere|lumière|stellaire|absolu|black|white|blue|green|silver|gold|grey|gray|pink|purple|cream|ice|onyx|obsidian|porcelain|hazel|mint|lemongrass|frost|glacier|tapestry|pantone|clair|fonce|foncé|nuit|ocean|océan|ciel|aurora|forest|indigo|chocolat|abricot|lilas|aqua|cyan|sauge)\b/g;

export function norm(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\bsmartphone\b|\btelephone\b/g, " ")
    .replace(/\b(s\d{2})fe\b/gi, "$1 fe").replace(/\b(edge|reno)(\d+)/gi, "$1 $2").replace(/(\d)(ultra|pro|plus|lite|fe)\b/gi, "$1 $2").replace(/\+/g, " plus ").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

/** Nom de catalogue → formes acceptées (sans la marque, « moto » facultatif, « 5G » séparé). */
function keys(c: CatalogName): string[] {
  const n = norm(c.name), b = norm(c.brand);
  const out = new Set([n, n.replace(new RegExp(`^${b} `), "")]);
  for (const k of [...out]) {
    out.add(k.replace(/^moto /, "")).add(k.replace(/^galaxy /, "")).add(k.replace(/^redmi /, "redmi "));
    out.add(k.replace(/ 5g$/, ""));
  }
  return [...out].filter((k) => k.length >= 2);
}

export function makeMatcher(catalog: CatalogName[]) {
  const entries = catalog.map((c) => ({ c, ks: keys(c), g5: / 5g$/.test(norm(c.name)) }));
  return function match(title: string): Match {
    const raw = title.toLowerCase();
    const condition: Match["condition"] = /reconditionn/.test(raw) ? "reconditionne" : /occasion/.test(raw) ? "occasion" : "neuf";
    const st = raw.match(/(\d+)\s*(go|to)\b/);
    const storageGb = st ? Number(st[1]) * (st[2] === "to" ? 1024 : 1) : null;
    const t = ` ${norm(title).replace(COLORS, " ").replace(/\b\d+\s*(go|to|mo)\b/g, " ").replace(/\s+/g, " ").trim()} `;
    const has5g = /\b5g\b/.test(t), has4g = /\b4g\b/.test(t);
    // SE est une famille de trois générations, pas une variante unique. La 3e (2022)
    // doit être prouvée par l'année, la génération ou le numéro Apple officiel.
    // https://support.apple.com/fr-fr/108044 (A2595, A2782–A2785).
    const se2022 = entries.find(e => e.c.id === "apple-iphone-se-2022");
    const appleSE = /\biphone se(?:[123])?\b/.test(t);
    const se3Code = /\b(?:a2595|a278[2345])\b/.test(t);
    if (se2022 && (appleSE || (se3Code && /\bapple\b/.test(t)))) {
      const noMatch = (ambigu: string): Match => ({ modelId: null, storageGb, condition, ambigu });
      const namedOtherPhone = /\biphone (?!se(?:[123])?\b)(?:\d+|air|duo|x[rs]?|11|12|13|14|15|16|17|18)\b/.test(t);
      if (namedOtherPhone || /\b(?:coque|housse|etui|protection|film|verre|ecran|chargeur|cable|accessoire|pack|lot|pieces|piece|vitre)\b/.test(t) || / \+ /.test(raw))
        return noMatch("accessoire, lot ou plusieurs modèles possibles");
      const wrongGeneration = /\b(?:2016|2020|a1723|a1662|a1724|a2275|a2298|a2296)\b/.test(t)
        || /\bse ?[12]\b|\b(?:1re|1ere|1st|2e|2eme|2nd) (?:generation|gen)\b|\bgen(?:eration)? [12]\b/.test(t);
      if (wrongGeneration || (has4g && !has5g)) return noMatch("génération ou réseau iPhone SE contradictoire");
      const se3 = /\b2022\b|\bse ?3\b|\b(?:3e|3eme|3rd) (?:generation|gen)\b|\bgen(?:eration)? 3\b/.test(t) || se3Code;
      if (!se3) return noMatch("génération iPhone SE non prouvée");
      const capacities = [...raw.matchAll(/(\d+)\s*(go|to)\b/g)].map(m => Number(m[1]) * (m[2] === "to" ? 1024 : 1));
      if (!storageGb) return noMatch("capacité absente");
      if (![64,128,256].includes(storageGb) || new Set(capacities).size !== 1) return noMatch("capacité iPhone SE incompatible ou ambiguë");
      return { modelId: se2022.c.id, storageGb, condition, ambigu: null };
    }
    const brandOk = (c: CatalogName) => t.includes(` ${norm(c.brand)} `) || (c.brand === "REDMI" && t.includes(" xiaomi ")) || (c.brand === "POCO" && t.includes(" xiaomi ")) || t.includes(" iphone ") && c.brand === "Apple";
    // Meilleur nom : le plus long contenu dans l'intitulé, suivi d'une fin de mot (évite « s25 » dans « s25 ultra »).
    let best: { c: CatalogName; len: number; g5: boolean }[] = [];
    for (const e of entries) {
      if (!brandOk(e.c)) continue;
      for (const k of e.ks) {
        const i = t.indexOf(` ${k} `);
        if (i < 0) continue;
        // Le mot suivant ne doit pas prolonger le nom (pro, max, plus, ultra, fe, lite, neo, fusion, power, mini, play, s, 5g est permis).
        const next = t.slice(i + k.length + 2).split(" ")[0];
        if (/^(pro|max|plus|ultra|fe|lite|neo|fusion|power|mini|play|edge|duo|fold\d*|flip\d*|x|s|t|c|a|r|e|v)$/.test(next)) continue;
        const len = k.length;
        if (!best.length || len > best[0].len) best = [{ c: e.c, len, g5: e.g5 }];
        else if (len === best[0].len && !best.some((b) => b.c.id === e.c.id)) best.push({ c: e.c, len, g5: e.g5 });
      }
    }
    let ambigu: string | null = null;
    if (/\bpack\b| \+ /.test(` ${raw} `)) ambigu = "lot avec accessoire (prix non comparable)";
    if (!best.length) return { modelId: null, storageGb, condition, ambigu: ambigu ?? "aucun modèle du catalogue" };
    if (best.length > 1) {
      // Même nom en 4G et en 5G : l'intitulé doit le préciser.
      const g = best.filter((b) => (has5g ? b.g5 : has4g ? !b.g5 : false));
      if (g.length === 1) best = g;
      else return { modelId: null, storageGb, condition, ambigu: ambigu ?? `plusieurs modèles possibles (${best.map((b) => b.c.id).join(", ")})` };
    }
    const m = best[0];
    // Variante 5G nommée à part dans le catalogue : un intitulé « 4G » ne peut pas être la version 5G, et inversement.
    const twin = entries.find((e) => e.c.id !== m.c.id && (norm(e.c.name) === `${norm(m.c.name)} 5g` || `${norm(e.c.name)} 5g` === norm(m.c.name)));
    if (twin && !has5g && !has4g) ambigu = ambigu ?? "4G ou 5G non précisé";
    if (twin && has5g && !m.g5) return { modelId: twin.c.id, storageGb, condition, ambigu: storageGb ? ambigu : ambigu ?? "capacité absente" };
    if (twin && has4g && m.g5) return { modelId: twin.c.id, storageGb, condition, ambigu: storageGb ? ambigu : ambigu ?? "capacité absente" };
    if (!storageGb) ambigu = ambigu ?? "capacité absente";
    return { modelId: m.c.id, storageGb, condition, ambigu };
  };
}

export function catalogNames(dbPath: string): CatalogName[] {
  const db = new DatabaseSync(dbPath, { readOnly: true });
  return db.prepare("SELECT m.id, m.name, b.name AS brand FROM models m JOIN brands b ON b.id = m.brand_id").all() as unknown as CatalogName[];
}

if (process.argv[1]?.endsWith("rapprocher.ts")) {
  const [inp, outp] = process.argv.slice(2);
  const match = makeMatcher(catalogNames(process.env.CATALOG_DB ?? path.join(process.cwd(), "data", "catalog.db")));
  const rows = JSON.parse(fs.readFileSync(inp, "utf8")) as { t: string }[];
  const res = rows.map((r) => ({ ...r, ...match(r.t) }));
  fs.writeFileSync(outp, JSON.stringify(res, null, 1));
  const ok = res.filter((r) => r.modelId && !r.ambigu).length;
  console.log(`Intitulés : ${res.length} · rapprochés sans ambiguïté : ${ok} · ambigus : ${res.filter((r) => r.modelId && r.ambigu).length} · hors catalogue : ${res.filter((r) => !r.modelId).length}`);
}
