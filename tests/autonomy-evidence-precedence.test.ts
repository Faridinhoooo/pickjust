import {expect, it} from 'vitest';
import {quality,rawMetric, type Answers, type TechnicalEntry} from '../src/lib/engine';
import {summarize,type Level,type ReviewSource} from '../src/lib/reviews';
const today=new Date('2026-12-25T23:08:00Z');
const a:Answers={budget:1000,os:'any',conditions:['neuf'],priorities:['autonomie']};
const sources=(x:Level,y:Level):ReviewSource[]=>[{source:'Frandroid',url:'https://www.frandroid.com/test/exact',autonomie:x},{source:'Les Numériques',url:'https://www.lesnumeriques.com/exact/test.html',autonomie:y}];
function tech(hours:number|null,x:Level,y:Level):TechnicalEntry {return {model:{specs:{battery_mah:7000},measured:hours==null?{}:{autonomy_h:hours},reviews:summarize(sources(x,y)),support:null,form_factor:'classique'},config:{ram_gb:12},total:500};}
it('Le jugement favorable ou défavorable ne multiplie pas les heures mesurées EPREL',()=>{for(const r of ['tres_bon','correct','faible'] as const){const e=tech(73.2,r,r);expect(rawMetric('autonomie',e,a,today)).toBe(73.2);expect(quality('autonomie',e,a,today)).toEqual({value:(73.2-35)/50,coverage:'mesure'});}});
it('Un appareil avec une meilleure mesure EPREL garde son avantage quelle que soit la synthèse éditoriale',()=>{const better=quality('autonomie',tech(70,'faible','faible'),a,today);const worse=quality('autonomie',tech(60,'tres_bon','tres_bon'),a,today);expect((better.value??0)>(worse.value??0)).toBe(true);});
it('Aucune conversion viSer en EPREL : deux sources concordantes sans mesure restent une estimation',()=>{const e=tech(null,'tres_bon','tres_bon');expect(quality('autonomie',e,a,today)).toEqual({value:.6,coverage:'estimation'});});
it('Sans consensus ni mesure, la capacité reste une estimation sans majoration par un avis',()=>{const e=tech(null,'tres_bon','faible');expect(quality('autonomie',e,a,today).coverage).toBe('estimation');});
