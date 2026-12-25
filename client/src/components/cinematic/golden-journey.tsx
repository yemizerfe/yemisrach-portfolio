"use client";
import {useEffect,useRef,useState} from "react";
import {siteConfig,contactChannels} from "@/data/site";
import {projects} from "@/data/projects";
import {engineeringAreas} from "@/data/engineering-areas";
import {aboutIntro,aboutJourney,aboutWorkingToward,education} from "@/data/about";

const chapters=[
 {id:"intro",title:siteConfig.name,sub:siteConfig.role,body:siteConfig.intro},
 {id:"city",title:"Building invisible systems",sub:"The city",body:siteConfig.supporting},
 {id:"projects",title:"Projects",sub:"The project district",body:"Explore the systems behind the buildings."},
 ...projects.map(p=>({id:"project-"+p.slug,title:p.name,sub:p.tagline,body:"Explore project",href:"/projects/"+p.slug})),
 {id:"skills",title:"Engineering",sub:"Technical arsenal",body:engineeringAreas.map(a=>a.title+" — "+a.applied.join(", ")).join(" • ")},
 {id:"about",title:"About me",sub:education.degree,body:[...aboutIntro.paragraphs.map(p=>typeof p==="string"?p:p.before+p.emphasis+p.after),...aboutJourney.paragraphs,...aboutWorkingToward.paragraphs].join(" ")},
 {id:"contact",title:"Contact",sub:"Let’s build something meaningful",body:siteConfig.availability}
];

export function City({district}:{district:number}){
 const buildings=Array.from({length:34},(_,i)=>{
  const x=(i*137+31)%1500-40, w=38+(i*23)%80, h=85+(i*71+district*37)%260, y=650-h;
  return <g key={i} opacity={.35+(i%5)*.13}>
   <path d={`M${x} 650 V${y} l${w*.25} -18 h${w} v${h+18}Z`} fill="url(#tower)" stroke="#94612d" strokeWidth="1"/>
   <path d={`M${x} ${y} l${w*.25} -18 h${w} l-${w*.25} 18Z`} fill="#3b2a21" stroke="#d3974c"/>
   {Array.from({length:Math.floor(h/15)},(_,r)=>Array.from({length:Math.floor(w/13)},(_,c)=><rect key={r+"-"+c} x={x+5+c*13} y={y+9+r*15} width="5" height="7" fill={(r+c+i)%4===0?"#ffd285":"#76502e"} opacity=".8"/>))}
  </g>
 });
 return <svg className="virtual-city" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#03040b"/><stop offset=".55" stopColor="#151321"/><stop offset=".8" stopColor="#63391e"/><stop offset="1" stopColor="#090a11"/></linearGradient>
 <linearGradient id="tower" x2="1" y2=".2"><stop stopColor="#090b14"/><stop offset=".55" stopColor="#211b23"/><stop offset="1" stopColor="#080a12"/></linearGradient>
 <radialGradient id="halo"><stop stopColor="#ffc55e" stopOpacity=".35"/><stop offset="1" stopColor="#e48822" stopOpacity="0"/></radialGradient>
 </defs>
 <rect width="1440" height="800" fill="url(#sky)"/>
 <ellipse cx="850" cy="480" rx="650" ry="260" fill="url(#halo)"/>
 {buildings}
 <path d="M0 660 Q700 620 1440 660 V800 H0Z" fill="#0a0b12"/>
 {Array.from({length:15},(_,i)=><path key={i} d={`M${720+(i-7)*35} 650 L${720+(i-7)*200} 800`} stroke="#b77937" opacity=".25"/>)}
 <path d="M0 680 Q720 640 1440 680 M0 740 Q720 680 1440 740" stroke="#c68941" opacity=".35" fill="none"/>
 {district>=2&&<g transform="translate(870 125)">
 <path d="M0 525 V110 L105 25 H370 V525Z" fill="url(#tower)" stroke="#e8a54e" strokeWidth="3"/>
 <path d="M0 110 H265 L370 25 M265 110 V525 M20 505 V132 H245 V505" fill="none" stroke="#ffbc60" strokeWidth="3"/>
 {Array.from({length:11},(_,i)=><path key={i} d={`M22 ${155+i*30} H244 M270 ${155+i*30} L365 ${75+i*30}`} stroke="#9f6832" opacity=".8"/>)}
 <path d="M-25 525 H390" stroke="#ffbd5c" strokeWidth="5"/>
 </g>}
 </svg>;
}

export function Butterfly(){return <svg viewBox="0 0 240 180" className="gold-wing" aria-hidden="true">
 <defs><linearGradient id="goldwing" x1="0" y1="1" x2=".8" y2="0"><stop stopColor="#ad570b"/><stop offset=".35" stopColor="#ffad16"/><stop offset=".7" stopColor="#ffe47d"/><stop offset="1" stopColor="#fff3b3"/></linearGradient>
 <filter id="glow"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <g className="wing-pair" fill="url(#goldwing)" stroke="#ffe79b" strokeWidth="1.6">
 <path d="M137 105 C118 55 86 14 48 8 Q36 8 43 30 Q38 43 47 55 Q42 71 58 81 Q50 91 61 102 Q82 119 123 119 Q78 110 57 125 Q47 140 68 153 Q96 172 133 130Z"/>
 <path d="M140 106 Q167 58 222 39 Q237 36 226 54 Q219 76 203 85 Q193 104 175 109 Q188 118 174 133 Q159 148 139 131Z"/>
 <g fill="none" stroke="#8b460c" strokeWidth="1.8">
 <path d="M137 109 Q94 42 46 13 M136 111 Q90 64 46 37 M135 113 Q93 85 51 62 M134 116 Q95 101 59 88 M134 120 Q89 126 60 129 M134 122 Q103 143 73 153 M140 112 Q180 66 224 42 M141 115 Q187 82 218 61 M141 118 Q179 98 200 88 M141 122 Q164 115 175 119"/>
 </g>
 {Array.from({length:13},(_,i)=><circle key={i} cx={45+i*3.7} cy={17+i*6.5} r="2.2" fill="#fff0a0" stroke="none"/>)}
 </g>
 <path d="M139 104 Q146 81 139 65 M141 105 Q153 82 165 74" stroke="#ffeaa2" strokeWidth="2" fill="none"/>
 <ellipse cx="138" cy="119" rx="5" ry="20" transform="rotate(25 138 119)" fill="#ffe48c"/>
 </svg>}

export function GoldenJourney(){
 const root=useRef<HTMLDivElement>(null), fly=useRef<HTMLDivElement>(null), dust=useRef<HTMLCanvasElement>(null), ink=useRef<HTMLDivElement>(null);
 const [index,setIndex]=useState(0);
 useEffect(()=>{
 const el=root.current,b=fly.current,c=dust.current;if(!el||!b||!c)return;
 const ctx=c.getContext("2d");if(!ctx)return;
 let raf=0,last=0,x=0,y=0,progress=0,active=-1;
 const particles:{x:number;y:number;vx:number;vy:number;life:number}[]=[];
 const resize=()=>{const d=Math.min(devicePixelRatio||1,2);c.width=innerWidth*d;c.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)};
 resize();window.addEventListener("resize",resize);
 const tick=(t:number)=>{
 const dt=Math.min(40,t-(last||t));last=t;
 const h=innerHeight,w=innerWidth;
 const target=Math.max(0,Math.min(chapters.length-1,-el.getBoundingClientRect().top/h));
 progress+=(target-progress)*(1-Math.exp(-dt/160));
 const i=Math.min(chapters.length-1,Math.floor(progress+.45));
 if(i!==active){active=i;setIndex(i)}
 const reveal=Math.min(1,Math.max(0,(progress-i+.12)*1.35));
 const written=i===0?Math.min(1,Math.max(0,(progress-.16)*3.5)):reveal;
 if(ink.current)ink.current.style.setProperty("--ink",String(written));
 const assemble=Math.min(1,progress*2.8);
 let tx=w*(.5+assemble*(.22*Math.sin(progress*1.9)+.08))+assemble*8*Math.sin(t*.0021);
 const writing=ink.current?.querySelector("h1,h2");
 if(writing && assemble>.8 && written>0 && written<1){const r=writing.getBoundingClientRect();tx=r.left+r.width*written;}
 let ty=h*(.5+assemble*(-.14+.12*Math.cos(progress*1.4)))+assemble*12*Math.sin(t*.003);
 if(writing && assemble>.8 && written>0 && written<1){const r=writing.getBoundingClientRect();ty=r.top+r.height*.55;}
 if(!x){x=tx;y=ty}
 const ox=x,oy=y;x+=(tx-x)*(1-Math.exp(-dt/110));y+=(ty-y)*(1-Math.exp(-dt/110));
 b.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${.04+.96*assemble})`;
 el.style.setProperty("--assembly",String(assemble)); b.style.opacity=String(assemble); el.style.setProperty("--seed",String(Math.max(0,1-assemble))); b.style.rotate=`${Math.sin(t*.002)*5+Math.cos(t*.0011)*3}deg`;
 if(assemble>.15)for(let n=0;n<5;n++)particles.push({x:x+(Math.random()-.5)*35,y:y+(Math.random()-.5)*24,vx:(ox-x)*.08+(Math.random()-.5)*.08,vy:(oy-y)*.08+(Math.random()-.5)*.08,life:1});
 ctx.clearRect(0,0,w,h);ctx.shadowColor="#ffad22";ctx.shadowBlur=10;
 for(let n=particles.length-1;n>=0;n--){const p=particles[n];p.life-=dt/900;if(p.life<=0){particles.splice(n,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;ctx.fillStyle="rgba(255,196,67,"+p.life+")";ctx.beginPath();ctx.arc(p.x,p.y,1+p.life*1.5,0,Math.PI*2);ctx.fill()}
 raf=requestAnimationFrame(tick);
 };raf=requestAnimationFrame(tick);return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize)};
 },[]);
 const s=chapters[index];
 const jump=(id:string)=>document.getElementById("film-"+id)?.scrollIntoView({behavior:"smooth"});
 return <div ref={root} className="cinema">
 <style>{`
 .cinema{background:#03040a;color:#ffe3ad;position:relative}
 .cinema-track{position:relative}
 .cinema-stage{position:sticky;top:0;height:100vh;overflow:hidden;background:#020308;isolation:isolate}
 .virtual-city{position:absolute;inset:0;width:100%;height:100%;z-index:-2;animation:city-in 1.2s ease both}
 @keyframes city-in{from{opacity:0;transform:scale(1.06)}to{opacity:1;transform:scale(1)}}
 .cinema-shade{position:absolute;inset:0;background:linear-gradient(90deg,#03040be8 0%,#03040b9c 37%,transparent 75%);z-index:-1}
 .cinema-copy{position:absolute;left:7%;top:48%;transform:translateY(-50%);width:min(550px,48%);z-index:3}
 .cinema-copy h1,.cinema-copy h2{font:normal clamp(2.8rem,6vw,6rem)/1.05 Georgia,serif;color:#ffda8a;text-shadow:0 0 25px #e9933a77;margin:16px 0}
 .cinema-copy p{font-size:clamp(1rem,1.5vw,1.25rem);line-height:1.6;max-height:35vh;overflow:auto}
 .cinema-ink{clip-path:inset(0 calc((1 - var(--ink,1))*100%) 0 0)}
 .cinema-kicker{font:12px monospace;letter-spacing:.25em;text-transform:uppercase;color:#e7b968}
 .cinema-actions{display:flex;gap:18px;flex-wrap:wrap;margin-top:20px}
 .cinema-actions button,.cinema-actions a{background:none;border:0;border-bottom:1px solid #b98643;color:#ffdc98;padding:8px 0;cursor:pointer;text-decoration:none;font:inherit}
 .cinema-fly{position:absolute;left:0;top:0;width:clamp(110px,17vw,245px);z-index:4;pointer-events:none;will-change:transform;filter:drop-shadow(0 0 8px #ffb328) drop-shadow(0 0 20px #e98b0b)}
 .gold-wing{width:100%;overflow:visible;animation:flutter .28s ease-in-out infinite alternate;transform-origin:58% 65%}
 @keyframes flutter{from{transform:scaleY(1) rotate(-3deg)}to{transform:scaleY(.84) rotate(3deg)}}
 .cinema-dust{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
 .cinema-light{position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;background:#ffe6a0;opacity:calc(1 - var(--assembly,0));box-shadow:0 0 15px 5px #ffb52a,0 0 45px 12px #e99b2c77;transform:translate(-50%,-50%)}
 .cinema-hint{position:absolute;bottom:24px;left:7%;font:11px monospace;letter-spacing:.2em;color:#e8bb78;text-transform:uppercase}
 @media(max-width:700px){.cinema-copy{width:86%;top:60%}.cinema-copy h1,.cinema-copy h2{font-size:2.7rem}.cinema-shade{background:#03040b99}}
 @media(prefers-reduced-motion:reduce){.gold-wing,.virtual-city{animation:none}.cinema-ink{clip-path:none}}
 `}</style>
 <div className="cinema-track" style={{height:chapters.length*100+"vh"}}>
 {chapters.map((ch,i)=><div key={ch.id} id={"film-"+ch.id} style={{position:"absolute",top:i*100+"vh",width:1}}/>)}
 <div className="cinema-stage">
 {index>0&&<City key={index} district={index}/>}
 {index>0&&<div className="cinema-shade"/>}
 {index===0&&<div className="cinema-light" style={{opacity:"var(--seed, 1)"}}/>}
 <canvas ref={dust} className="cinema-dust"/>
 <div ref={fly} className="cinema-fly"><Butterfly/></div>
 <div className="cinema-copy" key={s.id}>
 <div ref={ink} className="cinema-ink"><div className="cinema-kicker">{s.sub}</div>
 {index===0?<h1>{s.title}</h1>:<h2>{s.title}</h2>}<p>{s.body}</p></div>
 <div className="cinema-actions">
 {index===0&&<><button onClick={()=>jump("projects")}>Explore projects →</button><a href={siteConfig.resumePath}>Resume</a></>}
 {s.id==="projects"&&projects.map(p=><button key={p.slug} onClick={()=>jump("project-"+p.slug)}>{p.name} →</button>)}
 {"href" in s&&<a href={s.href as string}>Enter project →</a>}
 {s.id==="contact"&&contactChannels.map(ch=><a key={ch.id} href={ch.href}>{ch.label} ↗</a>)}
 {index>0&&<button onClick={()=>jump("intro")}>Back to beginning</button>}
 </div></div>
 <div className="cinema-hint">{index===chapters.length-1?"End of journey":"Scroll to travel ↓"}</div>
 </div></div></div>
}
