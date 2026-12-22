import {describe,it,expect} from "vitest";
import {launchRangeLabel, launchPosition, phoneIntroduction} from "../src/lib/phonePresentation";
import {approvedReview} from "../src/lib/approvedReviews";
const phone = (id:string,name:string,brand:string,releaseLabel:string|null,chip_score?:number) => ({id,name,brand,releaseLabel,form:"classique",specs:chip_score===undefined?{}:{chip_score},summary:approvedReview(id)?.summary});
describe("Positionnement à la sortie et puissance aujourd’hui",()=>{
  it("ne transforme pas un iPhone 12 Pro Max haut de gamme de 2020 en milieu de gamme de 2020",()=>{
    const text=phoneIntroduction(phone("apple-iphone-12-pro-max","iPhone 12 Pro Max","Apple","2020",50));
    expect(text).toContain("lancé en 2020 comme un smartphone haut de gamme d'Apple");
    expect(text).toContain("puissance se situe aujourd’hui au niveau du milieu de gamme");
  });
  it("précise le positionnement de l'avis éditorial pour les familles mixtes",()=>{
    expect(launchRangeLabel("samsung-galaxy-a57-5g",approvedReview("samsung-galaxy-a57-5g")?.summary)).toBe("Milieu de gamme supérieur");
    expect(launchRangeLabel("redmi-note-17",approvedReview("redmi-note-17")?.summary)).toBe("Entrée de gamme");
    expect(launchRangeLabel("poco-f8-ultra",approvedReview("poco-f8-ultra")?.summary)).toBe("Haut de gamme");
    expect(launchPosition("poco-f8-ultra","2025-11",approvedReview("poco-f8-ultra")?.summary)).toMatchObject({tier:3,top:true});
  });
  it("ne prétend pas connaître le classement de puissance sans indice",()=>{
    expect(phoneIntroduction(phone("apple-iphone-18-pro-max","iPhone 18 Pro Max","Apple","novembre 2026"))).not.toContain("puissance se situe");
    expect(phoneIntroduction(phone("inconnu","Inconnu","Autre",null,50))).not.toContain("gamme");
  });
  it("ne répète pas la gamme si puissance et positionnement sont cohérents",()=>{
    expect(phoneIntroduction(phone("samsung-galaxy-a07","Galaxy A07","Samsung","2025",20))).toContain("d’entrée de gamme");
    expect(phoneIntroduction(phone("samsung-galaxy-a07","Galaxy A07","Samsung","2025",20))).not.toContain("aujourd’hui");
  });
});
