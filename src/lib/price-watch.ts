import { withinCents } from "./money";
import type { PriceKind } from "./price";
export interface WatchPrice {amount:number; kind:PriceKind; seller:string; url:string}
export interface WatchPrices {neuf?:WatchPrice; reconditionne?:WatchPrice; neufTotal?:WatchPrice; reconditionneTotal?:WatchPrice}
/** An alert is reached only by a confirmed total; a displayed amount excluding unknown fees is not a guarantee. */
export function watchPriceStatus(p:WatchPrices|undefined,target:number) {
  const prices=[p?.neuf,p?.reconditionne,p?.neufTotal,p?.reconditionneTotal].filter((x):x is WatchPrice=>!!x&&x.kind!=="depart");
  const cheapest=(xs:WatchPrice[])=>xs.sort((a,b)=>a.amount-b.amount)[0]??null;
  const confirmed=cheapest(prices.filter(x=>x.kind==="total"));
  const unconfirmed=cheapest(prices.filter(x=>x.kind==="hors_frais"));
  const reached=confirmed!==null&&withinCents(confirmed.amount,target);
  return {confirmed,unconfirmed,reached};
}
