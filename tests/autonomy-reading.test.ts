import { describe,it,expect } from "vitest";
import { autonomyReading, hasEditorialAutonomy } from "../src/lib/autonomyReading";
import { approvedReview } from "../src/lib/approvedReviews";
import { summary, type DuelPhone } from "../src/lib/duelSummary";
const section=(id:string)=>approvedReview(id)!.sections.find(s=>s.label==="Autonomie")!.text;
const phone=(id:string,name:string,hours:number,mah:number):DuelPhone=>({id,name,release:"2026-09",months:null,specs:{autonomy_h:hours,battery_mah:mah},reviews:{},price:null,storage:null,condition:null});
describe("Autonomie quotidienne avant les mesures normalisées",()=>{
  it("sépare un usage classique observé de la lecture vidéo mesurée",()=>{
    const a=autonomyReading(section("samsung-galaxy-s23"));expect(a.practical.join(" ")).toContain("un jour et demi d’usage classique");
    const b=autonomyReading(section("google-pixel-9a"));expect(b.practical.join(" ")).toContain("usage mixte");expect(b.supplemental.join(" ")).toContain("17 h 27");
  });
  it("ne transforme pas la mesure simulée de Xiaomi en durée réelle quotidienne",()=>{
    const a=autonomyReading(section("xiaomi-18-pro"));expect(a.practical).toEqual([]);expect(a.supplemental.join(" ")).toContain("21 h 58 en usage simulé");expect(a.supplemental.join(" ")).toContain("6000 mAh");
  });
  it("met en avant un constat qualitatif sans inventer une durée quotidienne",()=>{
    const result=autonomyReading(section("google-pixel-11"));
    expect(result.practical).toEqual([]);
    expect(result.observations.join(" ")).toContain("autonomie en progrès");
    expect(result.supplemental.join(" ")).toContain("1 h 31");
  });
  it("garde la mesure précise et la réserve de batterie sans inventer des jours",()=>{
    const a=autonomyReading(section("oneplus-15r"));expect(a.supplemental.join(" ")).toContain("PCMark");expect(a.practical.join(" ")).not.toContain("23 h 13");
  });
  it("garde un temps d’écran cumulé en usage réel, sans le confondre avec un test continu",()=>{
    const a=autonomyReading(section("motorola-moto-g37-power"));
    // Le second test a une attribution autonome après le point-virgule.
    expect(a.practical.join(" ")).toContain("trois jours dans son usage");
    expect(a.supplemental.join(" ")).toContain("PCMark");
    const b=autonomyReading("Trois jours dans son usage avec dix heures d’écran. Le test PCMark dure 22 h 24.");
    expect(b.practical.join(" ")).toContain("Trois jours dans son usage");
    expect(b.supplemental.join(" ")).toContain("PCMark");
  });
  it("ne confond pas avec du réel un usage mixte simulé même s'il est traduit en jours",()=>{
    const result=autonomyReading(section("honor-400"));
    expect(result.practical.join(" ")).not.toContain("25 h 06");
    expect(result.supplemental.join(" ")).toContain("usage mixte simulé");
    const other=autonomyReading(section("nothing-phone-4a-pro"));
    expect(other.practical.join(" ")).not.toContain("24 h 27");
    expect(other.supplemental.join(" ")).toContain("usage simulé");
  });
  it("qualifie l’avantage du Xiaomi face au Pixel par l’étiquette européenne et non le laboratoire individuel",()=>{
    const result=summary(phone("xiaomi-18-pro","Xiaomi 18 Pro",67,6000),phone("google-pixel-11","Pixel 11",49,4985),"autonomie",false);
    const row=result.rows.find(r=>r.key==="autonomie")!;
    expect(row.basis).toBe("eprel");expect(row.body).toContain("67 h");expect(row.body).toContain("49 h");expect(row.body).not.toContain("Aucune mesure en usage réel");expect(result.advice).toContain("observations des testeurs");expect(result.headToHead[0].detail).toContain("21 h 58 contre 17 h 11");expect(result.headToHead[0].detail).toContain("4 h 47");
  });
});


describe("autonomie unique sur une fiche", () => {
  it("reconnaît l’avis d’autonomie validé de l’iPhone 16e", () => {
    expect(hasEditorialAutonomy({ sections: [{ label: "Autonomie", text: section("apple-iphone-16e") }] })).toBe(true);
  });
  it("préserve le bloc de repli si l’avis manque ou n’explique pas l’autonomie", () => {
    expect(hasEditorialAutonomy(null)).toBe(false);
    expect(hasEditorialAutonomy({ sections: [{ label: "Photo", text: "Très bon" }] })).toBe(false);
    expect(hasEditorialAutonomy({ sections: [{ label: "Autonomie", text: "  " }] })).toBe(false);
  });
});
