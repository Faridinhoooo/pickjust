// npx tsx scripts/phone-studio.ts — rendus locaux de secours, sans photo ni logo.
import { DatabaseSync } from "node:sqlite";
import { phoneStudio, lensCount } from "../src/lib/phone-studio";
import { cameraLayout } from "../src/lib/camera-layout";
import { drawingGeometry, phoneShape } from "../src/lib/phone-shape";
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const folder = "public/illustrations/studio";
mkdirSync(folder, {recursive:true});
const rect = (x:number,y:number,w:number,h:number,r:number,fill:string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot = (x:number,y:number,r:number,fill:string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const gradient = (id:string,...tones:string[]) =>
  `<linearGradient id="${id}" x2=".8" y2="1">${tones.map((c,i)=>`<stop offset="${i/(tones.length-1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;

async function render() {
  const db = new DatabaseSync("data/catalog.db",{readOnly:true});
  const models = db.prepare("SELECT id,form_factor FROM models ORDER BY id").all();
  const specsFor = db.prepare("SELECT key,value FROM specs WHERE model_id=? AND key IN ('height_mm','width_mm','thickness_mm','cameras')");
  const ids:string[]=[];
  for (const row of models) {
    const id=String(row.id), form=String(row.form_factor);
    if (!/^[a-z0-9-]+$/.test(id)) throw Error(id);
    const specs=Object.fromEntries(specsFor.all(id).map(v=>[String(v.key),JSON.parse(String(v.value))]));
    const shape=phoneShape(id,cameraLayout(id));
    const d=phoneStudio(shape,lensCount(shape,specs.cameras),form);
    const dims=drawingGeometry(shape,specs,form);
    const ratio=dims.heightMm/dims.widthMm*(form==="pliable"?2:1);
    const h=ratio>=1.8 && ratio<=2.4 ? Math.round(100*ratio) : d.height;
    const {corner:r,plate,laser,flash:[fx,fy,fr]} = d;
    const pr=plate ? d.rounding??plate[2]/2 : 0;
    const cutout=shape.se ? rect(1,1,98,19,1,"#121216")+rect(1,h-20,98,19,1,"#121216")+dot(50,h-10,6,"url(#edge)")+dot(50,h-10,5,"#161616")
      : shape.notch || d.notch ? rect(26,-3,48,13,6,"#080809")
      : shape.apple || shape.camera.front==="pill" ? rect(35,5,30,8,4,"#080809")+dot(59,9,2,"#182031")
      : shape.camera.front==="drop" ? dot(50,3,5,"#080809")
      : dot(50,9,2.45,"#07070b")+dot(50,9,1,"#172032");
    const scale=Math.min(.96,226/h);
    const wide=(plate && plate[0]+plate[2]>77) || fx>76 || id==="nothing-phone-3";
    const variant=[...id].reduce((v,c)=>v+c.charCodeAt(0),0)%5;
    const paper=[
      '<path d="M-25 164 C104 175 155 18 62 27 C-32 37 -9 153 126 116 L122 248 H-26Z" fill="url(#arc)"/>',
      '<ellipse cx="93" cy="93" rx="98" ry="76" fill="url(#arc)"/><ellipse cx="10" cy="185" rx="108" ry="65" fill="url(#screen)"/>',
      '<path d="M-1 35 L104 112 V248 H-1Z" fill="url(#arc)"/><path d="M-1 166 L101 78 V248 H-1Z" fill="url(#screen)" opacity=".84"/>',
      '<path d="M-1 125 Q74 104 101 21 V248 H-1Z" fill="url(#arc)"/><path d="M-1 180 Q79 121 101 34 V248 H-1Z" fill="url(#screen)"/>',
      '<ellipse cx="0" cy="77" rx="88" ry="107" fill="url(#arc)"/><ellipse cx="106" cy="175" rx="94" ry="98" fill="url(#screen)"/>'
    ][variant];
    const parts=[...d.optics,d.flash,...(d.laser?[d.laser]:[])];
    for(const [i,[x,y,a]] of parts.entries()) {
      if(Math.min(x,100-x,y,h/(d.flip?2:1)-y)<a ||
        parts.slice(i+1).some(([u,v,b])=>Math.hypot(u-x,v-y)<a+b)) throw Error("Chevauchement : "+id);
    }
    ids.push(id);
    const frame = rect(0,0,100,h,r,"url(#edge)")+rect(.7,.7,98.6,h-1.4,r-.7,"#17171b");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="606" viewBox="0 0 190 240">
    <defs>
    ${gradient("edge","#34363c","#fafaff","#62646b","#18191c","#c5c6cd","#36383d")}
    ${gradient("screen","#111522",d.accent,"#fbf2ee",d.accent,"#29263d")}
    ${gradient("arc",d.accent,"#ffffff",d.accent,"#282738")}
    <linearGradient id="gloss" x2="1" y2=".6"><stop stop-color="white" stop-opacity=".42"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-opacity=".18"/></linearGradient>
    <radialGradient id="glass">${["#020409","#192f47","#060915","#101522","#030406","#282933","#070709"].map((c,i)=>`<stop offset="${i/6}" stop-color="${c}"/>`).join("")}</radialGradient>
    <clipPath id="display">${rect(2.7,2.7,94.6,h-5.4,r-2,"white")}</clipPath>
    </defs>
    <g transform="translate(95 120) scale(${scale}) translate(-95 -120)"><g transform="translate(${wide?-3:6} ${(234-h)/2})">${frame}
    ${rect(1,1,98,h-2,r-1,d.finish)}${rect(1,1,98,h-2,r-1,"url(#gloss)")}
    ${d.flip ? rect(1,1,98,h/2-2,r,"#101018")+rect(3,3,94,h/2-6,r-2,"url(#gloss)")+rect(0,h/2-1,100,2,0,"url(#edge)") : ""}
    ${id.startsWith("nothing-") ? rect(5,5,90,h-10,10,"#acadb1")+rect(6,6,88,h-12,9,"#d4d5d7")+'<circle cx="50" cy="111" r="36" fill="none" stroke="#fafafa" stroke-width="4" stroke-dasharray="71 7"/><path d="M50 156V192" stroke="white" stroke-width="4"/>' : ""}

    ${plate ? rect(...plate,pr,"url(#edge)")+rect(plate[0]+1,plate[1]+1,plate[2]-2,plate[3]-2,Math.max(0,pr-1),d.graphite?"#202026":d.finish) : ""}
    ${id==="nothing-phone-3" || id==="nothing-phone-4a-pro" ? dot(78,id.endsWith("pro")?33:22,13,"#16181a") : ""}
    ${d.lowerPanel ? rect(6,66,88,h-72,11,d.finish)+rect(6,66,88,h-72,11,"url(#gloss)") : ""}
    ${d.rearScreen ? rect(41,9,52,61,10,"#14151c")+rect(42,10,50,59,9,"url(#gloss)") : ""}
    ${d.innerRing ? dot(50,48,21,d.finish) : ""}
    ${[d.inset,d.second].map(i=>i?rect(...i,Math.min(i[2],i[3])/2,"#141519"):"").join("")}
    ${form==="pliable"?rect(98,3,2,h-6,1,"url(#edge)"):""}
    ${d.optics.map(([x,y,a])=>dot(x,y+.6,a+.25,"#25252a")+dot(x,y,a,"url(#edge)")+dot(x,y,a*.94,"#0b0c11")+dot(x,y,a*.79,"url(#glass)")+dot(x-a*.21,y-a*.23,a*.09,"#7295be")).join("")}
    ${laser ? dot(...laser,"#282830")+dot(laser[0],laser[1],laser[2]*.86,"#09090d")+dot(laser[0],laser[1],1.3,"#1e2131") : ""}
    ${d.halo?dot(fx,fy,fr,"url(#edge)")+dot(fx,fy,fr*.91,"#18191d"):""}
    ${dot(fx,fy,d.halo?3.7:fr,"url(#edge)")+dot(fx,fy,d.halo?3:fr*.84,"#fff9e7")+dot(fx,fy,d.halo?2:fr*.52,"#ffdfaa")}
    </g>
    <g transform="translate(${wide?93:84} ${(246-h)/2})">
    ${rect(-2,0,100,h,r,"#00000033")}${frame}
    <g clip-path="url(#display)">${rect(0,0,100,h,0,"url(#screen)")}
    ${paper}
    ${cutout}</g></g></g></svg>`;
    await sharp(Buffer.from(svg)).webp({quality:94}).toFile(`${folder}/${id}.webp`);
  }
  db.close();
  writeFileSync("src/lib/studio-models.json",JSON.stringify(ids,null,2)+"\n");
}
void render();
