import { expect, it } from "vitest";
import { summarize, verdictOf, reviewSign, referenceReviewSource, reviewDisplayVerdict, reviewEditorialReference, reviewHasDissent, reviewVoteDetail, type Level, type ReviewSource } from "../src/lib/reviews";
import { quality, type Answers } from "../src/lib/engine";
import { model, TODAY } from "./fixtures";
const make = (source: string, host: string, autonomie: Level): ReviewSource => ({ source, url: `https://www.${host}/test-exact`, autonomie });
const fr = (v: Level) => make("Frandroid", "frandroid.com", v);
const ln = (v: Level) => make("Les Numériques", "lesnumeriques.com", v);
const nb = (v: Level) => make("Notebookcheck", "notebookcheck.net", v);
it("3 contre 3 : conserve le score historique, expose les six avis et le repère Frandroid", () => {
  const sources = [fr("tres_bon"), ln("correct"), nb("correct"), make("GSMArena","gsmarena.com","tres_bon"), make("PhoneArena","phonearena.com","correct"), make("01net","01net.com","tres_bon")];
  const r = summarize(sources).autonomie!;
  expect(r.verdict).toBe("correct"); // convention historique, pas un verdict consensuel
  expect(reviewSign(r.verdict)).toBe(0);
  expect(reviewDisplayVerdict(r)).toBe("partage");
  expect(reviewEditorialReference(r)?.publisher).toBe("Frandroid");
  expect(reviewEditorialReference(r)?.level).toBe("tres_bon");
  expect(r.count).toBe(6);
  expect(reviewVoteDetail(r)).toContain("3 avis « très bon »");
  expect(reviewVoteDetail(r)).toContain("3 avis « correct »");
  expect(reviewEditorialReference(summarize([...sources].reverse()).autonomie!)?.publisher).toBe("Frandroid");
});
it("1 contre 1 : préférence de source, pas de majorité ni de substitution d'une mesure", () => {
  const r = summarize([ln("tres_bon"), fr("faible")]).autonomie!;
  expect(r.verdict).toBe("partage");
  expect(reviewDisplayVerdict(r)).toBe("partage");
  expect(reviewEditorialReference(r)?.publisher).toBe("Frandroid");
  expect(reviewEditorialReference(r)?.level).toBe("faible");
  const a: Answers = { budget: 1000, priorities: ["autonomie"], conditions: ["neuf"], os: "any" };
  const config = { id: "phone-128", storage_gb: 128, ram_gb: 8, offers: [] };
  const m = model({ id:"phone", configs:[config], measured: { autonomy_h: 70 }, reviews: { autonomie: r } });
  const old = model({ id:"phone", configs:[config], measured: { autonomy_h: 70 }, reviews: { autonomie: {...r, editorial: null } } });
  expect(quality("autonomie", { model:m, config:m.configs[0], total:500 }, a,TODAY))
    .toEqual(quality("autonomie", { model:old, config:old.configs[0], total:500 }, a,TODAY));
});
it("Frandroid absent sur cet aspect : Les Numériques puis Notebookcheck, et pas un avis photo détourné", () => {
  const photoOnly = { source:"Frandroid", url:"https://www.frandroid.com/test-exact", photo:"tres_bon" as const };
  expect(reviewEditorialReference(summarize([photoOnly, nb("faible"), ln("correct")]).autonomie!)?.publisher).toBe("Les Numériques");
  const a = summarize([photoOnly, nb("tres_bon"), make("GSMArena","gsmarena.com","correct")]).autonomie!;
  expect(reviewEditorialReference(a)?.publisher).toBe("Notebookcheck");
  expect(referenceReviewSource([photoOnly], "autonomie")).toBeNull();
  expect(referenceReviewSource([photoOnly, ln("correct")], "autonomie")?.publisher).toBe("Les Numériques");
  expect(summarize([photoOnly, ln("correct")]).autonomie).toBe(undefined); // un test ne devient pas un score
});
it("majorité 4 contre 2 : la majorité l'emporte et la minorité reste visible", () => {
  const r = summarize([fr("faible"), ln("tres_bon"), nb("tres_bon"), make("GSMArena","gsmarena.com","tres_bon"), make("PhoneArena","phonearena.com","faible"), make("01net","01net.com","tres_bon")]).autonomie!;
  expect(r.verdict).toBe("tres_bon");
  expect(reviewDisplayVerdict(r)).toBe("tres_bon");
  expect(reviewEditorialReference(r)).toBeNull();
  expect(reviewHasDissent(r)).toBe(true);
  expect(reviewVoteDetail(r)).toContain("2 avis « faible »");
});
it("pas de majorité avec 2-2-1 : le média de référence ne peut imposer un avis minoritaire", () => {
  const r = summarize([fr("faible"), ln("tres_bon"), nb("correct"), make("GSMArena","gsmarena.com","tres_bon"), make("PhoneArena","phonearena.com","correct")]).autonomie!;
  expect(reviewDisplayVerdict(r)).toBe("partage");
  expect(reviewEditorialReference(r)?.publisher).toBe("Les Numériques");
  expect(reviewEditorialReference(r)?.level).toBe("tres_bon");
});
it("source imitant un média ou domaine non vérifié : pas de départage arbitraire", () => {
  const fake = make("Frandroid", "frandroid.com.evil.example", "tres_bon");
  const other = make("Inconnu", "inconnu.test", "faible");
  expect(reviewEditorialReference(summarize([fake,other]).autonomie!)).toBeNull();
  expect(referenceReviewSource([fake,nb("correct")],"autonomie")?.publisher).toBe("Notebookcheck");
});
it("un même média contradictoire ne sert pas au départage", () => {
  const r = summarize([fr("tres_bon"), { ...fr("correct"), url:"https://www.frandroid.com/autre-test" }, ln("correct")]).autonomie!;
  expect(r.count).toBe(2); // la note historique compte toujours une rédaction une fois
  expect(reviewEditorialReference(r)?.publisher).toBe("Les Numériques");
  expect(reviewDisplayVerdict(r)).toBe("partage");
});
it("unanimité sans fausse note supplémentaire", () => {
  const r=summarize([fr("tres_bon"),ln("tres_bon")]).autonomie!;
  expect(reviewHasDissent(r)).toBe(false);
  expect(reviewEditorialReference(r)).toBeNull();
  expect(reviewSign(r.verdict)).toBe(1);
});
it("verdictOf historique préservé sur toutes les suites de 1 à 6 avis", () => {
  const levels: Level[] = ["faible","correct","tres_bon"];
  const old = (xs: Level[]) => { if(xs.length<2)return null; for(const l of levels)if(xs.filter(x=>x===l).length*2>xs.length)return l; const indices=xs.map(l=>levels.indexOf(l)); return Math.max(...indices)-Math.min(...indices)>=2?"partage":levels[Math.min(...indices)]; };
  function walk(xs:Level[],n:number){ if(n===0){expect(verdictOf(xs)).toBe(old(xs));return;}for(const l of levels)walk([...xs,l],n-1); }
  for(let n=1;n<=6;n++)walk([],n);
});
