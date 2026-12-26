import {it,expect} from "vitest";
import {runInNewContext} from "node:vm";
import {themeInitScript,restoreSavedTheme} from "../src/lib/theme";

it.each([null,"dark","light","inconnu","bloqué"])("thème initial avec stockage %s", value => {
  const root={dataset:{theme:"light"}};
  let metaColor="";
  const document={documentElement:root,querySelector:()=>({setAttribute:(name:string,value:string)=>{if(name==="content")metaColor=value;}})};
  const localStorage={getItem:()=>{if(value==="bloqué")throw Error("bloqué");return value;}};
  runInNewContext(themeInitScript,{document,localStorage});
  expect(root.dataset.theme).toBe(value==="dark"?"dark":"light");
  expect(metaColor).toBe(""); // La couleur SSR reste intacte jusqu’au montage.
});

// Le bootstrap ne crée ni ne modifie la méta gérée par React.
it("ne crée pas de balise pendant l’hydratation", () => {
  const root={dataset:{theme:"light"}};
  const document={documentElement:root,querySelector:()=>{throw Error("méta SSR intacte")},createElement:()=>{throw Error("injection DOM interdite")}};
  runInNewContext(themeInitScript,{document,localStorage:{getItem:()=>"dark"}});
  expect(root.dataset.theme).toBe("dark");
});

it.each([["light","dark","dark"],["dark","light","light"],["dark",null,"dark"],["light","inconnu","light"],["dark","bloqué","dark"]] as const)("récupération avec racine %s et stockage %s", (initial,saved,expected) => {
  const root={dataset:{theme:initial}};
  let metaColor="";
  const doc={documentElement:root,querySelector:()=>({setAttribute:(name:string,value:string)=>{if(name==="content")metaColor=value;}})} as unknown as Parameters<typeof restoreSavedTheme>[0];
  const result=restoreSavedTheme(doc,()=>{if(saved==="bloqué")throw Error("bloqué");return saved;});
  expect(result).toBe(expected);
  expect(root.dataset.theme).toBe(expected);
  expect(metaColor).toBe(expected==="dark"?"#15171c":"#fafafa");
});
