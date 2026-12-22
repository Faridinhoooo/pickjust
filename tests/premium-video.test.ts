import {describe,it,expect} from "vitest";
import {topChoices, video4k60, type Answers} from "../src/lib/engine";
import {parseOppoSpecs} from "../scripts/oppo";
import {model,offer,support,TODAY} from "./fixtures";
import measures from "../data/sources/dxomark.json";
const answers:Answers={budget:1500,minStorage:512,conditions:["neuf"],priorities:["video","photo","fluidite"],os:"any",range:"haut"};
function phone(id:string,price:number,go:number,score:number,os:"ios"|"android",condition:"neuf"|"reconditionne"="neuf"){
 const dx=measures.mesures.find(m=>m.model_id===id)!;
 return model({id,os,form_factor:"classique",specs:{chip_score:score,chip_tier:5,screen_tech:"OLED",refresh_hz:120,video:"4K 60 ips",optical_zoom:3,ois:true,ram_gb:12},measured:{video_dxomark:dx.video,photo_dxomark:dx.photo},support:support({security_end:"2032-01-01",security_end_precision:"jour"}),configs:[{id:`${id}-${go}`,storage_gb:go,ram_gb:12,offers:[offer({id:`offre-${id}`,price,condition})]}]});
}
describe("Cas premium vidéo, photo, fluidité à 1 500 € et 512 Go",()=>{
 const pool=[phone("vivo-x300-pro",1303.30,512,94,"android"),phone("oppo-find-x10-pro-max",1399,512,98,"android"),phone("oppo-find-x9-pro",1240.99,512,94,"android"),phone("xiaomi-17-ultra",1124.93,512,95,"android"),phone("apple-iphone-17",1369,512,90,"ios"),phone("apple-iphone-18-pro",1479,256,96,"ios"),phone("apple-iphone-17-pro",1729,512,95,"ios"),phone("apple-iphone-16-pro-max",1409,512,88,"ios","reconditionne")];
 it("ne réserve pas une place à un système et conserve les trois meilleures notes des candidats admissibles",()=>{
  const c=topChoices(answers,pool,TODAY);
  expect(c.map(x=>x.model.id)).toEqual(["vivo-x300-pro","oppo-find-x10-pro-max","oppo-find-x9-pro"]);
  expect(c.every(x=>!x.diversity&&x.config.storage_gb>=512&&x.total!<=1500)).toBe(true);
 });
 it("autorise l’iPhone 18 Pro si le client accepte 256 Go et ne donne aucun bonus de marque",()=>{
  expect(topChoices({...answers,minStorage:256},pool,TODAY)[0].model.id).toBe("apple-iphone-18-pro");
 });
 it("ne confond pas un prix reconditionné et neuf",()=>{
  expect(topChoices({...answers,os:"ios"},pool,TODAY).map(x=>x.model.id)).toEqual(["apple-iphone-17"]);
  expect(topChoices({...answers,os:"ios",conditions:["neuf","reconditionne"]},pool,TODAY)[0].model.id).toBe("apple-iphone-16-pro-max");
 });
});
describe("Lecture des modes vidéo OPPO",()=>{
 it("récupère 4K 120/60 derrière 8K 30, au lieu de tronquer la fiche",()=>{
  const text="Appareil photo | Arrière | Grand angle : 200 Mpx OIS | Téléobjectif : 200 Mpx 3x OIS | Avant | 50 Mpx | Vidéo | Arrière | Vidéo 8K : 30 ips | Vidéo 4K : 120 ips, 60 ips, 30 ips | Vidéo 1080P : 120 ips, 60 ips, 30 ips | Vidéo 720P : 30 ips | Vidéo 4K RALENTI : 120 ips | Avant | Vidéo 4K : 60 ips | Puces";
  const p=parseOppoSpecs(text,"OPPO Find X10 Pro Max").specs;
  expect(p.video).toContain("4K : 120 ips, 60 ips, 30 ips");expect(video4k60(p)).toBe(true);expect(p.video).not.toContain("RALENTI");
 });
 it("ne prend pas une cadence ralenti ni avant pour la vidéo arrière standard",()=>{
  const p=parseOppoSpecs("Appareil photo | Arrière | 50 MP | Avant | 16 MP | Vidéo | Arrière | Vidéo 4K : 30 ips | Vidéo 4K RALENTI : 120 ips | Avant | Vidéo 4K : 60 ips | Puces","Test").specs;
  expect(video4k60(p)).toBe(false);
 });
});
