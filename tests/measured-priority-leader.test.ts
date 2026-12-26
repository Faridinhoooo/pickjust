import {expect,it} from "vitest";
import {measuredPriorityLeader,measuredScreenAlternatives,SCREEN_EVIDENCE} from "../src/lib/measured-screen-evidence";
import {podiumChoices,podiumRemainder,topChoices,type Choice,type Answers} from "../src/lib/engine";
import {model,offer,support} from "./fixtures";
import {budgetOptions} from "../src/lib/advice";
const a:Answers={budget:3000,conditions:["neuf","reconditionne","occasion"],priorities:["ecran","autonomie","fluidite"],os:"any"};
const at=new Date("2026-12-26T00:57:53.656Z");
const mk=(id:string,total:number,kind:Choice["kind"],chip:number,tier:number=5):Choice=>{
 const specs={chip_score:chip,chip_tier:tier,refresh_hz:120,ltpo:true,screen_tech:"OLED",peak_nits:3000,screen_in:6.7,ppi:450,ram_gb:12,optical_zoom:3,ois:true,video:"4K à 60 i/s"};
 const c={id:id+"-256",storage_gb:256,ram_gb:12,offers:[]};
 // Synthetic prices fixture, exact total/date/state from private Preview logs when named actual device.
 // No merchant price breakdown inferred, no real offer inserted.
 return {model:model({id,configs:[c],specs,release_date:"2026-10-01",launchTier:3}),config:c,offer:offer({id:id+"-test",price:total,checked_at:kind==="date"?"2026-12-19T23:20:35.786Z":"2026-12-26T00:46:21.701Z",capacity_status:"confirmee",variant_check:"ok",stock:"inconnu"}),total,shown:total,kind,why:"fixture"};
};
const o=()=>mk("oppo-find-x10-pro-max",1399,"date",100);
const i=()=>mk("apple-iphone-18-pro-max",1629,"verifie",95);
const s=()=>mk("samsung-galaxy-s26-ultra",1569,"verifie",98);
it("le cas réel Preview: écran et autonomie mesurés favorisent iPhone, Samsung reste compromis de reflets",()=>{
 const ref=o(),candidate=i(),samsung=s();
 const decision=measuredPriorityLeader(a,[ref,candidate,samsung]);
 expect(decision?.choice.model.id).toBe(candidate.model.id);
 expect(decision?.referenceChoice.model.id).toBe(ref.model.id);
 expect(decision?.laterFluidityUnmeasured).toBe(true);
 expect(decision?.measurement.batteryMinutes).toBe(1992);
 expect(decision?.reference.batteryMinutes).toBe(1565);
 expect(measuredScreenAlternatives(a,candidate,[samsung]).map(x=>[x.choice.model.id,x.tradeoff])).toEqual([[samsung.model.id,"reflets"]]);
 expect(measuredPriorityLeader(a,[ref,samsung])?.batteryRelation).toBe("close"); // 9 min n’est pas une supériorité d’autonomie.
});
it("preuve indépendante du modèle : répliquer des mesures sur des identifiants fictifs donne la même décision",()=>{
 const ref=mk("fictif-reference",1000,"date",100),better=mk("fictif-mesure",1100,"verifie",95),unknown=mk("fictif-inconnu",700,"verifie",100);
 const record=(id:string,target:string)=>({...SCREEN_EVIDENCE.find(m=>m.modelId===id)!,modelId:target});
 const data=[record(o().model.id,ref.model.id),record(i().model.id,better.model.id)];
 expect(measuredPriorityLeader(a,[ref,unknown,better],data)?.choice.model.id).toBe(better.model.id);
 expect(measuredPriorityLeader(a,[unknown,ref,better],data)).toBeNull(); // score leader sans test: ne pas le rétrograder.
 expect(measuredPriorityLeader(a,[ref,better,unknown],[...data,{...data[1],modelId:unknown.model.id}])).toBeNull(); // deux challengers indépartageables.
});
it("pas de promotion si conditions, budget, offre exacte, stock ou indice technique contredisent la décision",()=>{
 const ref=o(),candidate=i();
 expect(measuredPriorityLeader({...a,budget:1500},[ref,candidate])).toBeNull();
 expect(measuredPriorityLeader({...a,range:"eco"},[ref,candidate])).toBeNull();
 expect(measuredPriorityLeader({...a,conditions:["reconditionne"]},[ref,candidate])).toBeNull();
 expect(measuredPriorityLeader({...a,priorities:["ecran","autonomie","photo"]},[ref,candidate])).toBeNull();
 expect(measuredPriorityLeader({...a,priorities:["ecran","fluidite","autonomie"]},[ref,candidate])).toBeNull();
 expect(measuredPriorityLeader(a,[ref,{...candidate,kind:"date"}])).toBeNull();
 expect(measuredPriorityLeader(a,[ref,{...candidate,offer:{...candidate.offer,stock:"rupture"}}])).toBeNull();
 expect(measuredPriorityLeader(a,[ref,{...candidate,offer:{...candidate.offer,variant_check:null}}])).toBeNull();
 expect(measuredPriorityLeader(a,[ref,mk(candidate.model.id,1629,"verifie",85)])).toBeNull();
 expect(measuredPriorityLeader(a,[ref,mk(candidate.model.id,1629,"verifie",99,4)])).toBeNull();
 expect(measuredPriorityLeader(a,[ref,{...candidate,model:{...candidate.model,specs:{...candidate.model.specs,chip_score:undefined}}}])).toBeNull();
});
it("fraîcheur et mérite technique sont distincts : une piste datée supérieure reste visible, jamais offerte comme actuelle",()=>{
 const ref={...o(),kind:"verifie" as const}, better=i();
 const dated:Choice={...better,kind:"date",dated:{id:"date-test",configId:better.config.id,condition:"neuf",seller:"fixture",url:"https://example.test/produit",price:better.shown,shipping:0,mandatoryFees:0,amount:better.total!,observedAt:"2026-12-19T23:20:00Z",sourceId:"test",method:"manuel"}};
 const decision=measuredPriorityLeader(a,[ref,dated]);
 expect(decision?.choice.kind).toBe("date");
 expect(decision?.batteryRelation).toBe("better");
 expect(measuredPriorityLeader({...a,verifiedOnly:true},[ref,dated])).toBeNull();
 expect(measuredScreenAlternatives(a,ref,[dated])[0]?.choice.kind).toBe("date");
 expect(measuredScreenAlternatives({...a,verifiedOnly:true},ref,[dated])).toEqual([]);
 const close={...dated,model:s().model,config:s().config,dated:{...dated.dated!,configId:s().config.id}};
 expect(measuredPriorityLeader(a,[ref,close])).toBeNull();
});
it("protocoles incomparables et petits écarts n'autorisent pas de réordonnancement",()=>{
 const ref=o(),candidate=i(),baseline=SCREEN_EVIDENCE.find(x=>x.modelId===ref.model.id)!,test=SCREEN_EVIDENCE.find(x=>x.modelId===candidate.model.id)!;
 for(const altered of [
   {...test,batteryProtocol:"autre"},
   {...test,displayProtocol:"autre"},
   {...test,reflectMax:NaN},
   {...test,nits:baseline.nits+1,reflectMin:baseline.reflectMin,reflectMax:baseline.reflectMax,ordinaryHz:baseline.ordinaryHz},
   {...test,batteryMinutes:baseline.batteryMinutes-120},
 ])expect(measuredPriorityLeader(a,[ref,candidate],[baseline,altered])).toBeNull();
});
it("pliables : écran intérieur comparé au même écran, autonomie moyenne proche et différences ouvert/fermé",()=>{
 const ref=mk("honor-magic-v5",1050.99,"date",91),candidate=mk("samsung-galaxy-z-fold8-ultra",2199,"verifie",98);
 ref.model.form_factor="pliable";candidate.model.form_factor="pliable";
 const decision=measuredPriorityLeader({...a,size:"pliable",sizeStrict:true},[ref,candidate]);
 expect(decision?.choice.model.id).toBe(candidate.model.id);
 expect(decision?.batteryRelation).toBe("close");
 expect(decision?.measurement.surface).toBe("inner");
 expect(decision?.measurement.batteryOpenMinutes).toBe(1244);
 expect(decision?.reference.batteryClosedMinutes).toBe(1462);
 // Jamais d’écran pliable interne comparé à la dalle d’un modèle classique.
 expect(measuredPriorityLeader(a,[o(),candidate])).toBeNull();
});
it("le podium met le choix mesuré devant le score indicatif sans éliminer le candidat daté ou les alternatives",()=>{
 const old=o(),best=i(),samsung=s();
 old.model.measured={autonomy_h:73.2};old.model.specs={...old.model.specs,refresh_hz:144,peak_nits:4500};
 best.model.measured={autonomy_h:62};samsung.model.measured={autonomy_h:55};
 for(const c of [old,best,samsung]){
  c.model.support=support({security_end:"2032-01-01",security_end_precision:"jour",security_end_confirmed:1});
  if(c.kind==="date")c.config.observations=[{id:"old-date",modelId:c.model.id,storageGb:256,condition:"neuf",seller:"fixture",url:"https://example.test/produit",country:"FR",currency:"EUR",price:c.shown,shipping:0,mandatoryFees:0,stock:"en_stock",offerType:"comptant",observedAt:"2026-12-19T23:20:35.786Z",importedAt:"2026-12-19T23:30:00Z",method:"manuel",sourceId:"test",proof:"fixture synthétique",variantCheck:"ok"}];
  else c.config.offers=[c.offer];
 }
 const pool=[old.model,best.model,samsung.model];
 expect(topChoices(a,pool,at)[0].model.id).toBe(old.model.id);
 const podium=podiumChoices(a,pool,at);
 expect(podium.map(c=>[c.model.id,c.role,c.kind])).toEqual([[best.model.id,"mesure","verifie"],[old.model.id,"reference","date"]]);
 expect(podium[0]?.roleReason).toContain("sans mesure directe comparable");
 expect(podium[0]?.roleReason).toContain("disponibilité à confirmer");
 const rest=podiumRemainder(a,pool,at,podium);
 expect(rest.map(c=>c.model.id)).toEqual([samsung.model.id]);
 expect(measuredScreenAlternatives(a,podium[0],rest).map(c=>c.tradeoff)).toEqual(["reflets"]);
 expect(budgetOptions(a,pool,at,podium)?.options).toEqual([]); // pas de supplément suggéré par la seule note estimée.
});
