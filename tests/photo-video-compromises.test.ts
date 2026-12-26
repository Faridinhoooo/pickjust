import { expect, it } from "vitest";
import { splitPhotoVideoEvidence, photoVideoCompromises, PHOTO_VIDEO_COMPARISONS } from "../src/lib/photo-video-evidence";
import type { Answers, Choice } from "../src/lib/engine";
import { model, offer } from "./fixtures";
const a: Answers={budget:2500,conditions:["neuf","reconditionne","occasion"],priorities:["photo","video","fluidite"],os:"any"};
function mk(id:string,total:number,kind:Choice["kind"]="verifie"):Choice {
 const config={id:id+"-256",storage_gb:256,ram_gb:12,offers:[]};
 return {model:model({id,configs:[config]}),config,offer:offer({id:id+"-fixture",price:total,capacity_status:"confirmee",variant_check:"ok",stock:"inconnu",condition:"neuf"}),shown:total,total,kind,why:"fixture",
 ...(kind==="date"?{dated:{id:"date-test",configId:config.id,condition:"neuf",seller:"fixture",url:"https://example.test/produit",price:total,shipping:0,mandatoryFees:0,amount:total,observedAt:"2026-12-19T23:20:00Z",sourceId:"test",method:"manuel"}}:{})};
}
const i=mk("apple-iphone-18-pro",1479),p=mk("oppo-find-x10-pro-max",1399,"date");
it("montre le compromis exact photo/vidéo du cas premium sans modifier les prix, le classement ni les notes",()=>{
 const ranked=[p,mk("fictif",900)];
 const result=photoVideoCompromises(a,i,ranked);
 expect(result.map(r=>[r.choice.model.id,r.advantage,r.choice.kind])).toEqual([[p.model.id,"photo","date"]]);
 expect(result[0].comparison.source.url).toContain("frandroid.com/versus/");
 expect(result[0].comparison.videoFinding).toContain("pas un test vidéo direct");
 expect(result[0].comparison.equipment).toContain("24 canaux spectraux");
 expect(result[0].comparison.equipment).toContain("les mégapixels seuls ne prouvent pas");
 expect(ranked[0]).toBe(p);
 expect(photoVideoCompromises(a,p,[i])[0]?.advantage).toBe("video");
});
it("seulement les deux priorités dominantes : photo et vidéo dans les deux sens",()=>{
 expect(photoVideoCompromises({...a,priorities:["video","photo","fluidite"]},i,[p])).toHaveLength(1);
 expect(photoVideoCompromises({...a,priorities:["photo","autonomie","video"]},i,[p])).toEqual([]);
 expect(photoVideoCompromises({...a,priorities:["ecran","autonomie","fluidite"]},i,[p])).toEqual([]);
 expect(photoVideoCompromises({...a,range:"eco"},i,[p])).toEqual([]);
});
it("l'admissibilité de la piste ne supplante jamais budget, état, variante, disponibilité ou mode vérifié",()=>{
 expect(photoVideoCompromises({...a,budget:1400},i,[p])).toEqual([]);
 expect(photoVideoCompromises({...a,verifiedOnly:true},i,[p])).toEqual([]);
 expect(photoVideoCompromises({...a,conditions:["reconditionne"]},i,[p])).toEqual([]);
 expect(photoVideoCompromises(a,i,[{...p,offer:{...p.offer,stock:"rupture"}}])).toEqual([]);
 expect(photoVideoCompromises(a,i,[{...p,offer:{...p.offer,variant_check:null}}])).toEqual([]);
 expect(photoVideoCompromises(a,i,[{...p,dated:undefined}])).toEqual([]);
 expect(photoVideoCompromises(a,i,[p,p])).toHaveLength(1);
});
it("équivalence caméra explicite Pro Max, jamais extrapolée à un autre modèle",()=>{
 const max=mk("apple-iphone-18-pro-max",1629);
 expect(photoVideoCompromises(a,max,[p])[0]?.equivalentSource?.url).toContain("iphone-18-pro-max");
 expect(photoVideoCompromises(a,i,[p])[0]?.equivalentSource).toBeUndefined();
 expect(photoVideoCompromises(a,mk("apple-iphone-17-pro",1000),[p])).toEqual([]);
 const x=mk("reference",1000),y=mk("alternative",900);
 expect(photoVideoCompromises(a,x,[y],[{...PHOTO_VIDEO_COMPARISONS[0],photoModel:y.model.id,videoModels:[x.model.id]}])[0]?.advantage).toBe("photo");
});

it("rattache le compromis au modèle déjà classé et conserve les sources", () => {
  const alt: Choice = { ...p, role: "alternative" };
  const expected = photoVideoCompromises(a, i, [alt]);
  expect(expected).toHaveLength(1);
  expect(splitPhotoVideoEvidence(a, [i, alt], [p])).toEqual({ cards: expected, others: [] });
  expect(splitPhotoVideoEvidence(a, [i], [alt])).toEqual({ cards: [], others: expected });
  expect(splitPhotoVideoEvidence({ ...a, verifiedOnly: true }, [i, alt], [])).toEqual({ cards: [], others: [] });
});
