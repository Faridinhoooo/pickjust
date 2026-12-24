import {it,expect} from "vitest";
import {runInNewContext} from "node:vm";
import {themeInitScript} from "../src/lib/theme";

it.each([null,"dark","light","inconnu","bloqué"])("thème initial avec stockage %s", value => {
  const root={dataset:{theme:"light"}};
  let metaColor="";
  const document={documentElement:root,querySelector:()=>({setAttribute:(name:string,value:string)=>{if(name==="content")metaColor=value;}})};
  const localStorage={getItem:()=>{if(value==="bloqué")throw Error("bloqué");return value;}};
  runInNewContext(themeInitScript,{document,localStorage});
  expect(root.dataset.theme).toBe(value==="dark"?"dark":"light");
  expect(metaColor).toBe(value==="dark"?"#15171c":"#fafafa");
});

// La balise est ajoutée par le script, sans concurrence avec les métadonnées gérées par Next.
it("crée la balise couleur avant l’affichage", () => {
  const root={dataset:{theme:"light"}};
  const attrs:Record<string,string>={};
  const meta={setAttribute:(name:string,value:string)=>{attrs[name]=value;}};
  const head={appendChild:(el:typeof meta)=>expect(el).toBe(meta)};
  const document={documentElement:root,querySelector:()=>null,createElement:(tag:string)=>{expect(tag).toBe("meta");return meta;},head};
  runInNewContext(themeInitScript,{document,localStorage:{getItem:()=>"dark"}});
  expect(attrs).toEqual({name:"theme-color",content:"#15171c"});
});
