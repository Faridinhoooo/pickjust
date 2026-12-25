/** Consumer local: no network, publishing, history write or registry write.
 * Run authority and catalog must be supplied by an independent trusted verifier, NEVER from artifact contents.
 * This module intentionally has no workflow entrypoint or promotion path.
 */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { approvedOfficialSources, bindBase, officialObservationVariant, type KnownCatalog } from "./official-artifact";
import { approvedIds, checkObservation, type Store } from "./lib";
import { PROTECTED_OFFER_SOURCES } from "../last-valid";
import { freshness, observedTotal, rejectReason, type PriceObservation, type PriceSource } from "../../src/lib/dated-prices";
import { freshOfferOk } from "./charger";
import { lastKnownPrice } from "../../src/lib/last-known-price";

const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const same = (a: unknown,b: unknown): boolean => canonical(a)===canonical(b);
function canonical(v: unknown): string {
  if (Array.isArray(v)) return "["+v.map(canonical).join(",")+"]";
  if (v !== null && typeof v === "object") return "{"+Object.entries(v).sort(([a],[b])=>a.localeCompare(b)).map(([k,x])=>JSON.stringify(k)+":"+canonical(x)).join(",")+"}";
  return JSON.stringify(v) ?? "undefined";
}
const fail = (why: string): never => { throw new Error("Lot refusé : "+why); };
const iso = (s: unknown): s is string => typeof s === "string" && Number.isFinite(Date.parse(s)) && new Date(s).toISOString()===s;
const inside = (s: unknown,a: string,b: string): s is string => iso(s) && s>=a && s<=b;
const count = (n: unknown): n is number => typeof n==="number" && Number.isSafeInteger(n) && n>=0;
const record = (v: unknown): Record<string,unknown> => {
  if (!v || typeof v!=="object" || Array.isArray(v)) return fail("objet JSON invalide");
  return v as Record<string,unknown>;
};
const keys = (v: Record<string,unknown>, allowed: string[]) => {
  if (Object.keys(v).sort().join("|")!==[...allowed].sort().join("|")) fail("champs inattendus ou manquants");
};
const money = (n: unknown) => typeof n==="number" && Number.isFinite(n) && n>=0 && n<10000 && Math.abs(100*n-Math.round(100*n))<1e-6;
type Base = ReturnType<typeof bindBase>;
/** Trusted record independently obtained from GitHub Actions, pinned workflow and artifact download digest.
 * A checksum proves integrity, not origin. Until verified by a read-only connector, no proposal.
 */
export interface VerifiedRun {
  repository: string; workflowPath: string; branch: string; conclusion: string; runId: string; attempt: string;
  headSha: string; createdAt: string; completedAt: string; manifestSha256: string;
  /** Caller proves verified artifact retrieval from this exact successful run (not manually uploaded). */
  verifiedOrigin: true;
}
export interface Context {
  now: Date; base: Base; currentMain: string; known: KnownCatalog; sources: PriceSource[];
  register: Store; run: VerifiedRun;
}
const fields = ["id","modelId","storageGb","condition","seller","platform","url","country","currency","price",
  "shipping","mandatoryFees","stock","offerType","conditions","observedAt","importedAt","method","sourceId","proof",
  "variantCheck","variantLabel","grade","ramGb"];
const approvedGrades = ["Reconditionné par Apple (programme officiel, sans grade esthétique publié)","Reconditionné Premium par Samsung (grade esthétique non publié sur la page)"];

function observationCoverage(rows: PriceObservation[], ctx: Context) {
  const approved=approvedIds(ctx.sources);
  const out=new Map<string,ReturnType<typeof lastKnownPrice>>();
  for (const model of ctx.known.models) {
    const own=rows.filter(o=>o.modelId===model && ctx.known.configs.has(`${o.modelId}-${o.storageGb}`));
    out.set(model,lastKnownPrice(own,ctx.now,approved));
  }
  return out;
}
/** Strict append-only guard, including the complete original record (all properties). */
export function assertAppendOnly(before: Store, after: Store, accepted: PriceObservation[]) {
  if (!same({...before,observations:[]},{...after,observations:[]}) || after.observations.length!==before.observations.length+accepted.length ||
      !same(after.observations.slice(0,before.observations.length),before.observations) ||
      !same(after.observations.slice(before.observations.length),accepted)) fail("registre initial modifié, supprimé ou ajout non autorisé");
  const ids=new Set<string>();
  for (const o of after.observations) {
    if(ids.has(o.id)) fail("identifiant du registre en double");
    ids.add(o.id);
  }
}
export function proposeOfficialArtifact(manifestText: string, observationsText: string, ctx: Context) {
  const r=ctx.run, now=ctx.now.toISOString();
  if (r.verifiedOrigin!==true || r.repository!=="Faridinhoooo/pickjust" || r.workflowPath!==".github/workflows/actualisation.yml" ||
      r.branch!=="main" || r.conclusion!=="success" || !/^[1-9]\d{0,19}$/.test(r.runId) || !/^[1-9]\d{0,4}$/.test(r.attempt) ||
      r.headSha!==ctx.base.commit || ctx.currentMain!==ctx.base.commit || !inside(r.createdAt,"2000-01-01T00:00:00.000Z",now) ||
      !inside(r.completedAt,r.createdAt,now) || sha(manifestText)!==r.manifestSha256)
    fail("provenance GitHub, conclusion, empreinte ou tête main non confirmée ; obtenir un nouveau lot");
  if (manifestText.length>200000 || observationsText.length>10000000) fail("lot trop volumineux");
  const m=record(JSON.parse(manifestText));
  keys(m,["schema","state","runId","attempt","base","window","verificationRun","baseline","sources","files","history"]);
  if(m.schema!=="guidephone-official-price-artifact/v1" || m.state!=="review_required" || m.runId!==r.runId ||
    m.attempt!==r.attempt || !same(m.base,ctx.base) || !same(m.history,{state:"omitted",reason:"partial_official_sources_only"}))
    fail("manifeste incompatible : commit, identité, historique ou état différent");
  const w=record(m.window);
  keys(w,["startedAt","finishedAt"]);
  if (!inside(w.startedAt,r.createdAt,r.completedAt) || !inside(w.finishedAt,w.startedAt,r.completedAt) ||
      Date.parse(w.finishedAt)-Date.parse(w.startedAt)>864e5 || Date.parse(now)-Date.parse(w.finishedAt)>48*3600e3)
    return fail("fenêtre de collecte invalide ou lot trop ancien ; relancer");
  const start=w.startedAt,end=w.finishedAt;
  const known={models:ctx.known.models.size,configs:ctx.known.configs.size,sha256:sha(JSON.stringify({models:[...ctx.known.models].sort(),configs:[...ctx.known.configs].sort()}))};
  if(!same(m.baseline,known)) fail("catalogue indépendant différent du catalogue de collecte");
  const f=record(m.files); keys(f,["observations.json"]);
  const payload=record(JSON.parse(observationsText)); keys(payload,["observations"]);
  if (!Array.isArray(payload.observations) || !same(f["observations.json"],{sha256:sha(observationsText),count:payload.observations.length}))
    return fail("empreinte ou nombre de relevés différent");
  const incoming=payload.observations as PriceObservation[];
  const bySource=record(m.sources); keys(bySource,[...PROTECTED_OFFER_SOURCES]);
  const approved=new Set(approvedOfficialSources(ctx.sources));
  const runIds=new Set<unknown>();
  const entries = new Map<string,{id:number; startedAt:string; finishedAt:string}>();
  for(const id of PROTECTED_OFFER_SOURCES) {
    const e=record(bySource[id]);
    keys(e,["status","seen","accepted","duplicates","totalKnown","omissions",...(e.run===undefined?[]:["run"])]);
    const omitted=record(e.omissions);
    const counts=[e.seen,e.accepted,e.duplicates,e.totalKnown,...Object.values(omitted)];
    if(!counts.every(count)) return fail("compteurs de source invalides");
    const rows=incoming.filter(o=>o?.sourceId===id);
    if(e.seen!==Number(e.accepted)+Number(e.duplicates)+Object.values(omitted).reduce<number>((a,x)=>a+Number(x),0) ||
       e.accepted!==rows.length || e.totalKnown!==rows.filter(o=>observedTotal(o)!==null).length)
      fail("comptabilité des observations / omissions incohérente");
    if(!approved.has(id)) {
      if(e.status!=="non_approuvee" || rows.length || e.duplicates!==0) fail("source non approuvée");
      continue;
    }
    // Fail closed on partial success; never treat failure/absence as a successful refresh.
    if(e.status!=="ok") fail("source approuvée en échec ou absente : "+id);
    const run=record(e.run); keys(run,["id","startedAt","finishedAt"]);
    if(!count(run.id) || !run.id || runIds.has(run.id) || !inside(run.startedAt,start,end) || !inside(run.finishedAt,run.startedAt,end))
      return fail("exécution de source invalide");
    runIds.add(run.id); entries.set(id,{id:run.id,startedAt:run.startedAt,finishedAt:run.finishedAt});
  }
  if(incoming.length && (!count(m.verificationRun) || !m.verificationRun || runIds.has(m.verificationRun))) fail("contrôle des pages vendeurs absent");
  // An unsuccessful or empty collector is not a new successful pricing publication.
  const prior=new Map<string,PriceObservation>();
  for(const o of ctx.register.observations) {
    if(prior.has(o.id)) fail("registre de départ en double");
    prior.set(o.id,o);
  }
  const peers=ctx.register.observations.filter(o=>approvedIds(ctx.sources).has(o.sourceId) && o.variantCheck==="ok" &&
    o.country==="FR" && o.currency==="EUR" && o.stock==="en_stock" && o.offerType==="comptant" && !o.conditions &&
    iso(o.observedAt) && o.observedAt<=end && money(o.price) && o.price>0);
  const adds:PriceObservation[]=[]; let duplicates=0;
  const incomingIds=new Set<string>();
  for (const o of incoming) {
    keys(record(o),fields);
    const run=entries.get(o.sourceId);
    if(!run || !inside(o.observedAt,run.startedAt,run.finishedAt) || o.importedAt!==end || freshness(o.observedAt,ctx.now)!=="actuel" ||
      o.stock!=="en_stock" || o.method!=="collecteur" || o.variantCheck!=="ok" || o.country!=="FR" || o.currency!=="EUR" ||
      !["neuf","reconditionne"].includes(o.condition) || o.offerType!=="comptant" || o.conditions!==null ||
      !money(o.price) || o.price<=0 || !(o.shipping===null||money(o.shipping)) || !(o.mandatoryFees===null||money(o.mandatoryFees)) ||
      !(o.ramGb===null||(Number.isInteger(o.ramGb)&&o.ramGb!>0&&o.ramGb!<=128)) ||
      !(o.grade===null || approvedGrades.includes(o.grade!)) || typeof o.id!=="string" ||
      !/^[a-zA-Z0-9._:/-]+@\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(o.id) ||
      typeof o.modelId!=="string" || !/^[a-z0-9-]+$/.test(o.modelId) || !Number.isInteger(o.storageGb) ||
      !officialObservationVariant(o,ctx.known)) return fail("relevé non conforme (variante, vendeur, date, prix ou URL)");
    const proof=o.proof?.match(/^Relevé natif ([a-z-]+) ; import SQLite n°(\d+), vérification page n°(\d+) à (\S+) ; capacité et stock confirmés\.$/);
    if(!proof||proof[1]!==o.sourceId||Number(proof[2])!==run.id||Number(proof[3])!==m.verificationRun||
       !inside(proof[4],run.finishedAt,end)) fail("preuve de vérification non cohérente");
    const check=checkObservation(o,{sources:ctx.sources,knownModels:ctx.known.models,knownConfigs:ctx.known.configs,now:ctx.now,peers});
    if(!check.ok||check.errors.length||check.pending.length||!freshOfferOk(rejectReason(o,ctx.now,approved))) fail("contrôle métier / montant aberrant");
    if(incomingIds.has(o.id)) fail("identifiant répété dans le lot");
    incomingIds.add(o.id);
    const old=prior.get(o.id);
    if(old) {
      if(!same(old,o)) fail("conflit d'identifiant immuable");
      duplicates++; continue;
    }
    adds.push(o);
  }
  const candidate={...ctx.register,observations:[...ctx.register.observations,...adds]};
  assertAppendOnly(ctx.register,candidate,adds);
  const before=observationCoverage(ctx.register.observations,ctx),after=observationCoverage(candidate.observations,ctx);
  for(const [model,old] of before) if(old&&!after.get(model)) fail("montant documenté perdu");
  return {candidate,added:adds,duplicates,state:adds.length?"review_required":"noop",sources:m.sources,
    coverage:{before:[...before.values()].filter(Boolean).length,after:[...after.values()].filter(Boolean).length},
    run:{id:r.runId,attempt:r.attempt,base:r.headSha,sha256:sha(manifestText)}};
}

/** Local artifact output only. Reads the exact git checkout; requires independently verified current main.
 * No generated file is written into the repo; returns candidate bytes for a later reviewed data-only PR.
 */
export function proposeFromCheckout(root:string,manifestText:string,observationsText:string,authority:Omit<Context,"base"|"register"|"sources">) {
  const git=(...args:string[])=>execFileSync("git",args,{cwd:root,encoding:"utf8"}).trim();
  if(git("status","--porcelain","--untracked-files=no")) fail("checkout modifié");
  const base=bindBase(root,authority.currentMain);
  const reg=path.join(root,"data/sources/releves-prix.json"),sources=path.join(root,"data/sources/sources-prix.json");
  const original=fs.readFileSync(reg,"utf8");
  const result=proposeOfficialArtifact(manifestText,observationsText,{...authority,base,register:JSON.parse(original),sources:JSON.parse(fs.readFileSync(sources,"utf8")).sources});
  if(!same(bindBase(root,authority.currentMain),base)||git("status","--porcelain","--untracked-files=no")) fail("checkout modifié pendant la vérification");
  const files:Record<string,string> = result.added.length?{"data/sources/releves-prix.json":appendRegistryBytes(original,result.added)}:{};
  return {...result,files};
}

/** Preserve every original byte, inserting only rows and the required comma before the array closing bracket.
 * Parse and compare before emitting (reject ambiguous or unforeseen formats).
 */
export function appendRegistryBytes(original:string, added:PriceObservation[]): string {
  const before=JSON.parse(original) as Store;
  if(!added.length) return original;
  const matches=[...original.matchAll(/^\s*"observations"\s*:\s*\[/gm)];
  if(matches.length!==1) return fail("format du registre ambigu");
  let nesting=1, inString=false,escaped=false,close=-1;
  for(let i=matches[0].index!+matches[0][0].length;i<original.length;i++){
    const c=original[i];
    if(inString){if(escaped)escaped=false;else if(c==="\\")escaped=true;else if(c==='"')inString=false;continue;}
    if(c==='"'){inString=true;continue;}
    if(c==="[")nesting++;
    if(c==="]"&&--nesting===0){close=i;break;}
  }
  if(close<0) return fail("fermeture du registre absente");
  // Move past trailing whitespace, not past the last existing element.
  let at=close;while(at>0&&/\s/.test(original[at-1]))at--;
  const insert=(before.observations.length?",":"") + "\n"+added.map(o=>"  "+JSON.stringify(o)).join(",\n");
  const text=original.slice(0,at)+insert+original.slice(at);
  assertAppendOnly(before,JSON.parse(text),added);
  return text;

}

/** Separate staged/live observation contract. Snapshots must be produced by independent builds/probes,
 * not by the candidate generator. Use the same evaluation instant, separating time-driven expiry.
 */
export interface PublicAmount {modelId:string; storageGb:number; condition:string; sourceId:string; seller:string;
  url:string|null; price:number; shipping:number|null; mandatoryFees:number|null; observedAt:string;
  stock:"en_stock"|"rupture"|"inconnu"; status:"actuel"|"date"|"historique"}
export interface PublicSnapshot {commit:string; at:string; models:string[]; amounts:PublicAmount[]}
export function guardPublicProjection(live:PublicSnapshot,staged:PublicSnapshot,expected:{liveCommit:string;candidateCommit:string;mainNow:string;added:PriceObservation[]}) {
  if(live.commit!==expected.liveCommit || staged.commit!==expected.candidateCommit || expected.mainNow!==expected.liveCommit ||
     live.at!==staged.at || !iso(live.at) || !same([...live.models].sort(),[...staged.models].sort()))
    fail("versions, catalogue ou horaire des projections non comparables");
  const key=(a:PublicAmount)=>canonical([a.modelId,a.storageGb,a.condition,a.sourceId,a.seller,a.url]);
  const valid=(a:PublicAmount)=>live.models.includes(a.modelId)&&Number.isInteger(a.storageGb)&&a.storageGb>0&&money(a.price)&&a.price>0&&iso(a.observedAt)&&a.observedAt<=live.at &&
    (a.shipping===null||money(a.shipping))&&(a.mandatoryFees===null||money(a.mandatoryFees)) &&
    (["actuel","date","historique"].includes(a.status)) &&
    (a.status!=="actuel"||a.stock==="en_stock"&&freshness(a.observedAt,new Date(live.at))==="actuel"&&typeof a.url==="string"&&a.url.startsWith("https://")) &&
    (a.status!=="date"||(freshness(a.observedAt,new Date(live.at))==="date"&&a.shipping!==null&&a.mandatoryFees!==null));
  if(!live.amounts.every(valid)||!staged.amounts.every(valid)) fail("projection prix/stock/date invalide");
  const matched=(p:PublicAmount,o:PriceObservation)=>p.modelId===o.modelId&&p.storageGb===o.storageGb&&p.condition===o.condition&&p.sourceId===o.sourceId&&p.seller===o.seller&&
    p.price===o.price&&p.shipping===o.shipping&&p.mandatoryFees===o.mandatoryFees&&p.observedAt===o.observedAt&&p.stock===o.stock&&
    (p.url===o.url||(p.url===null&&p.status!=="actuel"));
  for(const old of live.amounts) {
    if(staged.amounts.some(p=>same(p,old))) continue;
    if(!staged.amounts.some(p=>key(p)===key(old)&&expected.added.some(o=>matched(p,o)))) fail("montant, lien ou stock public existant perdu/modifié sans nouveau constat");
  }
  for(const p of staged.amounts) if(!live.amounts.some(o=>same(o,p)) && !expected.added.some(o=>matched(p,o))) fail("montant public inattendu");
  return {state:"review_required",countBefore:new Set(live.amounts.map(a=>a.modelId)).size,countAfter:new Set(staged.amounts.map(a=>a.modelId)).size};
}

/** Independent PR diff gate. Only a single versioned file may differ, with the exact append-only bytes. */
export function guardProposedDiff(files: Readonly<Record<string,string>>, original:string, added:PriceObservation[]) {
  const expected=added.length?{"data/sources/releves-prix.json":appendRegistryBytes(original,added)}:{};
  if(!same(files,expected)) fail("diff non exclusivement tarifaire ou différent du lot approuvé");
}
