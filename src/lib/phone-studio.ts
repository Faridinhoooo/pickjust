import { studioFinishes } from "./studio-finishes";
import { details } from "./studio-details";
import type { phoneShape } from "./phone-shape";
import { studio, type Disc, type Studio } from "./galaxy-studio";

type Shape = ReturnType<typeof phoneShape>;
// Nuances indicatives des illustrations, indépendantes du stock marchand.
const palette: Record<string,[string,string]> = {
  apple:["#aeafba","#607699"], google:["#c5d5c8","#66948e"], samsung:["#a5aecb","#a9bbee"],
  xiaomi:["#b6c3be","#547e78"], redmi:["#b2b8d7","#7163a7"], poco:["#edc453","#e68333"],
  oppo:["#bfcec4","#629389"], oneplus:["#465952","#397b6c"], honor:["#c9dfe2","#749fc7"],
  motorola:["#516c81","#40a4ae"], nothing:["#cccdd0","#676b74"], realme:["#cec5a9","#d59b53"],
  vivo:["#b4b8cb","#8390cb"], nokia:["#65718a","#587495"], sony:["#484858","#8364ac"],
  asus:["#414551","#9665b1"],
};

export function lensCount(shape:Shape,cameras:unknown) {
  return shape.camera.rings ?? (typeof cameras==="string" && cameras.match(/\d+ ?(?:Mpx|MP)/gi)?.length || shape.camera.lenses || 2);
}

export function phoneStudio(shape:Shape, lenses:number, form:string|null): Studio {
  const design = buildStudio(shape,lenses,form);
  const colors = studioFinishes(shape.id);
  return colors ? {...design,finish:Object.values(colors)[0]} : design;
}

function buildStudio(shape:Shape,lenses:number,form:string|null): Studio {
  const {id,apple,pro,diagonal,se,camera:c} = shape;
  if (studio[id]) return studio[id]!;
  const [finish,accent] = palette[id.split("-")[0]] ?? ["#777880","#6297ba"];
  const flip=form==="clapet", book=form==="pliable";
  const base = {height:214,corner:apple||shape.pixel?15:book||flip?8:id.startsWith("sony-")?5:12,finish,accent,flip};
  if (details[id]) return {...base,...details[id]};
  const n=Math.max(1,Math.min(4,lenses));
  if (apple && !book) {
    const wide = c.island==="bar" || /-1[78]-pro/.test(id);
    if (pro) return {...base,plate:[5,5,wide?90:53,55],rounding:13,
      optics:[[18,19,11],[18,46,11],[40,32.5,11]],flash:[wide?84:40,12,4],laser:[wide?84:40,52,4.7]};
    if (se || /-1[67]e$|-air$/.test(id)) return {...base,
      plate:id.endsWith("-air")?[5,5,90,29]:undefined,optics:[[17,18,se?6:10]],flash:[id.endsWith("-air")?84:35,18,3.2]};
    if (diagonal) return {...base,plate:[5,5,45,45],rounding:12,optics:[[17.5,17.5,10],[37.5,37.5,10]],flash:[38,16,4]};
    return {...base,plate:[5,5,id.includes("-12")?41:25,48],rounding:12,optics:[[17.5,17,9.7],[17.5,41,9.7]],flash:[39,28,3.6]};
  }
  if (id==="asus-zenfone-10") return {...base,optics:[[20,21,13],[20,51,13]],flash:[41,37,3]};
  if (id==="nothing-phone-3") return {...base,optics:[[18,41,9],[41,18,9],[41,41,9]],flash:[18,18,3]};
  if (/^nothing-phone-2a/.test(id)) return {...base,plate:[26,40,48,22],graphite:true,optics:[[39,51,9],[61,51,9]],flash:[73,30,3]};
  if (id==="nothing-phone-2") return {...base,optics:[[16,17,9],[16,39,9]],flash:[34,17,3]};
  if (id==="xiaomi-15-ultra") return {...base,plate:[10,9,80,80],rounding:40,graphite:true,
    optics:[[68,35,11],[27,62,8],[51,62,10],[74,62,8]],flash:[41,25,3]};
  if (id==="oneplus-13" || id==="oneplus-13r") return {...base,plate:[5,9,62,62],rounding:31,
    graphite:true,optics:[[24,28,9.5],[48,28,9.5],[24,52,9.5]],flash:[48,52,5]};
  if (/^nokia-g(42|22)/.test(id)) return {...base,plate:[6,6,37,57],rounding:7,
    optics:[[17,17,8],[17,34,7],[17,51,7]],flash:[34,17,3]};
  if (shape.ultra) return {...studio["samsung-galaxy-s25-ultra"]!,corner:/-s2[234]-/.test(id)?4:7};
  if (shape.pixel) {
    const small=c.island==="pill-h", early=/pixel-[678]/.test(id), x=small?6:early?0:5;
    return {...base,plate:[x,12,small?43:100-2*x,25],rounding:early?1:12,
      graphite:small||/pixel-6/.test(id),inset:[x+3,15,n===3?58:37,19],
      optics:Array.from({length:n},(_,i):Disc=>[x+13+i*18,24.5,7.3]),flash:[small?58:81,24.5,3.8]};
  }
  if (flip || c.arrange==="row" || c.island==="pill-h") {
    const start=c.position==="tc" && n<4 ? 50-10*(n-1) : 14;
    return {...base,plate:flip||c.island==="none"?undefined:[start-12,6,n*20+4,24],
      graphite:c.dark,optics:Array.from({length:n},(_,i):Disc=>[start+20*i,18,8.5]),
      flash:n===4?[start,37,3]:[Math.min(92,start+20*n),18,3]};
  }
  if (c.island==="circle") {
    const x=c.position==="tc"?50:36, r=x===50?37:30, gap=r*.51;
    const points = c.arrange==="grid" ? [[-1,-1],[1,-1],[-1,1],[1,1]] : [[0,-1],[-1,0],[1,0],[0,1]];
    return {...base,plate:[x-r,7,r*2,r*2],rounding:r,graphite:c.dark,
      optics:points.slice(0,n).map(([a,b],i):Disc=>[x+a*gap,7+r+b*gap,i===0?r*.32:r*.28]),
      flash:[x===50?93:78,13,3.4]};
  }
  if (c.island==="none" || c.island==="pill-v" || c.arrange==="column" || c.arrange==="column-plus") {
    const count=Math.min(3,n), pill=c.island==="pill-v";
    return {...base,plate:c.island==="none"?undefined:[6,6,pill?25:44,25+(count-1)*21],
      rounding:pill?12:9,graphite:c.dark,
      optics:Array.from({length:n},(_,i):Disc=>i===3?[39,19,6]:[18.5,18.5+i*21,i===2?8.2:9.5]),
      flash:[39,n===4?38:27,3.3]};
  }
  const bar=c.island==="bar", x=c.position==="tc"?24:6;
  const triangle=c.arrange==="triangle" && n===3;
  const points:Disc[]=triangle?[[x+14,20,10],[x+14,44,10],[x+36,32,9]]:
    [[x+14,20,10],[x+14,44,10],[x+38,20,8.6],[x+38,44,8.6]];
  return {...base,plate:[x,6,bar?88:52,52],rounding:11,graphite:c.dark,
    optics:points.slice(0,n),flash:n===4?[x+59,18,3.3]:[x+38,triangle?49:44,3.5]};
}
