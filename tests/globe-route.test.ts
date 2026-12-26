import {describe,it,expect} from "vitest";
import centres from "../public/esim/centres.json";
import {globeVector,globeProjection,globeRoute,globeCenter,globeRadius} from "../src/lib/globe-route";
const france=globeVector(centres.FR);
const saudi=globeVector(centres.SA);
const dist=(p:{x:number;y:number})=>Math.hypot(p.x-globeCenter.x,p.y-globeCenter.y);
describe("Trajet décoratif du globe",()=>{
  it("place les extrémités France et Arabie saoudite sur leurs coordonnées projetées",()=>{
    const project=globeProjection(...centres.SA as [number,number]);
    const trace=globeRoute(france,saudi,project)!;
    expect(trace).toBeTruthy();
    expect(trace.source).toEqual(project(france));
    expect(trace.target).toEqual(project(saudi));
    expect(trace.target.x).toBeCloseTo(globeCenter.x,5);
    expect(trace.target.y).toBeCloseTo(globeCenter.y,5);
    expect(trace.source.x).toBeLessThan(trace.target.x); // France à l’ouest
    expect(trace.source.y).toBeLessThan(trace.target.y); // France plus au nord
    expect(trace.points[0].x).toBeCloseTo(trace.source.x,5);
    expect(trace.points.at(-1)?.y).toBeCloseTo(trace.target.y,5);
    expect(trace.points.every(p=>dist(p)<=globeRadius+1e-8)).toBe(true);
  });
  it("masque le trajet si un pays est derrière le globe ou la destination est la France",()=>{
    expect(globeRoute(france,saudi,globeProjection(-centres.SA[0],centres.SA[1]+180))).toBeNull();
    expect(globeRoute(france,france,globeProjection(...centres.FR as [number,number]))).toBeNull();
    const au=globeVector(centres.AU);
    expect(globeRoute(france,au,globeProjection(...centres.AU as [number,number]))).toBeNull();
  });
  it("garde tous les points des arcs visibles sur la sphère pendant les rotations et pour chaque destination",()=>{
    let visible=0,hidden=0;
    for(const target of Object.values(centres)){
      const to=globeVector(target);
      for(const t of [0,.25,.5,.75,1]){
        const lat=22+(target[0]-22)*t, lon=12+(((target[1]-12+540)%360)-180)*t;
        const project=globeProjection(lat,lon);
        const trace=globeRoute(france,to,project);
        if(!trace){hidden++;continue;}
        visible++;
        expect(trace.points.every(p=>p.depth>=.015&&dist(p)<=globeRadius+1e-8)).toBe(true);
        expect(trace.points[0].x).toBeCloseTo(project(france).x,5);
        expect(trace.points.at(-1)?.y).toBeCloseTo(project(to).y,5);
        expect(trace.path).not.toContain("NaN");
      }
    }
    expect(visible).toBeGreaterThan(100);expect(hidden).toBeGreaterThan(100);
  });
});
