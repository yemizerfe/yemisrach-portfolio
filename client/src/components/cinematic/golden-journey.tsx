"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { siteConfig, contactChannels } from "@/data/site";
import { aboutIntro, aboutJourney, aboutWorkingToward, education } from "@/data/about";
import { engineeringAreas } from "@/data/engineering-areas";

const scenes = [
 {id:"top", label:"The awakening", title:siteConfig.name, sub:siteConfig.role, body:siteConfig.intro, image:"photo-1519501025264-65ba15a82390"},
 {id:"journey", label:"01 / The city", title:"Building invisible systems", sub:"A backend engineering journey", body:siteConfig.supporting, image:"photo-1480714378408-67cf0d13bc1b"},
 {id:"projects", label:"02 / Projects", title:"The project district", sub:"Enter the buildings", body:"Explore the systems behind each project.", image:"photo-1486406146926-c627a92ad1ab"},
 ...projects.map(p=>({id:"project-"+p.slug,label:"Project / "+p.name,title:p.name,sub:p.tagline,body:"Explore the engineering case study.",image:"photo-1486406146926-c627a92ad1ab",href:"/projects/"+p.slug})),
 {id:"engineering",label:"03 / Engineering",title:"The systems chamber",sub:"Backend architecture & technology",body:engineeringAreas.map(a=>a.title+" — "+a.applied.join(", ")).join(" • "),image:"photo-1518770660439-4636190af475"},
 {id:"about",label:"04 / About",title:"About me",sub:education.degree,body:[...aboutIntro.paragraphs.map(p=>typeof p==="string"?p:p.before+p.emphasis+p.after),...aboutJourney.paragraphs,...aboutWorkingToward.paragraphs].join(" "),image:"photo-1519608487953-e999c86e7455"},
 {id:"contact",label:"05 / Contact",title:"Contact",sub:"Let’s build something meaningful",body:siteConfig.availability,image:"photo-1519501025264-65ba15a82390"}
];

function ButterflyArt(){
 return <img className="bf-photo" src="/golden-butterfly.webp" alt="" draggable={false}/>;
}
export function GoldenJourney(){
 const root=useRef<HTMLDivElement>(null), canvas=useRef<HTMLCanvasElement>(null), butterfly=useRef<HTMLDivElement>(null), copy=useRef<HTMLDivElement>(null);
 const [index,setIndex]=useState(0);
 useEffect(()=>{
  const el=root.current, c=canvas.current, b=butterfly.current, txt=copy.current;
  if(!el||!c||!b||!txt)return;
  const ctx=c.getContext("2d");if(!ctx)return;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,last=0,x=0,y=0,initialized=false,active=-1;
  const dust:{x:number;y:number;life:number;vx:number;vy:number}[]=[];
  const resize=()=>{const d=Math.min(devicePixelRatio||1,2);c.width=innerWidth*d;c.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0);};
  resize();window.addEventListener("resize",resize);
  const draw=(now:number)=>{
   const dt=Math.min(40,now-(last||now));last=now;
   const h=innerHeight,w=innerWidth;
   const pos=Math.max(0,Math.min(scenes.length-1,el.getBoundingClientRect().top*-1/h));
   const i=Math.min(scenes.length-1,Math.floor(pos+.45));
   if(i!==active){active=i;setIndex(i);}
   const intro=Math.min(1,pos*2.5);
   const tx=w*(pos<.4?.5+.22*intro:.62+.27*Math.sin(pos*1.7));
   const ty=h*(pos<.4?.5-.22*intro:.38+.19*Math.cos(pos*1.7));
   if(!initialized){x=tx;y=ty;initialized=true;}
   const k=reduced.matches?1:1-Math.exp(-dt/125);
   x+=(tx-x)*k;y+=(ty-y)*k;
   b.style.transform="translate3d("+x+"px,"+y+"px,0) translate(-50%,-50%) scale("+(.15+.85*intro)+")";
   b.style.opacity=String(intro);
   if(txt)txt.style.setProperty("--reveal",String(i===0?Math.min(1,Math.max(0,(pos-.12)*5)):Math.min(1,(pos-i+.45)*2.5)));
   if(!reduced.matches&&intro>.2&&dt>0){for(let j=0;j<7;j++)dust.push({x:x+(Math.random()-.5)*30,y:y+(Math.random()-.5)*20,life:1,vx:(Math.random()-.5)*.13,vy:(Math.random()-.5)*.13});}
   ctx.clearRect(0,0,w,h);
   for(let j=dust.length-1;j>=0;j--){const p=dust[j];p.life-=dt/1000;if(p.life<=0){dust.splice(j,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;ctx.shadowBlur=12;ctx.shadowColor="#ffad16";ctx.fillStyle="rgba(255,193,53,"+p.life*.85+")";ctx.beginPath();ctx.arc(p.x,p.y,1+p.life*2,0,Math.PI*2);ctx.fill();}
   frame=requestAnimationFrame(draw);
  };
  frame=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(frame);window.removeEventListener("resize",resize);};
 },[]);
 const scene=scenes[index];
 const jump=(id:string)=>{document.getElementById("scene-"+id)?.scrollIntoView({behavior:"smooth"});};
 return <div ref={root} className="film">
 <style>{`
 .film{background:#030407;color:#f6e5c8;position:relative}
 .film-track{height:${scenes.length*100}vh;position:relative}
 .film-stage{position:sticky;top:0;height:100vh;overflow:hidden;background:#030407;isolation:isolate}
 .film-bg{position:absolute;inset:0;background-size:cover;background-position:center;z-index:-2;animation:film-in 1s ease both}
 .film-bg:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(3,4,7,.92),rgba(3,4,7,.55) 43%,rgba(3,4,7,.08)),linear-gradient(0deg,#03040788,transparent 30%)}
 @keyframes film-in{from{opacity:0;transform:scale(1.035)}to{opacity:1;transform:scale(1)}}
 .film-copy{position:absolute;left:7vw;top:50%;transform:translateY(-50%);width:min(560px,48vw);z-index:3}
 .film-copy .eyebrow{font:12px monospace;letter-spacing:.25em;color:#f6bf5e;text-transform:uppercase}
 .film-copy h1,.film-copy h2{font:normal clamp(2.6rem,6vw,6rem)/1.05 Georgia,serif;color:#ffd37a;margin:20px 0;text-shadow:0 0 28px #d88a2633}
 .film-copy p{font-size:clamp(1rem,1.5vw,1.25rem);line-height:1.65;max-height:35vh;overflow:auto}
 .film-copy .sub{color:#f9d69a;font-size:1.15rem}
 .film-ink{clip-path:inset(0 calc((1 - var(--reveal,1))*100%) 0 0)}
 .film-nav{position:absolute;top:20px;left:5vw;right:5vw;display:flex;gap:18px;justify-content:flex-end;z-index:5;flex-wrap:wrap}
 .film button,.film a{color:#ffdb92;cursor:pointer}
 .film-nav button{background:#08090c88;border:0;font-size:12px;letter-spacing:.12em;text-transform:uppercase}
 .film-links{display:flex;gap:16px;flex-wrap:wrap;margin-top:22px}
 .film-links a{border-bottom:1px solid #ad7839;text-decoration:none;padding:6px 0}
 .film-butterfly{position:absolute;top:0;left:0;width:clamp(70px,12vw,170px);z-index:4;pointer-events:none;will-change:transform;filter:drop-shadow(0 0 9px #ffb01b) drop-shadow(0 0 22px #e78a0b)}
 .bf-photo{width:100%;height:auto;display:block;mix-blend-mode:screen;filter:drop-shadow(0 0 8px #ffae17) drop-shadow(0 0 20px #ff9d00);animation:photo-wing .48s ease-in-out infinite alternate;transform-origin:65% 50%}
 @keyframes photo-wing{from{transform:scaleY(1) rotate(-2deg)}to{transform:scaleY(.88) rotate(2deg)}}
 .bf-art{width:100%;overflow:visible}
 .bf-left,.bf-right{transform-box:fill-box;animation:wingbeat .48s ease-in-out infinite alternate}
 .bf-left{transform-origin:right center}.bf-right{transform-origin:left center}
 @keyframes wingbeat{from{transform:scaleX(1)}to{transform:scaleX(.52)}}
 .film-dust{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
 .film-light{position:absolute;left:50%;top:50%;width:9px;height:9px;border-radius:50%;background:#ffe29a;box-shadow:0 0 12px 5px #ffb523,0 0 45px 14px #f6921a88;transform:translate(-50%,-50%);z-index:1}
 .film-hint{position:absolute;bottom:25px;left:7vw;color:#e7bd77;font:11px monospace;letter-spacing:.2em;text-transform:uppercase}
 .film-marker{position:absolute;width:1px;pointer-events:none}
 @media(max-width:700px){.film-copy{width:85vw;left:7vw;top:58%}.film-nav{gap:8px}.film-copy h1,.film-copy h2{font-size:2.8rem}.film-bg:after{background:linear-gradient(90deg,#030407dc,#03040755)}}
 @media(prefers-reduced-motion:reduce){.bf-left,.bf-right,.bf-photo,.film-bg{animation:none}.film-ink{clip-path:none}}
 `}</style>
 <div className="film-track">
 {scenes.map((s,i)=><div key={s.id} id={"scene-"+s.id} className="film-marker" style={{top:i*100+"vh"}}/>)}
 <div className="film-stage">
 {index>0&&<div key={scene.id} className="film-bg" style={{backgroundImage:"url(https://images.unsplash.com/"+scene.image+"?auto=format&fit=crop&w=2200&q=85)"}}/>}
 {index===0&&<div className="film-light"/>}
 <canvas ref={canvas} className="film-dust"/>
 <div ref={butterfly} className="film-butterfly"><ButterflyArt/></div>
 <nav className="film-nav" aria-label="Journey chapters">{[["top","Home"],["projects","Projects"],["engineering","Skills"],["about","About"],["contact","Contact"]].map(([id,label])=><button key={id} onClick={()=>jump(id)}>{label}</button>)}</nav>
 <div ref={copy} className="film-copy" key={scene.id}>
 <div className="film-ink"><div className="eyebrow">{scene.label}</div>
 {index===0?<h1>{scene.title}</h1>:<h2>{scene.title}</h2>}
 <div className="sub">{scene.sub}</div><p>{scene.body}</p></div>
 <div className="film-links">
 {index===0&&<><Link href={siteConfig.resumePath}>View resume</Link><button onClick={()=>jump("projects")}>Explore projects →</button></>}
 {scene.id==="projects"&&projects.map(p=><button key={p.slug} onClick={()=>jump("project-"+p.slug)}>{p.name} →</button>)}
 {"href" in scene&&<Link href={scene.href as string}>Enter project →</Link>}
 {scene.id==="contact"&&contactChannels.map(ch=><a key={ch.id} href={ch.href}>{ch.label} ↗</a>)}
 </div></div>
 <div className="film-hint">{index===scenes.length-1?"End of journey":"Scroll to continue ↓"}</div>
 </div></div></div>;
}
