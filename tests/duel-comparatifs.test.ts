import {quality} from "../src/lib/engine";
import {parseAnswers} from "../src/lib/answers";
import {FIGE,fictif} from "./fixtures/classement/profils";
import {it,expect} from "vitest";
import {summary,type DuelPhone} from "../src/lib/duelSummary";
import comparisons from "../data/sources/duel-comparatifs.json";

function phone(id:string,specs:Record<string,unknown>):DuelPhone{
  return {id,name:id,months:null,specs,price:null,storage:null,condition:null,reviews:{}};
}

it("signale le téléobjectif du S22+ face au A57 dans les deux sens",()=>{
  const s=phone("samsung-galaxy-s22-plus",{optical_zoom:3,cameras:"50 Mpx + 12 Mpx + 10 Mpx"});
  const a=phone("samsung-galaxy-a57-5g",{optical_zoom:1,cameras:"50 Mpx + 12 Mpx + 5 Mpx"});
  for(const [x,y] of [[s,a],[a,s]]) {
    for(const mode of ["general","photo","zoom"]) {
      const result=summary(x,y,mode,false);
      expect(result.headToHead[0].detail).toContain("téléobjectif 3×");
      expect(result.rows.find(r=>r.title==="Portée du zoom")?.win).toBe(s.id);
    }
    expect(summary(x,y,"video",false).headToHead).toHaveLength(0);
  }
});

it("réserve chaque comparatif aux modèles et aux batteries testés",()=>{
  for(const note of comparisons){
    const [x,y]=note.models.map((id,i)=>phone(id,{battery_mah:note.capacities?.[i]}));
    expect(note.links.every(url=>new URL(url).protocol==="https:")).toBe(true);
    for(const [a,b] of [[x,y],[y,x]]){
      expect(summary(a,b,"general",false).headToHead).toContainEqual(note);
      if(note.capacities) expect(summary(a,{...b,specs:{battery_mah:1}},"general",false).headToHead).not.toContainEqual(note);
    }
  }
});

it("explique une grande capacité sans déduire le vainqueur",()=>{
  const a=phone("alpha",{battery_mah:7000}),b=phone("beta",{battery_mah:5000});
  const rows=summary(a,b,"autonomie",false).rows;
  const row=rows.find(r=>r.body.includes("grande capacité"));
  expect(row?.win).toBe("");
  expect(row?.body.replace(/\s/g,"")).toContain("5000mAh");
});

it("valorise le zoom optique dans la note équipement photo à caractéristiques égales",()=>{
  const answers=parseAnswers({budget:"500",prio:"photo"})!;
  const score=(zoom:number)=>{
    const model=fictif({id:"test-zoom",price:450,specs:{optical_zoom:zoom,cameras:"50 Mpx principal",ois:true}});
    return quality("photo",{model,config:model.configs[0] as never,total:450},answers,FIGE).value!;
  };
  expect(score(3)).toBeGreaterThan(score(1));
});
