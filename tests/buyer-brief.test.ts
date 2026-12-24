import {describe,it,expect} from "vitest";
import {buyerPoints, duelBuyerScope, priorityContext, rangeContext, secondaryComparison, videoEditorialPreference, type BuyerPhone} from "../src/lib/buyerBrief";
import {approvedReview} from "../src/lib/approvedReviews";
const p=(id:string,name:string,release:string,specs:Record<string,unknown>={}):BuyerPhone=>({id,name,release,specs,formFactor:"classique",editorial:approvedReview(id)});
describe("L'avis éditorial selon l'usage, séparé du classement",()=>{
  const a=p("samsung-galaxy-a07","Samsung Galaxy A07","2025-08",{screen_in:6.7,chip_gaming:10});
  const b=p("xiaomi-18-pro-max","Xiaomi 18 Pro Max","2026-09",{screen_in:6.9,chip_gaming:95});
  const apple=p("apple-iphone-18-pro-max","iPhone 18 Pro Max","2026-09",{screen_in:6.9});
  const s26=p("samsung-galaxy-s26-ultra","Galaxy S26 Ultra","2026-02",{screen_in:6.9});
  it("différencie les gammes et les années, sans comparer uniquement les notes",()=>{
    expect(rangeContext(a,b)).toContain("entrée de gamme de 2025");
    expect(rangeContext(a,b)).toContain("haut de gamme de 2026");
    expect(rangeContext(a,b)).toContain("pas dans la même catégorie");
    expect(rangeContext(apple,s26)).toContain("même gamme");
  });
  it("sélectionne les avis réellement approuvés dans l'ordre des priorités",()=>{
    const notes=buyerPoints(b,["autonomie","video"],"grand");
    expect(notes.map(x=>x.label)).toEqual(["Autonomie","Vidéo","Format souhaité"]);
    expect(notes[0].text).toBe(b.editorial!.sections[2].text);
    expect(notes[1].text).toBe(b.editorial!.sections[1].text);
    expect(notes[2].text).toContain("correspond");
    expect(priorityContext(["autonomie","video"],"grand")).toBe("Tu privilégies l’autonomie, puis la vidéo. Tu préfères un grand écran.");
  });
  it("donne un contexte jeu sans inventer des FPS, et n'oppose pas les capacités de batterie",()=>{
    expect(secondaryComparison(a,b,"jeux")).toContain("95/100 contre 10/100");
    expect(secondaryComparison({...a,specs:{battery_mah:5000}}, {...b,specs:{battery_mah:8500}},"autonomie")).toBe("");
    expect(secondaryComparison({...a,specs:{autonomy_h:40}}, {...b,specs:{autonomy_h:80}},"autonomie")).toContain("80 h");
  });
  it("s’appuie sur une remarque éditoriale de jeu même si l’indice graphique manque",()=>{
    const notes=buyerPoints({...b,specs:{}},["jeux","autonomie"]);
    expect(notes[0].label).toBe("Jeux");
    expect(notes[0].text).toContain("jeu soutenu peut provoquer de la chauffe");
    expect(buyerPoints(a,["jeux"])[0].text).toContain("jeux exigeants");
  });
  it("met en avant la préférence vidéo Apple seulement pour des références exactes et une génération comparable",()=>{
    expect(videoEditorialPreference(apple,s26,"video")).toContain("Frandroid");
    expect(videoEditorialPreference(s26,apple,"video")).toContain("iPhone 18 Pro Max");
    expect(videoEditorialPreference(apple,a,"video")).toBeNull();
    expect(videoEditorialPreference(apple,s26,"photo")).toBeNull();
    expect(videoEditorialPreference(apple,{...s26,release:"2024-01"},"video")).toBeNull();
    expect(videoEditorialPreference({...apple,editorial:undefined},s26,"video")).toBeNull();
  });
  it("ne donne pas d'avantage sur la base de caractéristiques inconnues",()=>{
    const unknown=p("x","Inconnu","",{});
    expect(secondaryComparison(unknown,b,"jeux")).toBe("");
    expect(buyerPoints(unknown,["autonomie","jeux"],"grand")).toEqual([]);
  });
  it("rappelle que l'autonomie réelle dépend de la batterie d'occasion",()=>{
    expect(buyerPoints({...b,condition:"reconditionne"},["autonomie"])[0].text).toMatch(/batterie|occasion|reconditionn/);
  });
});

describe("Portée de l’avis dans le comparateur",()=>{
  const phone=p("xiaomi-18-pro-max","Xiaomi 18 Pro Max","2026-09");
  it("réserve le profil général aux données de la vue d’ensemble",()=>{
    const full=duelBuyerScope("general",["photo","autonomie"],"grand");
    expect(full).toEqual({overview:true,questionnaire:true,order:["photo","autonomie"],format:"grand"});
    expect(buyerPoints(phone,["general"])[0].label).toBe("Profil");
  });
  it("réserve chaque rubrique au critère réellement choisi",()=>{
    for(const focus of ["photo","video","autonomie","ecran","prix","resistance"]){
      const scope=duelBuyerScope(focus,["photo","autonomie"],"grand");
      expect(scope).toEqual({overview:false,questionnaire:false,order:[focus],format:null});
      const points=buyerPoints(phone,scope.order,scope.format,{fallbackProfile:scope.overview});
      expect(points.some(point=>point.label==="Profil")).toBe(false);
      if(focus==="photo")expect(points).toEqual([{label:"Photo",text:phone.editorial!.sections.find(s=>s.label==="Photo")!.text}]);
      if(focus==="prix"||focus==="resistance")expect(points).toEqual([]);
    }
  });
  it("conserve le repli historique sur Profil hors du comparateur",()=>{
    expect(buyerPoints(phone,["prix"])[0].text).toBe(phone.editorial!.summary);
  });
});
