import {describe,it,expect} from "vitest";
import {historyReadiness,stats} from "../src/lib/price-history";
describe("Historique de prix purement informatif",()=>{
 it("un premier relevé est qualifié de premier relevé (0 jour écoulé, une observation)",()=>{
  const day=new Date().toISOString().slice(0,10),series={points:[[day,215.64]] as [string,number][],last:day};
  expect(stats(series).days).toBe(0);expect(historyReadiness(stats(series).days)).toBe("premier");
 });
 it("une tendance n’est admissible qu’après 14 jours calendaires de suivi",()=>{
  expect(historyReadiness(1)).toBe("en_cours");expect(historyReadiness(13)).toBe("en_cours");expect(historyReadiness(14)).toBe("suffisant");
 });
});
