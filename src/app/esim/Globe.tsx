import { useEffect, useRef, useState } from "react";
import centres from "../../../public/esim/centres.json";
import land from "./land.json";
import s from "./travel.module.css";

const rad=Math.PI/180;
function vector([lat,lon]:number[]){
  const r=Math.cos(lat*rad);
  return [r*Math.cos(lon*rad),r*Math.sin(lon*rad),Math.sin(lat*rad)];
}
const dots=land.map(vector);
const lights=["JP","US","MA","TR","TH","BR","ZA","AU","IN","FR"].map(code=>vector(centres[code as keyof typeof centres]));

export default function Globe({code}:{code?:string}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const position=useRef([22,12]);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    const el=canvas.current;
    const ctx=el?.getContext("2d");
    if(!ctx||!el)return;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const target=code?centres[code as keyof typeof centres]:undefined;
    const marker=target&&vector(target);
    let frame=0,last=0,visible=true;
    function draw(t:number){
      if(!ctx||!visible||document.hidden)return;
      if(t-last<32&&last){frame=requestAnimationFrame(draw);return}
      const dt=Math.min(64,t-last);last=t;
      const still=paused||motion.matches;
      let [lat,lon]=position.current;
      const k=still?1:1-Math.exp(-dt/310);
      const turn=((target?.[1]??lon)-lon+540)%360-180;
      lat+=((target?.[0]??22)-lat)*k;
      lon=target?lon+turn*k:lon+(still?0:dt*.003);
      position.current=[lat,((lon+540)%360)-180];
      const a=Math.sin(lon*rad),b=Math.cos(lon*rad),c=Math.sin(lat*rad),d=Math.cos(lat*rad);
      ctx.setTransform(2,0,0,2,0,0);
      ctx.clearRect(0,0,400,270);
      function point([x,y,z]:number[],size:number,glow=false){
        if(!ctx)return;
        const u=x*b+y*a,depth=u*d+z*c;
        if(depth<0.015)return;
        ctx.globalAlpha=glow?1:.32+.52*depth;
        ctx.fillStyle=glow?"#fff":"#f5f5f7";
        if(glow){ctx.shadowColor="#2997ff";ctx.shadowBlur=14}
        ctx.beginPath();ctx.arc(203+110*(y*b-x*a),142-110*(z*d-u*c),size,0,Math.PI*2);ctx.fill();
        if(glow)ctx.shadowBlur=0;
      }
      dots.forEach(v=>point(v,1.22));
      lights.forEach(v=>point(v,2.1,true));
      if(marker){point(marker,5,true)}
      if(!still&&(!target||Math.abs(turn)>.02||Math.abs(target[0]-lat)>.02))frame=requestAnimationFrame(draw);
    }
    const start=()=>{cancelAnimationFrame(frame);last=0;frame=requestAnimationFrame(draw)};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()});
    observer.observe(el);
    motion.addEventListener("change",start);
    document.addEventListener("visibilitychange",start);
    start();
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);motion.removeEventListener("change",start);document.removeEventListener("visibilitychange",start)};
  },[code,paused]);
  return <>
    <div className={s.globe} aria-hidden="true" data-paused={paused}>
      <svg viewBox="0 0 400 270" fill="none">
        <defs><radialGradient id="ocean" cx=".28" cy=".2" r=".83">
          <stop className={s.oceanStart} stopColor="#4a4a50"/><stop className={s.oceanMid} offset=".45" stopColor="#232326"/><stop className={s.oceanEnd} offset="1" stopColor="#0b0b0d"/>
        </radialGradient></defs>
        <circle cx="203" cy="142" r="111" fill="url(#ocean)" stroke="#ffffff" strokeOpacity=".22"/>
      </svg>
      <canvas ref={canvas} width="800" height="540"/>
      <svg viewBox="0 0 400 270" fill="none">
        <ellipse cx="203" cy="142" rx="172" ry="43" stroke="currentColor" opacity=".25" transform="rotate(-23 203 142)"/>
        {code&&<g key={code} className={s.route}>
          <path d="M66 190 Q98 53 203 142" stroke="#2997ff" strokeWidth="2" strokeDasharray="4 5"/>
          <circle cx="203" cy="142" r="12" stroke="#2997ff" strokeWidth="2"/>
          <circle cx="203" cy="142" r="5" fill="#fff"/>
        </g>}
        {/* Biréacteur de ligne vu de dessus, sans texture ni dégradé : nez arrondi, ailes en flèche,
            nacelles distinctes, empennage et pare-brise. La rotation suit toujours la trajectoire. */}
        <g className={s.plane}><g className={s.depth}><g transform="scale(.6)" stroke="#586474" strokeOpacity=".44" strokeWidth=".8" strokeLinejoin="round">
          <path fill="#d7dce3" d="M12 -5L-13 -36Q-15 -39 -19 -40L-23 -40L-20 -35L-16 -5Z"/>
          <path fill="#d7dce3" d="M12 5L-13 36Q-15 39 -19 40L-23 40L-20 35L-16 5Z"/>
          <path fill="#1659c7" stroke="none" d="M-23 -40H-18L-15 -37L-21 -37Z M-23 40H-18L-15 37L-21 37Z"/>
          <path fill="#d7dce3" d="M-34 -4.5L-44 -17Q-45.5 -18 -49 -18L-45 -4.5Z"/>
          <path fill="#d7dce3" d="M-34 4.5L-44 17Q-45.5 18 -49 18L-45 4.5Z"/>
          <path fill="#c6ccd5" d="M3 -12.5C9 -12.5 12 -14 12 -16.3S9 -20 3 -20H-4Q-7 -16.2 -4 -12.5Z M3 12.5C9 12.5 12 14 12 16.3S9 20 3 20H-4Q-7 16.2 -4 12.5Z"/>
          <ellipse cx="9.5" cy="-16.3" rx="1.5" ry="2.6" fill="#627080" stroke="none"/>
          <ellipse cx="9.5" cy="16.3" rx="1.5" ry="2.6" fill="#627080" stroke="none"/>
          <path fill="#f3f2ef" d="M-49 0C-49 -1.6 -44 -3 -38 -4.4Q-28 -5.3 -18 -5.3H31C41 -5.3 47 -3.2 50 0C47 3.2 41 5.3 31 5.3H-18Q-28 5.3 -38 4.4C-44 3 -49 1.6 -49 0Z"/>
          <path fill="#1659c7" stroke="none" d="M-47 -1H-34Q-32 0 -34 1H-47Z"/>
          <path fill="#354354" stroke="none" d="M39 -3.4Q43.5 -2.5 46 -1.1L44.9 -0.5L39.8 -1.8Z M39 3.4Q43.5 2.5 46 1.1L44.9 0.5L39.8 1.8Z"/>
          <path stroke="#8794a2" strokeWidth="1.25" strokeLinecap="round" strokeDasharray=".6 3.1" d="M-23 -3.6H32M-23 3.6H32"/>
        </g></g></g>
      </svg>
    </div>
    <button className={s.pause} onClick={()=>setPaused(!paused)} aria-label={paused?"Relancer l’animation":"Suspendre l’animation"}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {paused?<path d="M6 3.5 12 8 6 12.5Z" fill="currentColor" stroke="none"/>:<path d="M6 4v8m4-8v8"/>}
      </svg>
    </button>
  </>;
}
