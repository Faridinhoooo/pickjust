import { describe,it,expect } from "vitest";
import { catalogHref } from "../src/lib/catalogue-filters";
import { compareByRange, familiesOf, familyById, familyMatches, placeModel } from "../src/lib/families";
const apple=(name:string)=>({brand_id:"apple",name});
describe("Catalogue : navigation et familles Apple",()=>{
  it("Les SE sont intégrés aux iPhone classiques, avec leur vrai nom",()=>{
    const se=apple("iPhone SE (2022)");
    expect(placeModel(se).family?.id).toBe("apple-iphone");
    expect(placeModel(se).genLabel).toBe(se.name);
    expect(familiesOf("apple").map(x=>x.id)).toEqual(["apple-iphone-pliable","apple-iphone"]);
    expect(familyMatches(se,"apple-iphone")).toBe(true);
    expect(familyMatches(se,"apple-iphone-se")).toBe(true);
    expect(familyMatches(apple("iPhone 13"),"apple-iphone-se")).toBe(false);
    expect(familyById("apple-iphone-se")?.label).toBe("iPhone SE");
  });
  it("la génération, les variantes et le pliable restent distincts",()=>{
    const names=["iPhone 13","iPhone 14","iPhone SE (2022)","iPhone 13 Pro","iPhone Duo","iPhone 14 Pro Max"];
    expect(names.map(apple).sort(compareByRange(["apple"])).map(x=>x.name)).toEqual(["iPhone Duo","iPhone 14 Pro Max","iPhone 14","iPhone SE (2022)","iPhone 13 Pro","iPhone 13"]);
  });
  it("les filtres et la recherche restent dans l'URL et la pagination est réinitialisée",()=>{
    expect(catalogHref({marque:"apple",gamme:"apple-iphone-se",q:"SE",os:"ios",page:"2"},{reseau:"5g"})).toBe("/catalogue?marque=apple&gamme=apple-iphone-se&q=SE&os=ios&reseau=5g");
    expect(catalogHref({q:"Pixel",forme:"pliables",page:"3"},{tri:"recent"})).toBe("/catalogue/pliables?q=Pixel&tri=recent");
    expect(catalogHref({forme:"pliables",marque:"apple"},{forme:undefined})).toBe("/catalogue?marque=apple");
    expect(catalogHref({marque:"apple",q:"iPhone",os:"ios"},{os:undefined})).toBe("/catalogue?marque=apple&q=iPhone");
  });
});
