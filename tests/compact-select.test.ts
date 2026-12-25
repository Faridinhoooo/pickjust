import { readFileSync } from "node:fs";
import { describe,expect,it } from "vitest";
import { compactMenuPosition, compactTypeahead } from "../src/lib/compact-select";
const read=(file:string)=>readFileSync(new URL(`../src/${file}`,import.meta.url),"utf8");
const vp={left:0,top:0,width:320,height:640,layoutHeight:640};

describe("Choix compacts publics",()=>{
  it("garde la liste dans le viewport, à gauche ou en haut si nécessaire",()=>{
    const down=compactMenuPosition({left:20,right:155,top:130,bottom:176,width:135},vp,10);
    expect(down).toMatchObject({left:20,width:200,top:182,maxHeight:320});
    const up=compactMenuPosition({left:210,right:302,top:585,bottom:631,width:92},vp,10);
    expect(up).toMatchObject({left:112,width:200,bottom:61,maxHeight:320});
    expect(up.left+up.width).toBeLessThanOrEqual(312);
    const short=compactMenuPosition({left:4,right:304,top:80,bottom:124,width:300},{...vp,height:200},2);
    expect(short.width).toBeLessThanOrEqual(304);
    expect(short.maxHeight).toBeLessThanOrEqual(66);
    const zoomed=compactMenuPosition({left:58,right:130,top:310,bottom:354,width:72},{left:30,top:100,width:250,height:350,layoutHeight:640},10);
    expect(zoomed.left).toBeGreaterThanOrEqual(38);
    expect(zoomed.left+zoomed.width).toBeLessThanOrEqual(272);
  });
  it("typeahead accentué, cyclique, sans sélection inventée",()=>{
    const opts=[{value:"eco",label:"Économiser au maximum"},{value:"all",label:"Toutes"},{value:"duration",label:"Toute durée"}];
    expect(compactTypeahead(opts,"eco",0)).toBe(0);
    expect(compactTypeahead(opts,"to",2)).toBe(2);
    expect(compactTypeahead(opts,"to",3)).toBe(1);
    expect(compactTypeahead(opts,"absent",0)).toBe(-1);
  });
  it("préserve les options eSIM et les filtres existants, sans menu natif public",()=>{
    const s=read("app/esim/Finder.tsx");
    expect(s).not.toContain("<select");
    expect(s.match(/<CompactSelect/g)).toHaveLength(3);
    expect(s).toContain('[1,3,5,10,20,30,40,50]');
    expect(s).toContain('{value:"Infinity",label:"Illimitées"}');
    expect(s).toContain('[1,3,7,10,14,15,21,30,60,90]');
    expect(s).toContain('onChange={v=>{setDaily(Number(v));setExpanded(false)}}');
    expect(s).toContain('minGB:estimate||Number(gb),minDays:estimate?duration:Number(days)');
  });
  it("préserve les choix de gamme, les champs soumis et les paires du comparateur",()=>{
    const studio=read("components/StudioControls.tsx"),quiz=read("components/Quiz.tsx"),duel=read("components/Duel.tsx"),choice=read("components/CompactSelect.tsx");
    for(const code of [studio,quiz,duel])expect(code).not.toContain("<select");
    expect(studio).toContain('name="second"');
    expect(studio).toContain('name="current" value={id}');
    expect(studio).toContain('name="ids" value={target?id+","+(targetKey??target):id}');
    expect(studio).toContain('disabled={!id || (!target && !second)}');
    for(const condition of ["meilleur","haut","eco"])expect(quiz).toContain(`value:"${condition}"`);
    expect(duel).toContain('options={["01","02","12"].map');
    expect(duel).toContain('onChange={value=>{select(value); own(""); choose(priority)}}');
    expect(choice).toContain('role="combobox"');
    expect(choice).toContain('role="listbox"');
    expect(choice).toContain('aria-activedescendant=');
    expect(choice).toContain('aria-selected={i===selected}');
    expect(choice).toContain('name&&!disabled&&<input type="hidden" name={name} value={value}/>');
  });
});
