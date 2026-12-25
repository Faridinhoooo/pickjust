import {describe,it,expect} from "vitest";
import {createHash} from "node:crypto";
import {type Context,proposeOfficialArtifact,assertAppendOnly,guardPublicProjection,appendRegistryBytes,guardProposedDiff,type PublicSnapshot,type PublicAmount} from "../scripts/prix/official-consumer";
import type { PriceObservation, PriceSource } from "../src/lib/dated-prices";
const sha=(s:string)=>createHash("sha256").update(s).digest("hex");
const start="2026-12-25T05:00:00.000Z",observed="2026-12-25T05:01:00.000Z",sourceEnd="2026-12-25T05:02:00.000Z",end="2026-12-25T05:05:00.000Z",now=new Date("2026-12-25T05:10:00.000Z");
const model="samsung-galaxy-fixture",storage=128;
const source=(id:string):PriceSource=>({id,label:id,kind:"boutique_officielle",reuse:"approuvee",basis:"fixture",conditions:"",scope:"",frequency:"",reviewedAt:null});
const sources=["apple-store-fr","apple-refurb-fr","samsung-fr","google-store-fr"].map(source);
const row:PriceObservation={id:"samsung-fr:galaxy-fixture-blue-128gb-sm-a999bzxaaeub@"+observed,modelId:model,storageGb:storage,
  condition:"neuf",seller:"Samsung",platform:"samsung.com/fr",url:"https://www.samsung.com/fr/smartphones/galaxy-a/galaxy-fixture-blue-128gb-sm-a999bzxaaeub/",
  country:"FR",currency:"EUR",price:432.12,shipping:0,mandatoryFees:0,stock:"en_stock",offerType:"comptant",conditions:null,
  observedAt:observed,importedAt:end,method:"collecteur",sourceId:"samsung-fr",
  proof:"Relevé natif samsung-fr ; import SQLite n°3, vérification page n°5 à 2026-12-25T05:04:00.000Z ; capacité et stock confirmés.",
  variantCheck:"ok",variantLabel:"Code SM-A999BZXAAEUB",grade:null,ramGb:null};
const old={...row,id:"fixture-old",observedAt:"2026-12-20T05:01:00.000Z",price:400};
function setup(rows:PriceObservation[]=[row],prior:PriceObservation[]=[old]) {
  const base={commit:"a".repeat(40),tree:"b".repeat(40),blobs:{}};
  const known={models:new Set([model]),configs:new Set([model+"-128",model+"-256"])};
  const ctx:Context={now,base,currentMain:base.commit,known,sources:structuredClone(sources),register:{_about:"fixture",observations:prior},
    run:{repository:"Faridinhoooo/pickjust",workflowPath:".github/workflows/actualisation.yml",branch:"main",conclusion:"success",
      runId:"111",attempt:"1",headSha:base.commit,createdAt:start,completedAt:end,manifestSha256:"",verifiedOrigin:true}};
  const manifest={schema:"guidephone-official-price-artifact/v1",state:"review_required",runId:"111",attempt:"1",base,
    window:{startedAt:start,finishedAt:end},verificationRun:5,baseline:{models:known.models.size,configs:known.configs.size,sha256:sha(JSON.stringify({models:[...known.models].sort(),configs:[...known.configs].sort()}))},
    sources:Object.fromEntries(sources.map((s,i)=>[s.id,{status:"ok",run:{id:i+1,startedAt:start,finishedAt:sourceEnd},seen:rows.filter(o=>o.sourceId===s.id).length,
      accepted:rows.filter(o=>o.sourceId===s.id).length,duplicates:0,totalKnown:rows.filter(o=>o.sourceId===s.id&&o.shipping!==null&&o.mandatoryFees!==null).length,omissions:{}}])),
    files:{"observations.json":{sha256:"",count:rows.length}},history:{state:"omitted",reason:"partial_official_sources_only"}};
  const observations=JSON.stringify({observations:rows}); manifest.files["observations.json"].sha256=sha(observations);
  function run(override?:string) {const t=JSON.stringify(manifest);ctx.run.manifestSha256=sha(t);return proposeOfficialArtifact(t,override??observations,ctx);}
  return {ctx,manifest,observations,run};
}
describe("consumer local, synthetic observations",()=>{
  it("adds only exact rows preserving all priors, does not mutate prior",()=>{
    const s=setup();const r=s.run();expect(r.added).toEqual([row]);expect(r.candidate.observations).toEqual([old,row]);
    expect(s.ctx.register.observations).toEqual([old]);expect(r.coverage).toEqual({before:1,after:1});expect(r.state).toBe("review_required");
  });
  it("duplicate run is idempotent on identical register",()=>{const s=setup([row],[old,row]);const r=s.run();expect(r.state).toBe("noop");expect(r.duplicates).toBe(1);expect(r.candidate.observations).toEqual([old,row])});
  it("unknown fee preserves null",()=>{const r=setup([{...row,shipping:null}]).run(); expect(r.added[0].shipping).toBeNull()});
  it("zero rows never claims refresh",()=>expect(setup([]).run().state).toBe("noop"));
  it("rejects manifest tampering against independent digest",()=>{const s=setup();expect(()=>proposeOfficialArtifact(JSON.stringify(s.manifest),s.observations,s.ctx)).toThrow(/provenance/)});
  it("rejects corrupted observations",()=>{const s=setup();expect(()=>s.run(s.observations+" ")).toThrow(/empreinte/)});
  it("rejects failed GitHub collector",()=>{const s=setup();s.ctx.run.conclusion="failure";expect(s.run).toThrow(/provenance/)});
  it("rejects main race",()=>{const s=setup();s.ctx.currentMain="c".repeat(40);expect(s.run).toThrow(/main/)});
  it("rejects wrong attempt",()=>{const s=setup();s.ctx.run.attempt="2";expect(s.run).toThrow(/identité/)});
  it("rejects stale lot",()=>{const s=setup();s.ctx.now=new Date("2026-12-28T05:10:00Z");expect(s.run).toThrow(/ancien/)});
  it("rejects partial source failure",()=>{const s=setup();s.manifest.sources["apple-store-fr"].status="echec";expect(s.run).toThrow(/échec/)});
  it("rejects source registry downgrade",()=>{const s=setup();s.ctx.sources[2].reuse="en_attente";expect(s.run).toThrow(/non approuvée/)});
  it("rejects altered catalogue hash",()=>{const s=setup();s.ctx.known.models.add("fixture-extra");expect(s.run).toThrow(/catalogue/)});
  it("rejects missing verification",()=>{const s=setup();s.manifest.verificationRun=0;expect(s.run).toThrow(/contrôle/)});
  it("rejects incorrect omissions accounting",()=>{const s=setup();s.manifest.sources["samsung-fr"].seen=2;expect(s.run).toThrow(/comptabilité/)});
  it("rejects immutable conflict",()=>expect(setup([row],[{...row,price:420}]).run).toThrow(/immuable/));
  it("rejects duplicate IDs in artifact",()=>expect(setup([row,row]).run).toThrow(/répété/));
  for (const [label,overrides] of [
    ["wrong seller",{seller:"Other"}],["unknown model",{modelId:"samsung-galaxy-phantom"}],["wrong capacity",{storageGb:256}],
    ["missing price",{price:undefined}],["aberrant price",{price:5}],["foreign currency",{currency:"USD"}],["unavailable",{stock:"rupture"}],
    ["conditional",{offerType:"coupon"}],["replayed",{observedAt:old.observedAt}],["future time",{observedAt:"2027-01-01T00:00:00.000Z"}],
    ["untrusted URL",{url:"https://samsung.com.bad.example/fr/smartphones/"}],["token",{url:row.url+"?token=abc"}],
    ["wrong proof",{proof:"non vérifié"}],["missing fee",{shipping:undefined}],["eBay",{sourceId:"ebay-fr"}],["history fabrication",{archivedReference:{invalidatedAt:end}}],
  ] as [string,Partial<PriceObservation>][]) it("rejects "+label,()=>expect(setup([{...row,...overrides}]).run).toThrow());
  it("assert append-only rejects disappearance or edits",()=>{
    const before={_about:"fixture",observations:[old]};expect(()=>assertAppendOnly(before,{_about:"fixture",observations:[row]},[row])).toThrow();
    expect(()=>assertAppendOnly(before,{_about:"fixture",observations:[{...old,price:100},row]},[row])).toThrow();
  });
});
const publicRow=(o:PriceObservation):PublicAmount=>({modelId:o.modelId,storageGb:o.storageGb,condition:o.condition,sourceId:o.sourceId,
  seller:o.seller,url:o.url,price:o.price,shipping:o.shipping,mandatoryFees:o.mandatoryFees,observedAt:o.observedAt,stock:o.stock,status:"date"});
function projections(){
 const a:PublicSnapshot={commit:"a",at:now.toISOString(),models:[model],amounts:[publicRow(old)]};
 const b:PublicSnapshot={...a,commit:"b",amounts:[{...publicRow(row),status:"actuel"}]};
 const expected={liveCommit:"a",candidateCommit:"b",mainNow:"a",added:[row]};
 return {a,b,expected};
}
describe("independent public projection guard",()=>{
 it("allows evidence-backed price change for same capacity",()=>{const {a,b,expected}=projections();expect(guardPublicProjection(a,b,expected).countAfter).toBe(1)});
 it("rejects lost public amount",()=>{const {a,b,expected}=projections();expect(()=>guardPublicProjection(a,{...b,amounts:[]},expected)).toThrow(/perdu/)});
 it("rejects unrelated URL changes",()=>{const {a,b,expected}=projections();b.amounts[0].url="https://unrelated.example";expect(()=>guardPublicProjection(a,b,expected)).toThrow()});
 it("rejects changed stock without evidence",()=>{const {a,b,expected}=projections();b.amounts[0].stock="rupture";expect(()=>guardPublicProjection(a,b,expected)).toThrow()});
 it("rejects missing catalogue model",()=>{const {a,b,expected}=projections();b.models=[];expect(()=>guardPublicProjection(a,b,expected)).toThrow(/catalogue/)});
 it("rejects compared timestamps across expiry",()=>{const {a,b,expected}=projections();b.at="2026-12-28T05:10:00.000Z";expect(()=>guardPublicProjection(a,b,expected)).toThrow(/horaire/)});
 it("rejects changed main",()=>{const {a,b,expected}=projections();expected.mainNow="c";expect(()=>guardPublicProjection(a,b,expected)).toThrow()});
});

describe("candidate data-only diff",()=>{
 const original=JSON.stringify({_about:"Fixture [test]",observations:[old],_publication:"must stay intact"},null,1)+"\n";
 it("preserves original prefix/suffix bytes and metadata",()=>{
  const text=appendRegistryBytes(original,[row]);expect(JSON.parse(text)).toEqual({...JSON.parse(original),observations:[old,row]});
  expect(text.replace(",\n  "+JSON.stringify(row),"")).toBe(original);
  guardProposedDiff({"data/sources/releves-prix.json":text},original,[row]);
 });
 it("rejects history/source changes",()=>expect(()=>guardProposedDiff({"data/sources/releves-prix.json":appendRegistryBytes(original,[row]),"data/sources/price-history.json":"{}"},original,[row])).toThrow(/diff/));
 it("rejects any alteration to previous observations",()=>expect(()=>guardProposedDiff({"data/sources/releves-prix.json":appendRegistryBytes(original,[row]).replace('"fixture-old"','"changed"')},original,[row])).toThrow(/diff/));
 it("empty proposal doesn't change bytes",()=>{expect(appendRegistryBytes(original,[])).toBe(original);guardProposedDiff({},original,[])});
});
