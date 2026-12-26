import {expect, it} from 'vitest';
import {SCREEN_EVIDENCE, screenDominates, measuredScreenAlternatives} from '../src/lib/measured-screen-evidence';
import {type Answers, type Choice} from '../src/lib/engine';
import {model,offer} from './fixtures';
const a:Answers={budget:3000,conditions:['neuf'],priorities:['ecran','autonomie','fluidite'],os:'any'};
const phone=(id:string,total:number,kind:Choice['kind']='date'):Choice=>({model:model({id,configs:[]}),config:{id:id+'-256',storage_gb:256,ram_gb:12,offers:[]},offer:offer({id:id+'-offer',price:total}),total,shown:total,kind,why:'test'});
const m=(id:string)=>SCREEN_EVIDENCE.find(x=>x.modelId===id)!;
it('Mesures communes : iPhone et Samsung dominent OPPO sur affichage mais pas un vainqueur universel entre eux',()=>{expect(screenDominates(m('apple-iphone-18-pro-max'),m('oppo-find-x10-pro-max'))).toBe(true);expect(screenDominates(m('samsung-galaxy-s26-ultra'),m('oppo-find-x10-pro-max'))).toBe(true);expect(screenDominates(m('apple-iphone-18-pro-max'),m('samsung-galaxy-s26-ultra'))).toBe(false);expect(screenDominates(m('samsung-galaxy-s26-ultra'),m('apple-iphone-18-pro-max'))).toBe(false);});
it('Protocoles incompatibles et bornes de réflexion inconnues ne donnent aucune supériorité',()=>{expect(screenDominates({...m('apple-iphone-18-pro-max'),displayProtocol:'autre'},m('oppo-find-x10-pro-max'))).toBe(false);expect(screenDominates({...m('apple-iphone-18-pro-max'),reflectMax:NaN},m('oppo-find-x10-pro-max'))).toBe(false);});
it('Alternatives fondées sur la preuve, sans troisième rôle inventé, ni disparition des autres candidats',()=>{const f=phone('oppo-find-x10-pro-max',1399),i=phone('apple-iphone-18-pro-max',1629),s=phone('samsung-galaxy-s26-ultra',1569),u=phone('modele-inconnu',500);const eligible=[i,s,u],o=measuredScreenAlternatives(a,f,eligible);expect(o.map(x=>x.choice.model.id)).toEqual([i.model.id,s.model.id]);expect(eligible.length).toBe(3);expect(o.every(x=>x.choice.kind==='date')).toBe(true);});
it('Budget, état, prix vérifiés uniquement et priorité photo ne sont pas contournés',()=>{const f=phone('oppo-find-x10-pro-max',1399),i=phone('apple-iphone-18-pro-max',1629);expect(measuredScreenAlternatives({...a,budget:1500},f,[i])).toEqual([]);expect(measuredScreenAlternatives({...a,verifiedOnly:true},f,[i])).toEqual([]);expect(measuredScreenAlternatives({...a,priorities:['photo','video']},f,[i])).toEqual([]);i.offer.condition='reconditionne';expect(measuredScreenAlternatives(a,f,[i])).toEqual([]);});

it("la cadence quotidienne mesurée ne confond pas 60, 120 et un maximum 144/165 annoncé",()=>{
 const ref=m("oppo-find-x10-pro-max"),candidate=m("apple-iphone-18-pro-max");
 expect(ref.ordinaryHz).toBe(120);expect(candidate.ordinaryHz).toBe(120);
 expect(screenDominates({...candidate,ordinaryHz:60},ref)).toBe(false);
 expect(screenDominates({...ref,ordinaryHz:144},ref)).toBe(true); // uniquement si 144 est une véritable mesure quotidienne.
 expect(m("oneplus-15").ordinaryHz).toBe(120);
});
