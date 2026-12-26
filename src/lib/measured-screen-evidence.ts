import type { Answers, Choice } from './engine';
/** Evidence records for exact tested devices. No invented aggregate score, no mixing of lab protocols. */
export interface ScreenMeasurement {
  modelId: string; url: string; source: string; checkedAt: string; variant: string;
  displayProtocol: string; nits: number; reflectMin: number; reflectMax: number; ordinaryHz: number;
  deltaE: number; batteryProtocol: string; batteryMinutes: number;
  surface?: "main"|"inner"; batteryOpenMinutes?:number; batteryClosedMinutes?:number;
}
const DISPLAY='Les Numériques — Calibrite Display Pro HL + CalMAN Ultimate / réflectance miroir';
const BATTERY='Les Numériques — viSer utilisation mixte';
const BATTERY_FOLD='Les Numériques — viSer moyenne usages écran ouvert et fermé';
const record=(m:Omit<ScreenMeasurement,'source'|'checkedAt'|'displayProtocol'|'batteryProtocol'>):ScreenMeasurement=>({...m,source:'Les Numériques',checkedAt:'2026-12-26',displayProtocol:DISPLAY,batteryProtocol:m.surface==="inner"?BATTERY_FOLD:BATTERY});
export const SCREEN_EVIDENCE:readonly ScreenMeasurement[]=[
 record({modelId:'oneplus-15',url:'https://www.lesnumeriques.com/telephone-portable/oneplus-15-p77357/test.html',variant:'OnePlus 15, essai France, 7300 mAh',nits:1564,reflectMin:47,reflectMax:100,ordinaryHz:120,deltaE:.94,batteryMinutes:1790}),
 record({modelId:'apple-iphone-18-pro-max',url:'https://www.lesnumeriques.com/telephone-portable/apple-iphone-18-pro-max-p78846/test.html',variant:'Version européenne nano-SIM',nits:2840,reflectMin:36,reflectMax:36,ordinaryHz:120,deltaE:1.69,batteryMinutes:1992}),
 record({modelId:'samsung-galaxy-s26-ultra',url:'https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s26-ultra-p76912/test.html',variant:'Mode standard, affichage confidentiel désactivé',nits:2600,reflectMin:27.9,reflectMax:27.9,ordinaryHz:120,deltaE:2.4,batteryMinutes:1574}),
 record({modelId:'oppo-find-x10-pro-max',url:'https://www.lesnumeriques.com/telephone-portable/oppo-find-x10-pro-max-p79030/test.html',variant:'France CPH2913, 7150 mAh',nits:1163,reflectMin:49,reflectMax:49,ordinaryHz:120,deltaE:1.07,batteryMinutes:1565}),
 record({modelId:'samsung-galaxy-z-fold8-ultra',url:'https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-fold-8-ultra-p78597/test.html',variant:'12 Go, écran interne, mode par défaut',surface:'inner',nits:2880,reflectMin:23.45,reflectMax:23.45,ordinaryHz:120,deltaE:2.15,batteryMinutes:1287,batteryOpenMinutes:1244,batteryClosedMinutes:1329}),
 record({modelId:'honor-magic-v5',url:'https://www.lesnumeriques.com/telephone-portable/honor-magic-v5-p76831/test.html',variant:'16 Go, 5820 mAh, écran interne, mode par défaut',surface:'inner',nits:1273.22,reflectMin:25,reflectMax:25,ordinaryHz:120,deltaE:2.65,batteryMinutes:1308,batteryOpenMinutes:1155,batteryClosedMinutes:1462}),

];
function screenComparable(candidate:ScreenMeasurement,reference:ScreenMeasurement):boolean {
  const n=[candidate.nits,reference.nits,candidate.reflectMin,candidate.reflectMax,reference.reflectMin,reference.reflectMax,candidate.ordinaryHz,reference.ordinaryHz,candidate.deltaE,reference.deltaE];
  return candidate.source===reference.source && (candidate.surface??"main")===(reference.surface??"main") && candidate.displayProtocol===reference.displayProtocol && n.every(Number.isFinite) &&
    candidate.nits>0 && reference.nits>0 && candidate.reflectMin>=0 && reference.reflectMin>=0 && candidate.reflectMax<=100 && reference.reflectMax<=100 &&
    candidate.reflectMin<=candidate.reflectMax && reference.reflectMin<=reference.reflectMax &&
    candidate.ordinaryHz>0 && reference.ordinaryHz>0 && candidate.deltaE>=0 && reference.deltaE>=0 && candidate.deltaE<=3 && reference.deltaE<=3;
}
export function screenDominates(candidate:ScreenMeasurement,reference:ScreenMeasurement):boolean {
  // Refuser toute comparaison même publication si le protocole diffère; bornes absentes = pas de preuve.
  if(!screenComparable(candidate,reference))return false;
  return candidate.nits>=reference.nits && candidate.reflectMax<=reference.reflectMin && candidate.ordinaryHz>=reference.ordinaryHz &&
    (candidate.nits>reference.nits||candidate.reflectMax<reference.reflectMin||candidate.ordinaryHz>reference.ordinaryHz);
}
/** Garde conservatrice : un écart minuscule ne suffit pas pour déplacer une recommandation.
 * Ces seuils sont des repères éditoriaux explicites (pas une précision instrumentale). */
function materialScreenWin(candidate:ScreenMeasurement,reference:ScreenMeasurement):boolean {
  return screenDominates(candidate,reference) && (candidate.nits>=reference.nits*1.10 || candidate.reflectMax+5<=reference.reflectMin || candidate.ordinaryHz>=reference.ordinaryHz+30);
}
function batteryComparable(candidate:ScreenMeasurement,reference:ScreenMeasurement):boolean {
  return candidate.source===reference.source && candidate.batteryProtocol===reference.batteryProtocol &&
    Number.isFinite(candidate.batteryMinutes) && Number.isFinite(reference.batteryMinutes) && candidate.batteryMinutes>0 && reference.batteryMinutes>0;
}
function batteryWin(candidate:ScreenMeasurement,reference:ScreenMeasurement):boolean {
  return batteryComparable(candidate,reference) && candidate.batteryMinutes-reference.batteryMinutes>=60 && candidate.batteryMinutes>=reference.batteryMinutes*1.10;
}
/** "Proche" n’est pas identique : les deux seuils (60 min ET 5 %) évitent une fausse égalité d’endurance. */
function batteryClose(candidate:ScreenMeasurement,reference:ScreenMeasurement):boolean {
  return batteryComparable(candidate,reference) && Math.abs(candidate.batteryMinutes-reference.batteryMinutes)<=60 &&
    Math.abs(candidate.batteryMinutes-reference.batteryMinutes)<=reference.batteryMinutes*.05;
}
export type ScreenTradeoff='reflets'|'luminosite'|'cadence';
function screenTradeoff(candidate:ScreenMeasurement,reference:ScreenMeasurement):ScreenTradeoff|null {
  if(!screenComparable(candidate,reference)||screenDominates(candidate,reference))return null;
  if(candidate.reflectMax+5<=reference.reflectMin && candidate.nits<reference.nits)return 'reflets';
  if(candidate.nits>=reference.nits*1.10 && candidate.reflectMin>reference.reflectMax)return 'luminosite';
  if(candidate.ordinaryHz>=reference.ordinaryHz+30 && (candidate.nits<reference.nits||candidate.reflectMin>reference.reflectMax))return 'cadence';
  return null;
}
export interface MeasuredPriorityLeader {choice:Choice; referenceChoice:Choice; measurement:ScreenMeasurement; reference:ScreenMeasurement; laterFluidityUnmeasured:boolean;batteryRelation:"better"|"close"}
/**
 * Comparaison ordonnée, sans toucher aux notes : une priorité écran + autonomie suivante peut être mieux documentée
 * par des mesures communes. Ne jamais promouvoir en cas de preuve absente, incompatible, petit écart ou montant
 * inadmissible. Un relevé daté peut être techniquement supérieur : il reste explicitement provisoire.
 * Les autres modèles, même non mesurés, restent admissibles. Si plusieurs challengers ne se départagent
 * pas entre eux, il n'y a pas de vainqueur forcé. Pour la fluidité restante, la cadence courante + indices de puce
 * ne prouvent pas la fluidité : ils ne servent qu'à écarter un recul technique manifeste, et la limite est affichée.
 */
export function measuredPriorityLeader(answers:Answers,ranked:Choice[],measurements=SCREEN_EVIDENCE):MeasuredPriorityLeader|null {
  const [primary,secondary,...later]=answers.priorities;
  const referenceChoice=ranked[0];
  if(primary!=='ecran'||secondary!=='autonomie'||later.some(p=>p!=='fluidite')||!referenceChoice||
     answers.range==='eco'||referenceChoice.offer.condition!=='neuf'||referenceChoice.total===null||referenceChoice.kind==='frais'||referenceChoice.total>answers.budget)return null;
  const reference=measurements.find(m=>m.modelId===referenceChoice.model.id);
  if(!reference)return null;
  const shortlist=ranked.slice(1).flatMap<MeasuredPriorityLeader>(choice=>{
    const recent=choice.kind==="verifie";
    // Le montant daté doit être un relevé exact admis en amont et rester daté. Aucune conversion en offre.
    const dated=choice.kind==="date" && !!choice.dated && choice.dated.configId===choice.config.id &&
      choice.dated.condition===choice.offer.condition && choice.dated.amount===choice.total && !answers.verifiedOnly;
    if(choice.offer.condition!=='neuf'||!answers.conditions.includes(choice.offer.condition)||(!recent&&!dated)||choice.total===null||
       choice.total>answers.budget||choice.config.storage_gb<=0||choice.offer.capacity_status!=='confirmee'||choice.offer.variant_check!=='ok'||choice.offer.stock==='rupture')return [];
    const measurement=measurements.find(m=>m.modelId===choice.model.id);
    if(!measurement||!materialScreenWin(measurement,reference))return [];
    const batteryRelation=batteryWin(measurement,reference)?"better":batteryClose(measurement,reference)?"close":null;
    if(!batteryRelation)return [];
    // Si le montant du challenger n'est qu'un repère et celui du premier est récent, un bénéfice d'autonomie
    // seulement équivalent ne suffit pas à le substituer. Ses mesures restent visibles comme alternative.
    if(dated&&referenceChoice.kind==="verifie"&&batteryRelation==="close")return [];
    // Le mode écran intérieur d’un pliable n’est jamais mélangé à une dalle classique; le rapport sépare ouvert/fermé.
    if((measurement.surface==="inner")!==(choice.model.form_factor==="pliable")||(reference.surface==="inner")!==(referenceChoice.model.form_factor==="pliable"))return [];
    // La cadence mesurée au quotidien qualifie l'écran, pas la réactivité réelle. Un écart important de puce
    // ou une donnée absente bloque la promotion; un indice proche n'est jamais présenté comme une mesure de fluidité.
    const fluidity=later.includes('fluidite');
    if(fluidity){
      const tier=choice.model.specs.chip_tier,refTier=referenceChoice.model.specs.chip_tier;
      const chip=choice.model.specs.chip_score,refChip=referenceChoice.model.specs.chip_score;
      if(typeof tier!=='number'||typeof refTier!=='number'||typeof chip!=='number'||typeof refChip!=='number'||
        ![tier,refTier,chip,refChip].every(Number.isFinite)||tier<refTier||refChip-chip>=10)return [];
    }
    return [{choice,referenceChoice,measurement,reference,laterFluidityUnmeasured:fluidity,batteryRelation}];
  });
  // Lorsqu’au moins deux écrans améliorent matériellement la référence, une autonomie réellement supérieure
  // (priorité 2) est plus documentée qu'une autonomie seulement proche. Les compromis d'écran restent exposés.
  const strong=shortlist.filter(c=>c.batteryRelation==="better");
  const peers=strong.length?strong:shortlist;
  const undominated=peers.filter(c=>!peers.some(other=>other!==c&&materialScreenWin(other.measurement,c.measurement)&&batteryWin(other.measurement,c.measurement)));
  return undominated.length===1?undominated[0]:null;
}
export interface MeasuredScreenAlternative {choice:Choice; candidate:ScreenMeasurement; reference:ScreenMeasurement; referenceName:string; batteryComparable:boolean;tradeoff:ScreenTradeoff|null;}
/** Ajoute une alternative documentée sur l'écran; ne modifie ni score, ni premier choix, ni budget.
 * `eligible` est fourni par podiumRemainder, donc déjà soumis aux critères/gamme. Prix et état de l'exemplaire restent tels quels. */
export function measuredScreenAlternatives(answers:Answers,first:Choice|undefined,eligible:Choice[],measurements=SCREEN_EVIDENCE):MeasuredScreenAlternative[] {
 if(answers.priorities[0]!=='ecran'||!first||first.offer.condition!=='neuf'||first.total===null||first.total>answers.budget||first.kind==='frais'||answers.range==='eco')return [];
 const base=measurements.find(m=>m.modelId===first.model.id);if(!base)return [];
 const out:MeasuredScreenAlternative[]=[];
 for(const c of eligible){
  if(c.model.id===first.model.id||c.offer.condition!=='neuf'||c.total===null||c.total>answers.budget||c.kind==='frais'|| (answers.verifiedOnly&&c.kind!=='verifie'))continue;
  const e=measurements.find(m=>m.modelId===c.model.id);if(!e)continue;
  const tradeoff=screenTradeoff(e,base);if(!screenDominates(e,base)&&!tradeoff)continue;
  out.push({choice:c,candidate:e,reference:base,referenceName:first.model.name,batteryComparable:batteryComparable(e,base),tradeoff});
 }
 // Tous les avantages prouvés sont exposés; pas de choix préordonné arbitrairement selon le prix ou la marque.
 return out;
}
