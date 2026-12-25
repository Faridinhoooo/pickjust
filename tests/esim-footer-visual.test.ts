import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
const read=(file:string)=>readFileSync(new URL(`../src/${file}`,import.meta.url),"utf8");

describe("eSIM et pied de page : présentation uniquement",()=>{
  it("conserve les destinations, le filtrage, les libellés et les états pressés",()=>{
    const finder=read("app/esim/Finder.tsx");
    const css=read("app/esim/travel.module.css");
    expect(finder).toContain('const presets=["DZ","SA","JP","US","MA","TR","TH"]');
    expect(finder).toContain('aria-pressed={selected?.code===code} onClick={()=>pick(selected?.code===code?"":name)}');
    expect(finder).toContain('aria-pressed={Number(gb)===n}');
    expect(finder).toContain('setGB(Number(gb)===n?"":String(n))');
    expect(finder).toContain('data-count={dataChoices.length}');
    expect(finder).toContain('onClick={reset}>Réinitialiser');
    expect(css).toContain('.countryPresets button[aria-pressed]:nth-child(n+5){grid-column:span 2}');
    expect(css).toContain('.dataPresets[data-count="5"] button:nth-of-type(n+4){grid-column:span 3}');
    expect(css).toContain('min-height:44px');
  });
  it("utilise le vert du badge pour le halo statique, sans changer l'offre ni ses termes",()=>{
    const voucher=read("app/esim/Voucher.tsx");
    const css=read("app/esim/travel.module.css");
    expect(css).toContain('.voucher{--voucher-green:#08623e;');
    expect(css).toContain('.voucher{--voucher-green:#a4efc6;');
    expect(voucher).toContain('id="conditions-simbye"');
    expect(voucher).toContain('Simbye · Partenaire affilié');
    expect(voucher).toContain('Hors numéros de téléphone et recharges de portefeuille. Non cumulable avec un autre code.');
    expect(voucher).toContain('GuidePhone peut toucher une commission si tu utilises ce code, même sans passer par un lien.');
    expect(voucher).toContain('navigator.clipboard.writeText(SIMBYE_CODE)');
  });
  it("garde tous les liens, l'information sur les prix et les affiliations du pied de page",()=>{
    const footer=read("components/SiteFooter.tsx");
    for (const href of ["/trouver","/catalogue","/comparer","/esim","/meilleurs-smartphones","/suivis","/a-propos","/couverture","/classement","/contact","/mentions-legales","/confidentialite","/mentions-legales#remuneration"]) expect(footer).toContain(`"${href}"`);
    expect(footer).toContain('href={`mailto:${CONTACT_EMAIL}`}');
    expect(footer).toContain('Les prix peuvent changer chez le vendeur : vérifie toujours le montant final avant de payer.');
    expect(footer).toContain('GuidePhone peut percevoir une commission via un lien ou le code Simbye, sans incidence sur le classement.');
    expect(footer).toContain('href="#top"');
  });
});
