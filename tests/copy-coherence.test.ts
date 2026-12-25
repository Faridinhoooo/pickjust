import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source=(p:string)=>readFileSync(new URL(`../src/${p}`,import.meta.url),"utf8");

describe("Libellés publics : lecture et fiabilité",()=>{
  it("le dernier import n'est pas présenté comme la date de tous les prix",()=>{
    const home=source("app/page.tsx");
    expect(home).toContain("Dernière mise à jour des données : {dateTimeFr(updated)}");
    expect(home).not.toContain("Prix actualisés le {dateTimeFr(updated)}");
    expect(home).toContain("href=\"/couverture\"");
    expect(home).toContain("Recherche un modèle ou une marque, filtre par prix et compare les smartphones.");
  });
  it("les pistes sans prix fiable n'assimilent ni un montant à un prix récent ni celui-ci à une offre",()=>{
    const results=source("app/resultats/page.tsx");
    const block=results.slice(results.indexOf("function ElsewhereSection("),results.indexOf("function OccasionAdvice("));
    expect(block).toContain("ne sont pas des offres vérifiées aujourd&apos;hui");
    expect(block).toContain("Vérifie le prix actuel, les frais et la disponibilité chez les vendeurs.");
    expect(block).toContain("Montant relevé :");
    expect(block).not.toContain("Dernier prix relevé :");
    expect(block).not.toContain("passe sous ton budget");
    expect(block).toContain('title="Rechercher chez les vendeurs"');
    expect(block).toContain("lien neutre, sans affiliation");
    expect(block).toContain("En rupture chez");
    expect(block).toContain("Prix « à partir de » seulement");
    expect(block).toContain("Prix à actualiser");
  });
  it("une recherche externe reste identifiée comme telle et les repères historiques gardent leurs réserves",()=>{
    expect(source("app/telephone/[id]/page.tsx")).toContain('title={currentBest !== null ? "Comparer les prix ailleurs" : "Rechercher chez les vendeurs"}');
    const buying=source("components/BuyingLink.tsx");
    expect(buying).toContain("Dernier prix relevé le {dateFr(ref.day)}");
    expect(buying).toContain("Ce relevé historique peut provenir d’un autre vendeur. Vérifie le prix actuel et les frais.");
    expect(buying).toContain("Vérifie le vendeur, la capacité et le prix livré sur la fiche. L’offre peut changer.");
    expect(source("components/ShopLinks.tsx")).toContain("Liens de recherche neutres, sans affiliation : GuidePhone ne touche aucune commission.");
  });
  it("les CTA de même destination utilisent la même action sans changer leur style",()=>{
    expect(source("components/CompareView.tsx")).toContain('href="/catalogue" className="btn btn-ghost">Explorer le catalogue');
    expect(source("app/suivis/SuivisList.tsx")).toContain('href="/catalogue" className="btn btn-primary mt-4">Explorer le catalogue');
  });
});
