import {it,expect} from "vitest";
import {summary,type DuelPhone} from "../src/lib/duelSummary";
import {evidence} from "../src/lib/duelEvidence";

function phone(id:string,zoom:number):DuelPhone{
  return {id,name:id,months:null,specs:{optical_zoom:zoom,weight_g:190},price:null,storage:null,condition:null,reviews:{},evidence:evidence(id,null)};
}
const a=phone("samsung-galaxy-a17-5g",1), b=phone("samsung-galaxy-s23-plus",3);
it("distingue la photo à 1× du zoom et de l’ultra grand-angle",()=>{
  for(const [x,y] of [[a,b],[b,a]]){
    const result=summary(x,y,"photo",true);
    expect(result.filtered).toBe(true);
    expect(result.rows.map(r=>r.title)).toEqual(["Objectif principal · 1×","Portée du zoom","Ultra grand-angle","Couleurs entre objectifs"]);
    expect(result.rows[0].win).toBe("");
    expect(result.rows.slice(1,3).every(r=>r.win===b.id)).toBe(true);
    expect(result.rows[3].win).toBe("");
    expect(result.advice).toContain(b.name);
    expect(summary(x,y,"general",true).rows[0].label).not.toBe("Très proches");
  }
});
it("isole les thèmes et garde le résumé complet",()=>{
  expect(summary(a,b,"general",true).filtered).toBe(false);
  expect(summary(a,b,"video",true).rows.every(r=>/Vidéo|Filmer/.test(r.title))).toBe(true);
  for(const key of ["une_main","prix","longevite","jeux","resistance","colors","zoom","filmWide"])
    expect(summary(a,b,key,true).rows).toHaveLength(1);
});

it("sépare la cohérence en vidéo et les limites rapportées en photo",()=>{
  const video=evidence("apple-iphone-18-pro",null);
  expect(video.colors.some(c=>c.text.includes("En vidéo"))).toBe(true);
  expect(evidence("apple-iphone-17",null).colors.some(c=>c.source==="Frandroid")).toBe(true);
  expect(evidence("samsung-galaxy-a17-5g",null).colors).toEqual([]);
});
it("compare la caméra principale sans remplacer la note de l’ensemble des objectifs",()=>{
  const mid=phone("samsung-galaxy-a56-5g",1),high=phone("samsung-galaxy-s25-ultra",5);
  const rows=summary(mid,high,"photo",true).rows;
  expect(rows.some(r=>r.title==="Objectif principal · 1×")).toBe(true);
  expect(rows.some(r=>r.title==="Photo")).toBe(true);
  expect(summary(mid,high,"general",true).rows.filter(r=>r.title.includes("1×"))).toHaveLength(0);
});

it("détaille la photo et la vidéo d’après DXOMARK et nuance l’avis",()=>{
  const s26=phone("samsung-galaxy-s26-ultra",5), ip=phone("apple-iphone-18-pro",4);
  const photo=summary(s26,ip,"photo",false);
  const titles=photo.rows.map(r=>r.title);
  expect(titles.slice(0,3)).toEqual(["Photo","Objectif principal · 1×","Couleurs et contraste"]);
  expect(photo.rows[0].win).toBe(ip.id);
  expect(photo.rows.find(r=>r.title==="Couleurs et contraste")!.body).toContain(s26.id+" — ");
  expect(photo.advice).toMatch(/171 contre 160 chez DXOMARK/);
  expect(photo.advice).toMatch(/affaire de goût/);
  const video=summary(s26,ip,"video",false);
  expect(video.rows.map(r=>r.title)).toContain("Mise au point");
  expect(video.advice).toMatch(/net avantage/);
  // Vues ciblées : la note DXOMARK de l’objectif concerné, chiffre le plus haut en premier.
  expect(summary(s26,ip,"filmMain",false).rows[0].body).toContain("189 contre 160");
  const general=summary(s26,ip,"general",false).rows;
  expect(general.some(r=>r.title==="Notre lecture photo et vidéo" && r.lead)).toBe(true);
  expect(general.some(r=>r.title.includes("1×"))).toBe(false);
});
