"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

const gold = "#ffc65c";
const rand = (n:number) => { const v=Math.sin(n*127.1+311.7)*43758.5453; return v-Math.floor(v); };

// Layered architectural illustration; deterministic so server and client agree.
function Skyline({ district = false }: {district?:boolean}) {
  return <svg aria-hidden="true" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
    <defs>
      <linearGradient id={district?"ds":"hs"} x2="0" y2="1"><stop stopColor="#050913"/><stop offset=".65" stopColor="#182030"/><stop offset="1" stopColor="#694324"/></linearGradient>
      <linearGradient id={district?"db":"hb"} x2="1" y2="1"><stop stopColor="#28303b"/><stop offset=".45" stopColor="#101622"/><stop offset="1" stopColor="#05070d"/></linearGradient>
      <radialGradient id={district?"dg":"hg"}><stop stopColor="#ffb943" stopOpacity=".36"/><stop offset="1" stopColor="#ffb943" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="1600" height="900" fill={`url(#${district?"ds":"hs"})`}/>
    <ellipse cx="1060" cy="590" rx="620" ry="260" fill={`url(#${district?"dg":"hg"})`}/>
    {Array.from({length:95},(_,i)=><circle key={i} cx={rand(i+1)*1600} cy={rand(i+200)*390} r={rand(i+400)*1.5+.3} fill="#ffdd9a" opacity={rand(i+500)*.5}/>)}
    {[0,1,2].map(layer=><g key={layer}>{Array.from({length:layer===2?23:42},(_,i)=>{
      const seed=i+layer*100, w=layer===2?65+rand(seed+8)*65:30+rand(seed+8)*45;
      const x=i*(layer===2?76:42)-20, base=layer===0?620:layer===1?740:890;
      const h=80+rand(seed+11)*(layer===2?300:230), y=base-h;
      return <g key={i}>
        <rect x={x} y={y} width={w} height={h} fill={layer===0?"#222936":`url(#${district?"db":"hb"})`} stroke="#8b6136" strokeOpacity=".35"/>
        <path d={`M${x} ${y} l${w*.18} -12 h${w*.82} v12 M${x+w*.18} ${y-12} v${h+12}`} stroke="#e9a74e" strokeOpacity=".48" fill="none"/>
        {Array.from({length:Math.floor(h/13)},(_,row)=>Array.from({length:Math.floor(w/10)},(_,col)=>rand(seed*1000+row*31+col)>.47?<rect key={row+"-"+col} x={x+5+col*10} y={y+7+row*13} width="3.5" height="5" fill="#ffc36a" opacity={.25+rand(seed+row+col)*.65}/>:null))}
        {layer===2&&<path d={`M${x} ${y+2} h${w}`} stroke="#ffc66c" strokeWidth="2"/>}
      </g>
    })}</g>)}
    <rect y="800" width="1600" height="100" fill="#080a11" opacity=".6"/>
  </svg>;
}

function Butterfly() {
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
   const el=ref.current; if(!el) return;
   const mq=window.matchMedia("(prefers-reduced-motion: reduce)");
   let frame=0, start=performance.now();
   const draw=(now:number)=>{
     const t=(now-start)/1000, w=window.innerWidth, h=window.innerHeight;
     const x=w*(.72+.17*Math.sin(t*.38)), y=h*(.32+.15*Math.sin(t*.64));
     el.style.transform=`translate3d(${x}px,${y}px,0) rotate(${Math.sin(t*.6)*13}deg)`;
     frame=requestAnimationFrame(draw);
   };
   const sync=()=>{cancelAnimationFrame(frame); if(!mq.matches&&!document.hidden) frame=requestAnimationFrame(draw);};
   sync(); mq.addEventListener("change",sync); document.addEventListener("visibilitychange",sync);
   return()=>{cancelAnimationFrame(frame);mq.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync)};
 },[]);
 return <div ref={ref} aria-hidden="true" className="gold-butterfly"><svg viewBox="0 0 160 120">
 <defs><linearGradient id="goldwing" x2=".8" y2="1"><stop stopColor="#fff4ba"/><stop offset=".4" stopColor="#ffcc43"/><stop offset="1" stopColor="#a85b0a"/></linearGradient></defs>
 <g className="gold-wing"><path d="M80 63 C55 3 9 0 8 23 C5 49 33 66 58 70 C24 61 21 94 43 103 C58 109 75 86 80 63Z" fill="url(#goldwing)" stroke="#ffe18b" strokeWidth="2"/>
 <path d="M80 63 Q43 29 15 24 M80 63 Q43 45 18 43 M80 63 Q49 64 35 84 M80 63 Q60 78 45 99" stroke="#94500d" strokeWidth="1.5" fill="none"/></g>
 <g className="gold-wing"><path d="M80 63 C105 3 151 0 152 23 C155 49 127 66 102 70 C136 61 139 94 117 103 C102 109 85 86 80 63Z" fill="url(#goldwing)" stroke="#ffe18b" strokeWidth="2"/>
 <path d="M80 63 Q117 29 145 24 M80 63 Q117 45 142 43 M80 63 Q111 64 125 84 M80 63 Q100 78 115 99" stroke="#94500d" strokeWidth="1.5" fill="none"/></g>
 <ellipse cx="80" cy="65" rx="4" ry="18" fill="#fff0b0"/><path d="M78 49 Q70 34 65 33 M82 49 Q90 34 95 33" fill="none" stroke="#ffdc80" strokeWidth="2"/>
 </svg></div>;
}

function WritingTitle({text}:{text:string}) {
 const ref=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{
   const el=ref.current;if(!el||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){el.classList.add("write-on");observer.disconnect()}},{threshold:.2});
   observer.observe(el);return()=>observer.disconnect();
 },[]);
 return <h1 ref={ref} className="gold-writing">{text}</h1>;
}

export function GoldenJourney(){
 return <div className="gold-journey">
 <style>{`
 .gold-journey{background:#060912;color:#fff1d6;overflow:hidden}
 .gold-scene{position:relative;min-height:90vh;display:flex;align-items:center;isolation:isolate;overflow:hidden}
 .gold-scene:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(3,6,13,.94),rgba(3,6,13,.7) 43%,rgba(3,6,13,.05));z-index:-1}
 .gold-copy{position:relative;z-index:1;max-width:760px;padding:110px 7vw 80px}
 .gold-copy h1,.gold-copy h2{font-family:Georgia,serif;color:#ffcf72;font-size:clamp(2.5rem,6vw,6rem);line-height:1.05;letter-spacing:-.035em}
 .gold-copy p{font-size:clamp(1rem,1.5vw,1.3rem);line-height:1.7;margin:1.2rem 0;color:#f4e5ce}
 .gold-kicker{font:12px monospace;letter-spacing:.24em;text-transform:uppercase;color:#ffcc70}
 .gold-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
 .gold-actions a,.gold-project{border:1px solid #ae7837;border-radius:8px;padding:12px 20px;color:#ffda91;background:#100e0cbb;text-decoration:none;transition:background .2s}
 .gold-actions a:hover,.gold-project:hover{background:#4c3018}
 .gold-butterfly{position:fixed;left:0;top:0;width:clamp(65px,9vw,140px);z-index:45;pointer-events:none;filter:drop-shadow(0 0 12px #ffb52b) drop-shadow(0 0 25px #f49b25);will-change:transform}
 .gold-wing{transform-origin:80px 63px;animation:gold-flap .35s ease-in-out infinite alternate}
 @keyframes gold-flap{to{transform:scaleX(.65)}}
 .gold-writing.write-on{animation:gold-write 1.6s ease-out both}
 @keyframes gold-write{from{clip-path:inset(0 100% 0 0);filter:brightness(2)}to{clip-path:inset(0 0 0 0);filter:brightness(1)}}
 .gold-buildings{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;padding:40px 6vw 80px;background:#090c14}
 .gold-project{display:flex;flex-direction:column;justify-content:end;min-height:250px;background:linear-gradient(180deg,#151b27,#302115 80%,#100d0a);box-shadow:inset 0 0 24px #b47a2929,0 0 20px #f7b64a15;border-radius:6px 6px 0 0}
 .gold-project strong{font-family:Georgia,serif;font-size:1.6rem;color:#ffd17a}
 .gold-project small{color:#e7d3b3;line-height:1.5;margin-top:8px}
 @media(max-width:700px){.gold-buildings{grid-template-columns:repeat(2,minmax(0,1fr))}.gold-copy{padding:100px 6vw 50px}.gold-scene:after{background:linear-gradient(90deg,#03060de8,#03060d70)}.gold-butterfly{width:65px}}
 @media(prefers-reduced-motion:reduce){.gold-wing,.gold-writing.write-on{animation:none}.gold-butterfly{display:none}}
 `}</style>
 <Butterfly/>
 <section id="top" className="gold-scene"><div className="absolute inset-0 -z-10"><Skyline/></div>
 <div className="gold-copy"><div className="gold-kicker">The awakening · Ethiopia</div><WritingTitle text={siteConfig.name}/><p style={{color:gold}}>{siteConfig.role}</p><p>{siteConfig.intro}</p><p>{siteConfig.supporting}</p>
 <div className="gold-actions"><a href="#projects">Explore projects</a><Link href={siteConfig.resumePath}>View resume</Link><a href="#contact">Contact me</a></div></div></section>
 <section id="projects" className="gold-scene"><div className="absolute inset-0 -z-10"><Skyline district/></div><div className="gold-copy"><div className="gold-kicker">The project skyline</div><h2>Explore my work</h2><p>Enter a project to explore its engineering case study.</p></div></section>
 <div className="gold-buildings">{projects.map(p=><Link key={p.slug} href={`/projects/${p.slug}`} className="gold-project"><strong>{p.name}</strong><small>{p.tagline}</small><small>Enter project →</small></Link>)}</div>
 </div>;
}
