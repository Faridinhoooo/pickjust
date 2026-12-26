// Projection orthographique utilisée par les points terrestres et le tracé décoratif.
export const globeRadius=110;
export const globeCenter={x:203,y:142};
const rad=Math.PI/180;
export function globeVector([lat,lon]:readonly number[]){
  const r=Math.cos(lat*rad);
  return [r*Math.cos(lon*rad),r*Math.sin(lon*rad),Math.sin(lat*rad)];
}
export function globeProjection(lat:number,lon:number){
  const a=Math.sin(lon*rad),b=Math.cos(lon*rad),c=Math.sin(lat*rad),d=Math.cos(lat*rad);
  return ([x,y,z]:readonly number[])=>{
    const u=x*b+y*a;
    return {x:globeCenter.x+globeRadius*(y*b-x*a),y:globeCenter.y-globeRadius*(z*d-u*c),depth:u*d+z*c};
  };
}
type Projection=ReturnType<typeof globeProjection>;

/** Arc de grand cercle France → destination, uniquement si les deux pays sont visibles.
 * Décoratif : ne représente ni un itinéraire aérien ni une position de l’utilisateur. */
export function globeRoute(from:readonly number[],to:readonly number[],project:Projection){
  const source=project(from),target=project(to);
  if(source.depth<.015||target.depth<.015)return null;
  const dot=from.reduce((sum,n,i)=>sum+n*to[i],0);
  const angle=Math.acos(Math.max(-1,Math.min(1,dot))),denom=Math.sin(angle);
  if(angle<.005||denom<.000001)return null;
  const points=Array.from({length:25},(_,i)=>{
    const t=i/24,a=Math.sin((1-t)*angle)/denom,b=Math.sin(t*angle)/denom;
    return project(from.map((v,j)=>a*v+b*to[j]));
  });
  if(points.some(p=>p.depth<.015))return null;
  const path=points.map((p,i)=>(i?"L":"M")+p.x.toFixed(2)+" "+p.y.toFixed(2)).join(" ");
  return {source,target,points,path};
}
