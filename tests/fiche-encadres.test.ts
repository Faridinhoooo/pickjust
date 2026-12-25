import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Contrôle structurel des classes partagées. Le rendu HTML réel est contrôlé à part sur la préproduction.
const read=(path:string)=>readFileSync(path,"utf8");
const fiche=read("src/app/telephone/[id]/page.tsx");
const video=read("src/components/VideoDetails.tsx");
const resultats=read("src/app/resultats/page.tsx");
const css=read("src/app/globals.css");

describe("harmonie des encadrés de la fiche",()=>{
  it("chaque note vidéo, mesure, absence de test et disclosure reçoit le même style",()=>{
    expect(video).toContain('gp-detail-group text-sm leading-relaxed');
    expect(video).toContain('key={n.url+n.text} className="gp-detail-card"');
    expect(video).toContain('<p className="gp-detail-card">Indices vidéo');
    expect(video).toContain('<p className="gp-detail-card text-muted">Nous n’avons pas encore de test');
    expect(video).toContain('<details className="gp-detail-card gp-detail-disclosure text-muted">');
  });
  it("le bloc presse utilise des cartes distinctes et préserve le cas inconnu",()=>{
    expect(fiche).toContain('gp-detail-group gp-detail-grid mt-4');
    expect(fiche).toContain('<div key={a} className="gp-detail-card">');
    expect(fiche).toContain('Pas assez de tests');
    expect(fiche).toContain('gp-detail-card text-muted text-sm">Pas encore assez de tests publiés');
  });
  it("les encadrés sont adaptatifs, compacts et les notes de résultats restent visibles",()=>{
    expect(css).toMatch(/\.gp-detail-group\s*\{[^}]*background:var\(--page\)[^}]*border:1px solid var\(--line\)/);
    expect(css).toMatch(/\.gp-detail-card\s*\{[^}]*background:var\(--panel\)[^}]*overflow-wrap:anywhere/);
    expect(css).toMatch(/\.gp-detail-disclosure > summary\s*\{[^}]*min-height:44px/);
    expect(css).toContain('grid-template-columns:repeat(3,minmax(0,1fr))');
    expect(resultats).toContain('gp-detail-card text-sm">\n              Envie de voir');
    expect(resultats).toContain('gp-detail-card text-xs text-muted">\n      Offres relevées');
  });
});
