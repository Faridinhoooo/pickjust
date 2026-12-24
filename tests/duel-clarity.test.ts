import { sameBatteryProtocol } from "../src/lib/batteryProtocol";
import { expect,it } from "vitest";
import { summary,type DuelPhone } from "../src/lib/duelSummary";
const phone=(id:string,name:string,release:string,specs:Record<string,unknown>):DuelPhone=>({id,name,release,specs,months:null,price:null,storage:null,condition:"reconditionne",reviews:{}});
const se=phone("apple-iphone-se-2022","iPhone SE (2022)","2022-03-18",{battery_mah:2018,screen_in:4.7,refresh_hz:60,weight_g:144});
const pixel=phone("google-pixel-8a","Pixel 8a","2024-05-14",{battery_mah:4492,screen_in:6.1,refresh_hz:120,weight_g:188});
it("un duel documenté ouvre sur les usages, sans répéter la gamme ni tirer une conclusion de l’âge",()=>{
  for(const [a,b] of [[se,pixel],[pixel,se]]){
    const overview=summary(a,b,"general",false);
    expect(overview.advice).toContain("écran plus fluide");
    expect(overview.advice).toContain("Tom’s Guide");
    expect(overview.advice).not.toMatch(/le temps a réduit|ne compense pas|gamme au-dessus/i);
    expect(overview.rows.filter(r=>r.key==="generation")).toHaveLength(0);
    const battery=summary(a,b,"autonomie",false);
    expect(battery.rows.find(r=>r.key==="autonomie")).toMatchObject({win:"Pixel 8a",basis:"direct",label:"Net avantage"});
    expect(battery.advice).toContain("2 h 03");
    expect(battery.rows.find(r=>r.key==="autonomie")?.links?.[0]).toContain("tomsguide.com");
    expect(summary(a,b,"jeux",false).advice).toContain("meilleur résultat graphique");
  }
});
it("ne prête pas les mesures à une variante ni à une batterie différente",()=>{
  for(const p of [{...pixel,id:"google-pixel-8"},{...pixel,specs:{...pixel.specs,battery_mah:4000}}]){
    const row=summary(se,p,"autonomie",false).rows.find(r=>r.key==="autonomie");
    expect(row?.basis).not.toBe("direct");
    expect(row?.win).toBe("");
    expect(row?.label).not.toBe("Très proches");
  }
});
it("ne répète pas le contexte de gamme entre plusieurs duels",()=>{
  const s25=phone("samsung-galaxy-s25","Galaxy S25","2025-02-01",{battery_mah:4000,refresh_hz:120,weight_g:162});
  const a56=phone("samsung-galaxy-a56-5g","Galaxy A56","2025-03-01",{battery_mah:5000,refresh_hz:120,weight_g:198});
  for(const [a,b] of [[s25,a56],[pixel,s25],[se,pixel]]){
    const r=summary(a,b,"general",false);
    expect([r.advice,...r.rows.map(x=>x.body)].join(" ")).not.toMatch(/Le temps a réduit|sa date de sortie ne compense|joue dans une gamme au-dessus/i);
    expect(r.rows.filter(row=>row.key==="generation").length).toBeLessThanOrEqual(1);
  }
  expect(summary(se,pixel,"general",false).advice).not.toEqual(summary(s25,a56,"general",false).advice);
});

it("compare seulement les protocoles documentés : luminosité, usages et laboratoire",()=>{
 const protocol="Notebookcheck : navigation Wi-Fi v1.3 à 150 cd/m² et lecture locale Big Buck Bunny H.264 1080p";
 const a={source:"Notebookcheck",protocol:protocol+" ; runtimes mesurés dans le même laboratoire, distincts du protocole PhoneArena."};
 expect(sameBatteryProtocol(a,{...a,protocol:protocol+" ; valeurs comparatives du tableau Notebookcheck, heures arrondies à 0,1 h."})).toBe(true);
 expect(sameBatteryProtocol(a,{...a,protocol:a.protocol.replace("150 cd/m²","200 cd/m²")})).toBe(false);
 expect(sameBatteryProtocol(a,{...a,source:"PhoneArena"})).toBe(false);
 expect(sameBatteryProtocol(a,{...a,protocol:a.protocol.replace("150 cd/m²","")})).toBe(false);
 expect(sameBatteryProtocol(a,{...a,protocol:protocol+" ; autre luminosité"})).toBe(false);
 expect(sameBatteryProtocol({source:"Notebookcheck",protocol:"inconnu"},{source:"Notebookcheck",protocol:"inconnu"})).toBe(false);
});
