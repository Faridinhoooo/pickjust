import {describe,it,expect} from "vitest";
import {watchPriceStatus,type WatchPrice} from "../src/lib/price-watch";
const o=(amount:number,kind:WatchPrice["kind"]):WatchPrice=>({amount,kind,seller:"Fixture",url:"https://example.test/"});
describe("Alerte de prix livré vérifié",()=>{
 it("ne déclare pas une cible atteinte lorsque les frais restent inconnus",()=>{
   const s=watchPriceStatus({reconditionne:o(215.64,"hors_frais")},220);
   expect(s.reached).toBe(false);expect(s.unconfirmed?.amount).toBe(215.64);expect(s.confirmed).toBeNull();
 });
 it("trouve une offre totale masquée par un prix hors frais",()=>{
   expect(watchPriceStatus({neuf:o(190,"hors_frais"),neufTotal:o(220,"total")},225).reached).toBe(true);
   expect(watchPriceStatus({neuf:o(190,"hors_frais"),neufTotal:o(220,"total")},200).reached).toBe(false);
 });
 it("ne décide pas sur un prix de départ et respecte le prix cible exact",()=>{
   expect(watchPriceStatus({neuf:o(99,"depart")},100).reached).toBe(false);
   expect(watchPriceStatus({neuf:o(100,"total")},100).reached).toBe(true);
 });
});
