/** Native GitHub read-only review pilot. NOT wired to any workflow, cron, PR or deployment.
 * No merchant requests, no external writer, no CLI that can trigger the producer.
 * Production activation must independently approve workflow ID/blob and exact collector commit.
 */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { inflateRawSync } from "node:zlib";
import { independentOfficialCatalog } from "./official-catalog";
import { proposeFromCheckout,guardProposedDiff,type VerifiedRun } from "./official-consumer";
const REPO="Faridinhoooo/pickjust",PREFIX="/repos/"+REPO,WORKFLOW=".github/workflows/actualisation.yml";
const MAX_ZIP=12_000_000,MAX_ENTRY=10_000_000;
const hash=(bytes:string|Buffer)=>createHash("sha256").update(bytes).digest("hex");
const fail=(reason:string):never=>{throw new Error("Pilote refusé : "+reason)};
const id=(x:unknown)=>typeof x==="number"&&Number.isSafeInteger(x)&&x>0?String(x):typeof x==="string"&&/^[1-9]\d{0,14}$/.test(x)?x:null;
const sha=(x:unknown):x is string=>typeof x==="string"&&/^[a-f0-9]{40}$/.test(x);
function date(x:unknown) {if(typeof x!=="string"||!Number.isFinite(Date.parse(x)))return fail("horodatage GitHub invalide");return new Date(x).toISOString();}
function obj(x:unknown):Record<string,unknown> {if(!x||typeof x!=="object"||Array.isArray(x))return fail("réponse GitHub invalide");return x as Record<string,unknown>;}
export interface PilotApproval {
 /** Pinned separately by reviewer, never accepted from the manifest or the run. */
 repositoryId:string;workflowId:string;approvedCommit:string;workflowBlob:string;runId:string;attempt:string;artifactId:string;
}
export interface GitHubReadOnly {json(relativePath:string):Promise<unknown>;archive(relativePath:string):Promise<Buffer>;}
/** Strict fixed-origin transport; only GET, no redirects on metadata, no credentials forwarded to archive host.
 * No calls occur until the approved pilot invokes a method. Never print tokens, signed URLs or response bodies.
 */
export function nativeGitHubReadOnly(token:string,request:typeof fetch=fetch):GitHubReadOnly {
 if(!token.trim())return fail("jeton GitHub Actions lecture seule absent");
 const headers={Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2026-03-10"};
 function allowed(p:string){return new RegExp("^"+PREFIX.replace("/","\\/")+"(?:/git/ref/heads/main|/actions/runs/[1-9]\\d{0,14}(?:/attempts/[1-9]\\d{0,4}|/artifacts\\?per_page=100)?|/actions/workflows/[1-9]\\d{0,14}|/actions/artifacts/[1-9]\\d{0,14}(?:/zip)?)$").test(p);}
 async function get(p:string){if(!allowed(p))return fail("route GitHub non autorisée");
  return request("https://api.github.com"+p,{method:"GET",headers,redirect:"manual",signal:AbortSignal.timeout(30000)});
 }
 async function bounded(r:Response,max:number){if(!r.body||!r.ok)return fail("réponse GitHub HTTP "+r.status);
  const declared=Number(r.headers.get("content-length")??0);if(declared>max)return fail("réponse trop volumineuse");
  const reader=r.body.getReader(), chunks:Buffer[]=[];let total=0;
  try {while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>max)return fail("réponse trop volumineuse");chunks.push(Buffer.from(value));}}
  finally {await reader.cancel().catch(()=>undefined);}
  return Buffer.concat(chunks,total);
 }
 return {
  async json(p) {const r=await get(p);if(r.status!==200)return fail("métadonnées GitHub non accessibles");return JSON.parse((await bounded(r,2_000_000)).toString("utf8"));},
  async archive(p) {
   if(!p.endsWith("/zip"))return fail("archive non autorisée");
   const r=await get(p);if(r.status===200)return bounded(r,MAX_ZIP);
   if(r.status!==302)return fail("archive GitHub indisponible");
   let u:URL;try {u=new URL(r.headers.get("location")??"");}catch{return fail("redirection archive invalide");}
   if(u.protocol!=="https:"||u.username||u.password||u.port||!(/\.blob\.core\.windows\.net$/.test(u.hostname)||/\.actions\.githubusercontent\.com$/.test(u.hostname)))return fail("hôte archive non autorisé");
   const data=await request(u,{method:"GET",redirect:"error",signal:AbortSignal.timeout(30000)});
   return bounded(data,MAX_ZIP);
  }
 };
}
/** Read exactly the two expected JSONs, without extracting anything to disk. Central dir checked,
 * no extra files, encrypted/ZIP64/symlink entries refused, decompression bounded.
 */
export function unpackOfficialZip(bytes:Buffer):{manifestText:string;observationsText:string}{
 if(bytes.length<22||bytes.length>MAX_ZIP)return fail("archive taille invalide");
 const e=bytes.length-22;if(bytes.readUInt32LE(e)!==0x06054b50||bytes.readUInt16LE(e+4)!==0||bytes.readUInt16LE(e+6)!==0||bytes.readUInt16LE(e+8)!==2||bytes.readUInt16LE(e+10)!==2||bytes.readUInt16LE(e+20)!==0)return fail("archive ZIP structure inattendue");
 const central=bytes.readUInt32LE(e+16),size=bytes.readUInt32LE(e+12);if(central+size!==e)return fail("répertoire ZIP incohérent");
 let p=central;const results=new Map<string,string>(),regions:[number,number][]=[];
 for(let i=0;i<2;i++){
  if(p+46>e||bytes.readUInt32LE(p)!==0x02014b50)return fail("entrée ZIP invalide");
  const flags=bytes.readUInt16LE(p+8),method=bytes.readUInt16LE(p+10),compressed=bytes.readUInt32LE(p+20),length=bytes.readUInt32LE(p+24),nameLength=bytes.readUInt16LE(p+28),extra=bytes.readUInt16LE(p+30),comment=bytes.readUInt16LE(p+32),disk=bytes.readUInt16LE(p+34),attr=bytes.readUInt32LE(p+38),offset=bytes.readUInt32LE(p+42);
  if(flags&1||![0,8].includes(method)||disk!==0||length>MAX_ENTRY||compressed>MAX_ZIP||((attr>>>16)&0xf000)===0xa000||p+46+nameLength+extra+comment>e)return fail("entrée ZIP non sûre");
  const name=bytes.subarray(p+46,p+46+nameLength).toString("utf8");
  if(!["manifest.json","observations.json"].includes(name)||results.has(name))return fail("fichier ZIP inattendu ou doublon");
  if(name==="manifest.json"&&length>200000)return fail("manifeste trop volumineux");
  if(offset+30>central||bytes.readUInt32LE(offset)!==0x04034b50||bytes.readUInt16LE(offset+6)!==flags||bytes.readUInt16LE(offset+8)!==method)return fail("en-tête ZIP discordant");
  const localName=bytes.readUInt16LE(offset+26),localExtra=bytes.readUInt16LE(offset+28),start=offset+30+localName+localExtra,finish=start+compressed;
  if(finish>central||bytes.subarray(offset+30,offset+30+localName).toString("utf8")!==name||regions.some(([a,b])=>offset<b&&finish>a))return fail("archive ZIP tronquée ou chevauchante");
  regions.push([offset,finish]);
  const raw=bytes.subarray(start,finish);
  const data=method===0?raw:inflateRawSync(raw,{maxOutputLength:MAX_ENTRY});
  if(data.length!==length)return fail("longueur ZIP incohérente");
  // UTF-8 strict; do not silently replace invalid bytes when hashing the extracted manifest.
  const text=new TextDecoder("utf-8",{fatal:true}).decode(data);
  if(!Buffer.from(text).equals(data))return fail("JSON non UTF-8 exact");
  results.set(name,text);p+=46+nameLength+extra+comment;
 }
 if(p!==e)return fail("répertoire ZIP supplémentaire");
 return {manifestText:results.get("manifest.json")!,observationsText:results.get("observations.json")!};
}
const metaIdentity=(m:Record<string,unknown>)=>{
 const w=obj(m.workflow_run);
 return [m.id,m.name,m.size_in_bytes,m.digest,m.expired,m.created_at,m.updated_at,m.expires_at,w.id,w.repository_id,w.head_repository_id,w.head_branch,w.head_sha];
};
async function mainSha(api:GitHubReadOnly){const m=obj(await api.json(PREFIX+"/git/ref/heads/main"));const o=obj(m.object);if(m.ref!=="refs/heads/main"||o.type!=="commit"||!sha(o.sha))return fail("main native non confirmée");return o.sha;}
/** Uses only native run/attempt/list/artifact metadata and exact digest, never artifact-supplied trust.
 * Re-read metadata after download and branch head again before local proposal.
 */
export async function nativeEvidence(api:GitHubReadOnly,a:PilotApproval,now:Date) {
 if(a.attempt!=="1"||![a.repositoryId,a.workflowId,a.runId,a.attempt,a.artifactId].every(v=>id(v)===v)||!sha(a.approvedCommit)||!sha(a.workflowBlob))return fail("approval exact manquant");
 if(await mainSha(api)!==a.approvedCommit)return fail("main a changé");
 const route=PREFIX+"/actions/runs/"+a.runId;
 const run=obj(await api.json(route)), attempt=obj(await api.json(route+"/attempts/"+a.attempt));
 const workflow=obj(await api.json(PREFIX+"/actions/workflows/"+a.workflowId));
 const matches=(v:Record<string,unknown>)=>id(v.id)===a.runId&&id(v.run_attempt)===a.attempt&&id(v.workflow_id)===a.workflowId&&
  v.head_sha===a.approvedCommit&&v.head_branch==="main"&&v.status==="completed"&&v.conclusion==="success"&&
  v.event==="schedule"&&v.path===WORKFLOW&&id(obj(v.repository).id)===a.repositoryId&&id(obj(v.head_repository).id)===a.repositoryId&&obj(v.repository).full_name===REPO&&obj(v.head_repository).full_name===REPO;
 if(!matches(run)||!matches(attempt)||id(workflow.id)!==a.workflowId||workflow.path!==WORKFLOW||workflow.state!=="active")return fail("exécution native / tentative / workflow non approuvés");
 const createdAt=date(attempt.run_started_at),completedAt=date(attempt.updated_at);
 if(createdAt>completedAt||completedAt>now.toISOString()||Date.parse(now.toISOString())-Date.parse(completedAt)>48*3600e3)return fail("exécution trop ancienne ou horloge incohérente");
 const list=obj(await api.json(route+"/artifacts?per_page=100"));
 if(!Array.isArray(list.artifacts)||list.total_count!==list.artifacts.length||list.artifacts.length>100)return fail("liste des artefacts incomplète");
 const expectedName="guidephone-official-"+a.runId+"-"+a.attempt;
 const matching=list.artifacts.map(obj).filter(x=>x.name===expectedName);
 if(matching.length!==1||id(matching[0].id)!==a.artifactId)return fail("artefact exact absent ou ambigu");
 const artRoute=PREFIX+"/actions/artifacts/"+a.artifactId;
 const art=obj(await api.json(artRoute)),artRun=obj(art.workflow_run);
 if(JSON.stringify(metaIdentity(art))!==JSON.stringify(metaIdentity(matching[0]))||art.expired!==false||art.name!==expectedName||
   id(artRun.id)!==a.runId||id(artRun.repository_id)!==a.repositoryId||id(artRun.head_repository_id)!==a.repositoryId||
   artRun.head_branch!=="main"||artRun.head_sha!==a.approvedCommit||date(art.created_at)<createdAt||date(art.created_at)>completedAt||date(art.expires_at)<=now.toISOString()||
   typeof art.digest!=="string"||!/^sha256:[a-f0-9]{64}$/.test(art.digest)||typeof art.size_in_bytes!=="number"||!Number.isSafeInteger(art.size_in_bytes)||art.size_in_bytes<=0||art.size_in_bytes>MAX_ZIP)return fail("digest ou identité d’artefact invalide");
 const zip=await api.archive(artRoute+"/zip");
 if(zip.length!==art.size_in_bytes||"sha256:"+hash(zip)!==art.digest)return fail("empreinte SHA256 d’archive différente");
 const again=obj(await api.json(artRoute));
 const runAgain=obj(await api.json(route)), attemptAgain=obj(await api.json(route+"/attempts/"+a.attempt));
 if(JSON.stringify(metaIdentity(art))!==JSON.stringify(metaIdentity(again))||!matches(runAgain)||!matches(attemptAgain)||
   date(attemptAgain.run_started_at)!==createdAt||date(attemptAgain.updated_at)!==completedAt||
   await mainSha(api)!==a.approvedCommit)return fail("artefact, tentative ou main modifié pendant le téléchargement");
 const texts=unpackOfficialZip(zip);
 const runProof:VerifiedRun={repository:REPO,workflowPath:WORKFLOW,branch:"main",conclusion:"success",runId:a.runId,attempt:a.attempt,headSha:a.approvedCommit,createdAt,completedAt,manifestSha256:hash(texts.manifestText),verifiedOrigin:true};
 return {...texts,runProof,digest:art.digest,artifactId:a.artifactId};
}
/** A single sealed local output per run/attempt (exclusive creation, never modify repository).
 * Existing identical sealed lot = idempotent; conflicting/incomplete lot = stop for audit.
 */
export function sealLocalProposal(outRoot:string,repoRoot:string,key:string,proof:Record<string,unknown>,files:Readonly<Record<string,string>>) {
 if(!/^guidephone-official-[1-9]\d{0,14}-[1-9]\d{0,4}$/.test(key))return fail("clé de journal invalide");
 const out=fs.realpathSync(outRoot),repo=fs.realpathSync(repoRoot);if(out===repo||out.startsWith(repo+path.sep))return fail("journal doit rester hors dépôt");
 const dir=path.join(out,key), candidate=files["data/sources/releves-prix.json"];
 if(Object.keys(files).some(k=>k!=="data/sources/releves-prix.json"))return fail("diff non tarifaire");
 const record={...proof,candidateSha256:candidate===undefined?null:hash(candidate),state:candidate===undefined?"noop":"review_required"};
 const bytes=JSON.stringify(record,null,2)+"\n";
 try {fs.mkdirSync(dir,{mode:0o700});}catch(e){
  if((e as NodeJS.ErrnoException).code!=="EEXIST")throw e;
  if(fs.lstatSync(dir).isSymbolicLink()||!fs.lstatSync(dir).isDirectory())return fail("journal non sûr");
  const sealed=path.join(dir,"audit.json"), c=path.join(dir,"releves-prix.proposed.json");
  if(!fs.existsSync(sealed)||fs.lstatSync(sealed).isSymbolicLink()||fs.readFileSync(sealed,"utf8")!==bytes||
   (candidate===undefined?fs.existsSync(c):!fs.existsSync(c)||fs.lstatSync(c).isSymbolicLink()||hash(fs.readFileSync(c))!==record.candidateSha256))return fail("lot déjà présent, différent ou incomplet");
  return {state:"duplicate",directory:dir};
 }
 if(candidate!==undefined)fs.writeFileSync(path.join(dir,"releves-prix.proposed.json"),candidate,{flag:"wx",mode:0o600,flush:true});
 fs.writeFileSync(path.join(dir,"audit.json"),bytes,{flag:"wx",mode:0o600,flush:true});
 return {state:record.state,directory:dir};
}
export async function reviewOfficialRun(api:GitHubReadOnly,approval:PilotApproval,root:string,outRoot:string,now:Date) {
 const git=(...args:string[])=>execFileSync("git",args,{cwd:root,encoding:"utf8"}).trim();
 if(git("rev-parse","HEAD")!==approval.approvedCommit||git("status","--porcelain","--untracked-files=no")||git("rev-parse","HEAD:"+WORKFLOW)!==approval.workflowBlob)return fail("checkout/workflow différent de l’approbation");
 const known=independentOfficialCatalog(root);
 const ev=await nativeEvidence(api,approval,now);
 const result=proposeFromCheckout(root,ev.manifestText,ev.observationsText,{now,currentMain:approval.approvedCommit,known,run:ev.runProof});
 const original=fs.readFileSync(path.join(root,"data/sources/releves-prix.json"),"utf8");
 guardProposedDiff(result.files,original,result.added);
 if(await mainSha(api)!==approval.approvedCommit||git("status","--porcelain","--untracked-files=no"))return fail("main ou checkout modifié avant la proposition");
 const proof={schema:"guidephone-native-review/v1",repository:REPO,runId:approval.runId,attempt:approval.attempt,artifactId:approval.artifactId,artifactDigest:ev.digest,manifestDigest:ev.runProof.manifestSha256,base:approval.approvedCommit,workflowBlob:approval.workflowBlob,added:result.added.length,duplicates:result.duplicates,coverage:result.coverage,sources:result.sources};
 return sealLocalProposal(outRoot,root,"guidephone-official-"+approval.runId+"-"+approval.attempt,proof,result.files);
}
