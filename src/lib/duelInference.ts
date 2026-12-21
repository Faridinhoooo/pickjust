import type { DuelPhone } from "./duelSummary";
import { reviewSign } from "./reviews";

type Axis = "photo" | "video";
type Reference = { id: string; name: string; year: number; lab?: number[]; dx?: Partial<Record<Axis, number>> };

// Bornes explicites : ne pas étendre automatiquement une règle aux futures gammes,
// aux pliables, ni à une autre variante du gagnant.
export function higherModels(id:string): Omit<Reference,"lab"|"dx">[] {
  const samsung = {id:"samsung-galaxy-s26", name:"Galaxy S26", year:2026};
  const ultra = {id:"samsung-galaxy-s26-ultra", name:"Galaxy S26 Ultra", year:2026};
  if (/^samsung-galaxy-a[0-5][0-7](-5g)?$/.test(id)) return [samsung,ultra];
  if (/^samsung-galaxy-s2[0-6](-plus|-fe)?$/.test(id)) return [ultra];
  if (/^samsung-galaxy-s2[0-4]-ultra$/.test(id)) return [ultra];
  if (/^apple-iphone-(x|xr|xs|xs-max|1[1-7](-mini|-plus)?|1[1-6]-pro(-max)?)$/.test(id))
    return [{id:"apple-iphone-17-pro",name:"iPhone 17 Pro",year:2025}];
  if (/^(redmi-(note-)?1[0-5](-pro(-plus)?)?(-5g)?|xiaomi-1[1-5]t(-pro)?)$/.test(id))
    return [{id:"xiaomi-15t-pro",name:"Xiaomi 15T Pro",year:2025},{id:"xiaomi-17-ultra",name:"Xiaomi 17 Ultra",year:2026}];
  if (/^xiaomi-1[1-7](-pro)?$/.test(id))
    return [{id:"xiaomi-17-ultra",name:"Xiaomi 17 Ultra",year:2026}];
  if (/^oppo-(a\d+|reno1[0-4](-pro|-f)?)(-5g)?$/.test(id))
    return [{id:"oppo-find-x9-pro",name:"Oppo Find X9 Pro",year:2025}];
  return [];
}

// Un seul saut. Les deux valeurs de chaque écart proviennent du même protocole.
// Aucun score n’est attribué au téléphone non mesuré.
export function estimate(winner:DuelPhone, target:DuelPhone, axis:Axis) {
  const a=winner.evidence, b=target.evidence;
  if (!a || !b || !target.release || winner.id===target.id) return;
  const year=Number(target.release.slice(0,4));
  const index=axis==="photo"?0:1;
  if (!year || (a.scores?.[index] && b.scores?.[index]) ||
      (a.rendu?.scores[axis] && b.rendu?.scores[axis])) return;
  if (reviewSign(winner.reviews[axis]?.verdict)<0 ||
      (winner.reviews[axis] && target.reviews[axis] &&
       reviewSign(winner.reviews[axis]?.verdict)<reviewSign(target.reviews[axis]?.verdict))) return;
  const candidates=[];
  for (const ref of b.references ?? []) {
    if (year>ref.year || ref.id===winner.id || ref.id===target.id) continue;
    const tests=[
      ["PhoneArena",a.scores?.[index],ref.lab?.[index],b.scores?.[index]],
      ["DXOMARK",a.rendu?.scores[axis],ref.dx?.[axis],b.rendu?.scores[axis]]
    ] as const;
    if (tests.some(([,x,y,z])=>y && ((x && y-x>=4) || (z && z>y)))) continue;
    for (const [lab,x,y] of tests) {
      if (!x || !y || x-y<6) continue;
      candidates.push({name:ref.name,lab,x,y});
    }
  }
  // Privilégier la référence la plus exigeante parmi les écarts significatifs.
  return candidates.sort((p,q)=>(p.x-p.y)-(q.x-q.y))[0];
}
