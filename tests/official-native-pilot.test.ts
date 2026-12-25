import {describe,it,expect,vi,afterEach} from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {createHash} from "node:crypto";
import {deflateRawSync} from "node:zlib";
import {execFileSync} from "node:child_process";
import {independentOfficialCatalog} from "../scripts/prix/official-catalog";
import {prepareOfficialCatalog} from "../scripts/import";
import {openDb} from "../src/lib/db";
import {captureKnownCatalog,bindBase} from "../scripts/prix/official-artifact";
import {nativeEvidence,nativeGitHubReadOnly,unpackOfficialZip,sealLocalProposal,reviewOfficialRun,type PilotApproval,type GitHubReadOnly} from "../scripts/prix/official-native-pilot";
const hash=(x:string|Buffer)=>createHash("sha256").update(x).digest("hex");
const now=new Date("2026-12-25T05:10:00.000Z"),start="2026-12-25T05:00:00.000Z",end="2026-12-25T05:05:00.000Z";
const prefix="/repos/Faridinhoooo/pickjust",workflowPath=".github/workflows/actualisation.yml";
const dirs:string[]=[];
afterEach(()=>{vi.unstubAllGlobals();for(const d of dirs.splice(0))fs.rmSync(d,{recursive:true,force:true});});
function temp(){const d=fs.mkdtempSync(path.join(os.tmpdir(),"gp-native-fixture-"));dirs.push(d);return d;}
/** Strict two-entry fixture archive; no actual GitHub artifacts or source prices. */
function zip(entries:Record<string,string>,method=8) {
 const locals:Buffer[]=[],central:Buffer[]=[];let offset=0;
 for(const [name,text] of Object.entries(entries)){
  const n=Buffer.from(name),raw=Buffer.from(text),body=method===8?deflateRawSync(raw):raw;
  const local=Buffer.alloc(30),c=Buffer.alloc(46);
  local.writeUInt32LE(0x04034b50,0);local.writeUInt16LE(method,8);local.writeUInt32LE(body.length,18);local.writeUInt32LE(raw.length,22);local.writeUInt16LE(n.length,26);
  c.writeUInt32LE(0x02014b50,0);c.writeUInt16LE(method,10);c.writeUInt32LE(body.length,20);c.writeUInt32LE(raw.length,24);c.writeUInt16LE(n.length,28);c.writeUInt32LE(offset,42);
  locals.push(local,n,body);central.push(c,n);offset+=local.length+n.length+body.length;
 }
 const cd=Buffer.concat(central),e=Buffer.alloc(22);e.writeUInt32LE(0x06054b50,0);e.writeUInt16LE(Object.keys(entries).length,8);e.writeUInt16LE(Object.keys(entries).length,10);e.writeUInt32LE(cd.length,12);e.writeUInt32LE(offset,16);
 return Buffer.concat([...locals,cd,e]);
}
function fixture(manifest="{}",observations="{}",commit="a".repeat(40),workflowBlob="b".repeat(40)){
 const a:PilotApproval={repositoryId:"17",workflowId:"31",approvedCommit:commit,workflowBlob,runId:"101",attempt:"1",artifactId:"123"};
 const repo={id:17,full_name:"Faridinhoooo/pickjust"};
 const run={id:101,run_attempt:1,workflow_id:31,head_sha:commit,head_branch:"main",status:"completed",conclusion:"success",event:"schedule",path:workflowPath,repository:repo,head_repository:repo,run_started_at:start,updated_at:end};
 const zipped=zip({"manifest.json":manifest,"observations.json":observations});
 const art={id:123,name:"guidephone-official-101-1",size_in_bytes:zipped.length,digest:"sha256:"+hash(zipped),expired:false,created_at:"2026-12-25T05:04:59.000Z",updated_at:end,expires_at:"2026-12-31T05:00:00.000Z",workflow_run:{id:101,repository_id:17,head_repository_id:17,head_branch:"main",head_sha:commit}};
 const metadata:Record<string,unknown>={
   [prefix+"/git/ref/heads/main"]:{ref:"refs/heads/main",object:{type:"commit",sha:commit}},
   [prefix+"/actions/runs/101"]:run,[prefix+"/actions/runs/101/attempts/1"]:{...run},
   [prefix+"/actions/workflows/31"]:{id:31,path:workflowPath,state:"active"},
   [prefix+"/actions/runs/101/artifacts?per_page=100"]:{total_count:1,artifacts:[art]},
   [prefix+"/actions/artifacts/123"]:art
 };
 const calls:string[]=[];
 const api:GitHubReadOnly={json:async p=>{calls.push(p);if(!(p in metadata))throw new Error("unexpected fixture path");return metadata[p];},archive:async p=>{calls.push(p);expect(p).toBe(prefix+"/actions/artifacts/123/zip");return zipped;}};
 return {a,run,art,metadata,calls,api,zipped};
}
describe("independent catalogue, no source collection",()=>{
 it("matches the producer SQLite identity/capacities on exact versioned source files",()=>{
  const network=vi.fn(()=>{throw new Error("network blocked in fixture")});vi.stubGlobal("fetch",network);
  const c=independentOfficialCatalog(process.cwd()),db=openDb(":memory:");
  try {prepareOfficialCatalog(db);const p=captureKnownCatalog(db);expect([...c.models].sort()).toEqual([...p.models].sort());expect([...c.configs].sort()).toEqual([...p.configs].sort());expect(c.models.size).toBeGreaterThan(200);expect(network).not.toHaveBeenCalled();console.log("Catalogue independent: "+c.models.size+" models / "+c.configs.size+" configurations");}
  finally {db.close();}
 });
});
describe("native workflow proof from trusted API fixture",()=>{
 it("accepts exact attempt, digest and native artifact; no artifact-supplied authority",async()=>{
  const f=fixture();const r=await nativeEvidence(f.api,f.a,now);
  expect(r.runProof).toMatchObject({verifiedOrigin:true,runId:"101",attempt:"1",headSha:f.a.approvedCommit,manifestSha256:hash("{}")});
  expect(r.digest).toBe(f.art.digest);expect(f.calls.filter(x=>x===prefix+"/git/ref/heads/main")).toHaveLength(2);
 });
 for(const [name,mutate] of [
  ["wrong main",(f:ReturnType<typeof fixture>)=>{f.metadata[prefix+"/git/ref/heads/main"]={ref:"refs/heads/main",object:{type:"commit",sha:"f".repeat(40)}}}],
  ["failed run",(f:ReturnType<typeof fixture>)=>{f.run.conclusion="failure"}],
  ["wrong attempt",(f:ReturnType<typeof fixture>)=>{f.run.run_attempt=2}],
  ["wrong SHA",(f:ReturnType<typeof fixture>)=>{f.run.head_sha="e".repeat(40)}],
  ["wrong workflow",(f:ReturnType<typeof fixture>)=>{f.run.workflow_id=999}],
  ["fork",(f:ReturnType<typeof fixture>)=>{f.run.head_repository={id:99,full_name:"fork/pickjust"}}],
  ["wrong trigger",(f:ReturnType<typeof fixture>)=>{f.run.event="pull_request"}],
  ["manual trigger",(f:ReturnType<typeof fixture>)=>{f.run.event="workflow_dispatch"}],
  ["approved replay attempt",(f:ReturnType<typeof fixture>)=>{f.a.attempt="2"}],
  ["future run",(f:ReturnType<typeof fixture>)=>{f.metadata[prefix+"/actions/runs/101/attempts/1"]={...f.run,updated_at:"2026-12-26T00:00:00Z"}}],
  ["artifact duplicate",(f:ReturnType<typeof fixture>)=>{f.metadata[prefix+"/actions/runs/101/artifacts?per_page=100"]={total_count:2,artifacts:[f.art,f.art]}}],
  ["artifact expired",(f:ReturnType<typeof fixture>)=>{f.art.expired=true}],
  ["artifact from another run",(f:ReturnType<typeof fixture>)=>{f.art.workflow_run.id=102}],
  ["artifact before attempt",(f:ReturnType<typeof fixture>)=>{f.art.created_at="2026-12-24T05:01:00Z"}],
  ["missing digest",(f:ReturnType<typeof fixture>)=>{f.art.digest=""}],
  ["bad digest",(f:ReturnType<typeof fixture>)=>{f.art.digest="sha256:"+"b".repeat(64)}],
  ["bad size",(f:ReturnType<typeof fixture>)=>{f.art.size_in_bytes++}],
  ["different direct metadata",(f:ReturnType<typeof fixture>)=>{f.metadata[prefix+"/actions/artifacts/123"]={...f.art,digest:"sha256:"+"e".repeat(64)}}],
 ] as [string,(f:ReturnType<typeof fixture>)=>void][]) it("rejects "+name,async()=>{const f=fixture();mutate(f);await expect(nativeEvidence(f.api,f.a,now)).rejects.toThrow()});
 it("rejects main race during archive retrieval",async()=>{const f=fixture();const download=f.api.archive;f.api.archive=async p=>{const z=await download(p);f.metadata[prefix+"/git/ref/heads/main"]={ref:"refs/heads/main",object:{type:"commit",sha:"f".repeat(40)}};return z};await expect(nativeEvidence(f.api,f.a,now)).rejects.toThrow(/modifié/);});
 it("rejects a new concurrent attempt",async()=>{const f=fixture();const download=f.api.archive;f.api.archive=async p=>{const z=await download(p);f.run.run_attempt=2;return z};await expect(nativeEvidence(f.api,f.a,now)).rejects.toThrow(/tentative/);});
 it("rejects stale attempt",async()=>{const f=fixture();await expect(nativeEvidence(f.api,f.a,new Date("2026-12-28T05:10:00Z"))).rejects.toThrow(/ancienne/);});
});
describe("ZIP read-only bounded",()=>{
 it("reads 2 exact files (stored or compressed)",()=>{
  for(const method of [0,8])expect(unpackOfficialZip(zip({"manifest.json":"{}","observations.json":"[]"},method))).toEqual({manifestText:"{}",observationsText:"[]"});
 });
 it("rejects unexpected name/path",()=>expect(()=>unpackOfficialZip(zip({"manifest.json":"{}","../observations.json":"[]"}))).toThrow());
 it("rejects extra file",()=>expect(()=>unpackOfficialZip(zip({"manifest.json":"{}","observations.json":"[]","secret.txt":"x"}))).toThrow());
 it("rejects truncated archives",()=>expect(()=>unpackOfficialZip(zip({"manifest.json":"{}","observations.json":"[]"}).subarray(0,30))).toThrow());
 it("rejects symlink entry",()=>{const z=zip({"manifest.json":"{}","observations.json":"[]"});const p=z.readUInt32LE(z.length-6);z.writeUInt32LE(0xa0000000,p+38);expect(()=>unpackOfficialZip(z)).toThrow()});
 it("rejects oversized manifest",()=>expect(()=>unpackOfficialZip(zip({"manifest.json":"x".repeat(200001),"observations.json":"[]"}))).toThrow());
});
describe("read-only native transport",()=>{
 it("sends read-only GH token only to API origin, not signed storage",async()=>{
  const request=vi.fn<typeof fetch>(async (url,init)=>{
   expect(init?.method).toBe("GET");
   if(String(url).includes("api.github.com")){expect((init?.headers as Record<string,string>).Authorization).toBe("Bearer fixture-token");return new Response(null,{status:302,headers:{location:"https://fixture.blob.core.windows.net/test?sig=fixture"}});}
   expect(init?.headers).toBeUndefined();return new Response("zip");
  });
  const api=nativeGitHubReadOnly("fixture-token",request);expect((await api.archive(prefix+"/actions/artifacts/123/zip")).toString()).toBe("zip");expect(request).toHaveBeenCalledTimes(2);
  await expect(api.json("/repos/others/other")).rejects.toThrow(/route/);expect(request).toHaveBeenCalledTimes(2);
 });
 it("rejects archive host not authorized",async()=>{const r=vi.fn<typeof fetch>(async()=>new Response(null,{status:302,headers:{location:"https://malicious.test/archive"}}));await expect(nativeGitHubReadOnly("fixture-token",r).archive(prefix+"/actions/artifacts/123/zip")).rejects.toThrow(/hôte/);expect(r).toHaveBeenCalledTimes(1)});
});
describe("sealed local proposal",()=>{
 it("writes outside repo and no-op duplicate remains unchanged",()=>{
  const repo=temp(),out=temp();const proof={runId:"101",artifactDigest:"fixture"};const k="guidephone-official-101-1";
  const x=sealLocalProposal(out,repo,k,proof,{});expect(x.state).toBe("noop");
  const file=path.join(x.directory,"audit.json");const before=fs.readFileSync(file,"utf8");
  expect(sealLocalProposal(out,repo,k,proof,{}).state).toBe("duplicate");expect(fs.readFileSync(file,"utf8")).toBe(before);
  expect(()=>sealLocalProposal(out,repo,k,{...proof,artifactDigest:"other"},{})).toThrow(/différent/);
 });
 it("rejects inside-repo outputs, different files and incomplete journals",()=>{
  const repo=temp(),out=temp(),key="guidephone-official-101-1";
  expect(()=>sealLocalProposal(repo,repo,key,{},{})).toThrow(/hors dépôt/);
  expect(()=>sealLocalProposal(out,repo,key,{},{"data/history.json":"{}"})).toThrow(/tarifaire/);
  fs.mkdirSync(path.join(out,key));expect(()=>sealLocalProposal(out,repo,key,{},{})).toThrow(/incomplet/);
 });
});
describe("end-to-end local pilot entrypoint, no true collection",()=>{
 it("verify native fixture + committed baseline + review-only ledger; identical run no duplicate write",async()=>{
  const repo=temp(),out=temp();fs.mkdirSync(path.join(repo,"data/sources"),{recursive:true});fs.mkdirSync(path.join(repo,".github/workflows"),{recursive:true});
  const data:Record<string,unknown>={"brands.json":{brands:[{id:"samsung",name:"Samsung"}]},"brand-policy.json":{excluded:[]},"editorial-models.json":{brands:{samsung:[["Galaxy Fixture","A","2026","classique"]]}},"fr-inventory.json":{models:[]},"catalog-proofs.json":{additions:[]},"specs.json":{fields:["storage"],models:{"samsung-galaxy-fixture":[[128]]}},"capacites-verifiees.json":{capacites:[]},"releves-prix.json":{_about:"fixture",observations:[]},"sources-prix.json":{sources:[]},"price-history.json":{},"shipping-policies.json":{}};
  for(const [name,value] of Object.entries(data))fs.writeFileSync(path.join(repo,"data/sources",name),JSON.stringify(value,null,1)+"\n");
  fs.writeFileSync(path.join(repo,workflowPath),"# fixture, not runnable\n");
  const git=(...args:string[])=>execFileSync("git",args,{cwd:repo,encoding:"utf8"}).trim();
  git("init","-q");git("add",".");git("-c","user.name=Fixture","-c","user.email=fixture@example.test","-c","commit.gpgsign=false","commit","-qm","fixture");
  const commit=git("rev-parse","HEAD"),blob=git("rev-parse","HEAD:"+workflowPath);
  const known=independentOfficialCatalog(repo),original=fs.readFileSync(path.join(repo,"data/sources/releves-prix.json"),"utf8");
  const observations=JSON.stringify({observations:[]}),manifest=JSON.stringify({schema:"guidephone-official-price-artifact/v1",state:"review_required",runId:"101",attempt:"1",base:bindBase(repo,commit),window:{startedAt:start,finishedAt:end},verificationRun:null,baseline:{models:known.models.size,configs:known.configs.size,sha256:hash(JSON.stringify({models:[...known.models].sort(),configs:[...known.configs].sort()}))},sources:Object.fromEntries(["apple-store-fr","apple-refurb-fr","samsung-fr","google-store-fr"].map(x=>[x,{status:"non_approuvee",seen:0,accepted:0,duplicates:0,totalKnown:0,omissions:{}}])),files:{"observations.json":{sha256:hash(observations),count:0}},history:{state:"omitted",reason:"partial_official_sources_only"}});
  const f=fixture(manifest,observations,commit,blob);const result=await reviewOfficialRun(f.api,f.a,repo,out,now);
  expect(result.state).toBe("noop");expect(await reviewOfficialRun(f.api,f.a,repo,out,now)).toMatchObject({state:"duplicate"});
  expect(git("status","--short")).toBe("");expect(fs.readFileSync(path.join(repo,"data/sources/releves-prix.json"),"utf8")).toBe(original);
  await expect(reviewOfficialRun(f.api,{...f.a,workflowBlob:"c".repeat(40)},repo,out,now)).rejects.toThrow(/workflow/);
 });
 it("proposes a positive exact synthetic observation without writing production register",async()=>{
  const repo=temp(),out=temp();fs.mkdirSync(path.join(repo,"data/sources"),{recursive:true});fs.mkdirSync(path.join(repo,".github/workflows"),{recursive:true});
  const names=["apple-store-fr","apple-refurb-fr","samsung-fr","google-store-fr"];
  const sources=names.map(id=>({id,label:id,kind:"boutique_officielle",reuse:"approuvee",basis:"fixture",conditions:"",scope:"",frequency:"",reviewedAt:null}));
  const sourcesJson={sources};
  const data:Record<string,unknown>={"brands.json":{brands:[{id:"samsung",name:"Samsung"}]},"brand-policy.json":{excluded:[]},"editorial-models.json":{brands:{samsung:[["Galaxy Fixture","A","2026","classique"]]}},"fr-inventory.json":{models:[]},"catalog-proofs.json":{additions:[]},"specs.json":{fields:["storage"],models:{"samsung-galaxy-fixture":[[128]]}},"capacites-verifiees.json":{capacites:[]},"releves-prix.json":{_about:"fixture",observations:[]},"sources-prix.json":sourcesJson,"price-history.json":{},"shipping-policies.json":{}};
  for(const [name,value] of Object.entries(data))fs.writeFileSync(path.join(repo,"data/sources",name),JSON.stringify(value,null,1)+"\n");
  fs.writeFileSync(path.join(repo,workflowPath),"# fixture, not runnable\n");
  const git=(...args:string[])=>execFileSync("git",args,{cwd:repo,encoding:"utf8"}).trim();
  git("init","-q");git("add",".");git("-c","user.name=Fixture","-c","user.email=fixture@example.test","-c","commit.gpgsign=false","commit","-qm","fixture");
  const commit=git("rev-parse","HEAD"),blob=git("rev-parse","HEAD:"+workflowPath);
  const known=independentOfficialCatalog(repo),original=fs.readFileSync(path.join(repo,"data/sources/releves-prix.json"),"utf8");
  const observed="2026-12-25T05:01:00.000Z",finish="2026-12-25T05:02:00.000Z";
  const row={id:"samsung-fr:galaxy-fixture-blue-128gb-sm-a999bzxaaeub@"+observed,modelId:"samsung-galaxy-fixture",storageGb:128,condition:"neuf",seller:"Samsung",platform:"samsung.com/fr",url:"https://www.samsung.com/fr/smartphones/galaxy-a/galaxy-fixture-blue-128gb-sm-a999bzxaaeub/",country:"FR",currency:"EUR",price:432.12,shipping:null,mandatoryFees:0,stock:"en_stock",offerType:"comptant",conditions:null,observedAt:observed,importedAt:end,method:"collecteur",sourceId:"samsung-fr",proof:"Relevé natif samsung-fr ; import SQLite n°3, vérification page n°5 à 2026-12-25T05:04:00.000Z ; capacité et stock confirmés.",variantCheck:"ok",variantLabel:"Code SM-A999BZXAAEUB",grade:null,ramGb:null};
  const observations=JSON.stringify({observations:[row]});
  const manifest=JSON.stringify({schema:"guidephone-official-price-artifact/v1",state:"review_required",runId:"101",attempt:"1",base:bindBase(repo,commit),window:{startedAt:start,finishedAt:end},verificationRun:5,baseline:{models:known.models.size,configs:known.configs.size,sha256:hash(JSON.stringify({models:[...known.models].sort(),configs:[...known.configs].sort()}))},sources:Object.fromEntries(names.map((x,i)=>[x,{status:"ok",run:{id:i+1,startedAt:start,finishedAt:finish},seen:x==="samsung-fr"?1:0,accepted:x==="samsung-fr"?1:0,duplicates:0,totalKnown:0,omissions:{}}])),files:{"observations.json":{sha256:hash(observations),count:1}},history:{state:"omitted",reason:"partial_official_sources_only"}});
  const f=fixture(manifest,observations,commit,blob);const result=await reviewOfficialRun(f.api,f.a,repo,out,now);
  expect(result.state).toBe("review_required");const candidate=JSON.parse(fs.readFileSync(path.join(result.directory,"releves-prix.proposed.json"),"utf8"));
  expect(candidate.observations).toEqual([row]);expect(candidate.observations[0].shipping).toBeNull();
  expect(await reviewOfficialRun(f.api,f.a,repo,out,now)).toMatchObject({state:"duplicate"});
  expect(git("status","--short")).toBe("");expect(fs.readFileSync(path.join(repo,"data/sources/releves-prix.json"),"utf8")).toBe(original);
 });

});
