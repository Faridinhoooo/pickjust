import {it,expect} from "vitest";
import {summary,type DuelPhone} from "../src/lib/duelSummary";
import {estimate} from "../src/lib/duelInference";
import {evidence} from "../src/lib/duelEvidence";

function phone(id:string,year=2026):DuelPhone {
  return {id,name:id,release:year+"-02",months:null,specs:{},reviews:{},evidence:evidence(id,null),
    price:null,storage:null,condition:null};
}

it("utilise un modèle supérieur mesuré sans attribuer son score au A57",()=>{
  const ip=phone("apple-iphone-18-pro-max"), a=phone("samsung-galaxy-a57-5g");
  for(const [x,y] of [[ip,a],[a,ip]]){
    for(const axis of ["photo","video"]){
      const duel=summary(x,y,axis,false);
      expect(duel.rows[0]).toMatchObject({label:"Avantage probable",win:ip.id});
      expect(duel.rows[0].body).toContain("Galaxy S26");
      expect(duel.advice).toContain("probable");
    }
    expect(summary(x,y,"autonomie",false).rows.some(r=>r.label==="Avantage probable")).toBe(false);
  }
  expect(a.evidence?.scores).toBeUndefined();
});

it("ne propage ni une déduction ni une victoire à une variante future",()=>{
  const ip=phone("apple-iphone-18-pro-max"), a=phone("samsung-galaxy-a57-5g");
  expect(estimate(ip,phone("samsung-galaxy-a57-5g",2028),"video")).toBeUndefined();
  expect(estimate(ip,phone("samsung-galaxy-s26-ultra"),"video")).toBeUndefined();
  expect(estimate(ip,phone("redmi-note-13",2024),"video")?.name).toContain("Xiaomi");
  expect(estimate(ip,phone("oppo-reno12",2024),"video")?.name).toContain("Oppo");
  expect(estimate(a,phone("oppo-reno12",2024),"video")).toBeUndefined();
  expect(estimate(ip,phone("samsung-galaxy-z-fold7"),"photo")).toBeUndefined();
});

it("préfère légèrement le S26 Ultra face au S25 Ultra en vidéo et garde les scores DXOMARK",()=>{
  const s=phone("samsung-galaxy-s26-ultra"), old=phone("samsung-galaxy-s25-ultra",2025);
  for(const [a,b] of [[s,old],[old,s]]){
    const row=summary(a,b,"video",false).rows[0];
    expect(row).toMatchObject({win:s.id,label:"Légère avance"});
    expect(row.body).toContain("\nÀ résultats proches");
    expect(row.body).toContain("153");
    expect(row.body).toContain("150");
  }
  s.evidence!.rendu={...s.evidence!.rendu!,scores:{photo:160,video:120}};
  expect(summary(s,old,"video",false).rows[0].win).toBe(old.id);
});
