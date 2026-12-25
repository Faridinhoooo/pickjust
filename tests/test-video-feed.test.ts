import { describe, it, vi } from "vitest";
import assert from "node:assert/strict";
import { readPublicTestVideoFeed, requirePublicTestVideoFeed, TEST_VIDEO_FEED_TIMEOUT_MS, type TestVideoBranch } from "../src/lib/test-video-feed";
import { combinedVideosFor } from "../src/lib/test-videos";

const root = "https://raw.githubusercontent.com/Faridinhoooo";
const model = "apple-iphone-13";
const now = Date.parse("2026-12-25T01:00:00Z");
const automatic = {id:"abcdefghijk",channel:"Frandroid",checked:"2026-12-24",manual:false};
const manual = {id:"12345678901",channel:"Nowtech",checked:"2026-12-24",manual:true,commercial:"Sponsor déclaré"};
const data = (row: typeof automatic | typeof manual) => ({version:1,models:{[model]:[row]}});
const ok = (payload: unknown) => new Response(JSON.stringify(payload));
const missing = () => new Response(null,{status:404});
function fixture(resolve: (url:string, init:RequestInit | undefined) => Response | Promise<Response>) {
  const calls: {url:string;init:RequestInit|undefined}[] = [];
  const fetcher: typeof fetch = async (input,init) => {
    const url = String(input); calls.push({url,init}); return resolve(url,init);
  };
  return {calls,fetcher};
}
const branches: TestVideoBranch[] = ["guidephone-videos","guidephone-videos-manual"];

describe("flux vidéos pendant le renommage du dépôt",()=>{
  for (const branch of branches) {
    it(`${branch} : repli vers pickjust avant renommage, sans chemin approximatif`,async()=>{
      const {fetcher,calls}=fixture(url=>url.includes("/guidephone/")?missing():ok(data(automatic)));
      assert.deepEqual(await readPublicTestVideoFeed(branch,fetcher),data(automatic));
      assert.deepEqual(calls.map(c=>c.url),[`${root}/guidephone/${branch}/videos.json`,`${root}/pickjust/${branch}/videos.json`]);
      assert.ok(calls.every(c=>c.init?.redirect==="error"&&c.init?.cache==="no-store"&&c.init.signal));
      assert.equal(calls[0].init?.signal,calls[1].init?.signal);
    });
    it(`${branch} : le nouveau dépôt fonctionne si l'ancienne adresse échoue`,async()=>{
      const {fetcher}=fixture(url=>url.includes("/guidephone/")?ok(data(manual)):missing());
      assert.deepEqual(await readPublicTestVideoFeed(branch,fetcher),data(manual));
    });
    it(`${branch} : aucune source disponible → null`,async()=>{
      const {fetcher}=fixture(()=>missing());
      assert.equal(await readPublicTestVideoFeed(branch,fetcher),null);
    });
  }
  it("privilégie le nouveau dépôt même si l'ancien répond le premier; jamais de fusion des alias",async()=>{
    const {fetcher}=fixture(async url=>{
      if (url.includes("/guidephone/")) { await Promise.resolve(); return ok(data(manual)); }
      return ok(data(automatic));
    });
    assert.deepEqual(await readPublicTestVideoFeed("guidephone-videos",fetcher),data(manual));
  });
  it("après une redirection hostile du nouveau, seul le repli explicitement autorisé est interrogé",async()=>{
    const {fetcher,calls}=fixture((url,init)=>{
      assert.equal(init?.redirect,"error");
      return url.includes("/guidephone/")?Response.redirect("https://example.invalid/videos.json"):ok(data(automatic));
    });
    assert.deepEqual(await readPublicTestVideoFeed("guidephone-videos",fetcher),data(automatic));
    assert.ok(calls.every(c=>c.url.startsWith(root+"/")));
    assert.equal(calls.length,2);
  });
  it("si les deux redirections sont bloquées par fetch, ne cherche pas ailleurs",async()=>{
    const {fetcher,calls}=fixture((_,init)=>{
      assert.equal(init?.redirect,"error"); throw new TypeError("redirect mode is set to error");
    });
    assert.equal(await readPublicTestVideoFeed("guidephone-videos-manual",fetcher),null);
    assert.equal(calls.length,2);
  });
  it("rejette une réponse déjà redirigée même si elle présente un JSON valide",async()=>{
    const response=ok(data(manual));Object.defineProperty(response,"redirected",{value:true});
    const {fetcher}=fixture(url=>url.includes("/guidephone/")?response:missing());
    assert.equal(await readPublicTestVideoFeed("guidephone-videos",fetcher),null);
  });
  it("rejette mauvais JSON, version/structure inattendue et taille excessive",async()=>{
    for (const bad of ["{",JSON.stringify({version:2,models:{}}),JSON.stringify({version:1,models:[]}),JSON.stringify({version:1,models:{},x:"x".repeat(500001)})]) {
      const {fetcher}=fixture(url=>url.includes("/guidephone/")?new Response(bad):ok(data(automatic)));
      assert.deepEqual(await readPublicTestVideoFeed("guidephone-videos",fetcher),data(automatic));
    }
  });
  it("un délai commun borne les deux demandes sans les additionner",async()=>{
    const {fetcher}=fixture((_,init)=>new Promise((_,reject)=>{init?.signal?.addEventListener("abort",()=>reject(init.signal?.reason),{once:true});}));
    // Le signal du timeout natif ne maintient pas la boucle évènementielle Node en vie.
    const hold=setInterval(()=>{},100);
    try {
      const start=Date.now();assert.equal(await readPublicTestVideoFeed("guidephone-videos",fetcher,100),null);
      assert.ok(Date.now()-start<500,"délais cumulés");
    } finally {clearInterval(hold);}
  });
  it("tolère une origine lente au-delà de l'ancien délai, avec le nouveau plafond borné", async()=>{
    assert.equal(TEST_VIDEO_FEED_TIMEOUT_MS,5000);
    const {fetcher}=fixture(async(url,init)=>{
      if(url.includes("/guidephone/")) return missing();
      await new Promise<void>((resolve,reject)=>{
        const timer=setTimeout(resolve,2000);
        init?.signal?.addEventListener("abort",()=>{clearTimeout(timer);reject(init.signal?.reason);},{once:true});
      });
      return ok(data(manual));
    });
    assert.deepEqual(await requirePublicTestVideoFeed("guidephone-videos-manual",fetcher),data(manual));
  },7000);
  it("un échec n'est jamais fourni au cache comme une valeur null; une nouvelle lecture peut réussir",async()=>{
    let failing=true;
    const {fetcher,calls}=fixture(url=>failing||url.includes("/guidephone/")?missing():ok(data(manual)));
    const warning=vi.spyOn(console,"warn").mockImplementation(()=>{});
    try {
      await assert.rejects(requirePublicTestVideoFeed("guidephone-videos-manual",fetcher),/Flux vidéo temporairement indisponible/);
      assert.deepEqual(warning.mock.calls,[["[test-video-feed] Flux temporairement indisponible :","guidephone-videos-manual"]]);
      failing=false;
      assert.deepEqual(await requirePublicTestVideoFeed("guidephone-videos-manual",fetcher),data(manual));
      assert.equal(calls.length,4);
      assert.equal(warning.mock.calls.length,1);
    } finally {warning.mockRestore();}
  });
  it("un flux valide vide reste une valeur cacheable (et non une panne)",async()=>{
    const empty={version:1,models:{}};
    const {fetcher}=fixture(()=>ok(empty));
    assert.deepEqual(await requirePublicTestVideoFeed("guidephone-videos",fetcher),empty);
  });
  it("l'échec d'une source indépendante ne masque pas l'autre",async()=>{
    const warning=vi.spyOn(console,"warn").mockImplementation(()=>{});
    try {
      const {fetcher}=fixture(url=>url.includes("guidephone-videos-manual/")?ok(data(manual)):missing());
      const [a,b]=await Promise.all(branches.map(branch=>requirePublicTestVideoFeed(branch,fetcher).catch(()=>null)));
      assert.deepEqual(combinedVideosFor(a,b,model,now),[manual]);
    } finally {warning.mockRestore();}
  });
  it("garde la vraie forme v1/models : fusion indépendante, priorité éditoriale et absence de doublons",async()=>{
    const {fetcher}=fixture(url=>url.includes("/guidephone-videos-manual/")?ok(data(manual)):ok(data(automatic)));
    const [a,b]=await Promise.all(branches.map(branch=>readPublicTestVideoFeed(branch,fetcher)));
    assert.deepEqual(combinedVideosFor(a,b,model,now),[manual,automatic]);
    const {fetcher:dup}=fixture(()=>ok(data(manual)));
    const [c,d]=await Promise.all(branches.map(branch=>readPublicTestVideoFeed(branch,dup)));
    assert.deepEqual(combinedVideosFor(c,d,model,now),[manual]);
  });
});
