"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { GoldenButterfly, ButterflyWords } from "./golden-butterfly";

export function ButterflyCity(){
 const [active,setActive]=useState(0);
 const [inside,setInside]=useState<number|null>(null);
 const [paused,setPaused]=useState(false);
 const [progress,setProgress]=useState(0);
 const [flight,setFlight]=useState({x:50,y:25});
 const [portal,setPortal]=useState(false);
 const hero=useRef<HTMLElement>(null);
 const city=useRef<HTMLElement>(null);
 const closeRef=useRef<HTMLButtonElement>(null);
 const trigger=useRef<HTMLButtonElement|null>(null);
 useEffect(()=>{
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0;
  const update=()=>{frame=0;
   const h=hero.current,c=city.current;
   if(h){const p=Math.max(0,Math.min(1,-h.getBoundingClientRect().top/Math.max(1,h.offsetHeight-window.innerHeight)));setProgress(p);}
   if(c){const r=c.getBoundingClientRect();if(r.top<window.innerHeight&&r.bottom>0){
    const p=Math.max(0,Math.min(.999,-r.top/Math.max(1,c.offsetHeight-window.innerHeight)));
    const i=Math.min(projects.length-1,Math.floor(p*projects.length));setActive(i);
    const local=p*projects.length-i;
    setFlight({x:14+i*23+Math.sin(local*Math.PI)*4,y:22+local*48});
   }}
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  update();window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule)};
 },[]);
 useEffect(()=>{
  if(inside===null)return;
  const previous=document.body.style.overflow;document.body.style.overflow="hidden";
  closeRef.current?.focus();
  const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setInside(null);
   if(e.key==="Tab"){const nodes=Array.from(document.querySelectorAll<HTMLElement>(".gold-room button,.gold-room a[href]"));const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}};
  window.addEventListener("keydown",key);return()=>{document.body.style.overflow=previous;window.removeEventListener("keydown",key);trigger.current?.focus()};
 },[inside]);
 const enter=(i:number,el:HTMLButtonElement)=>{trigger.current=el;setActive(i);if(paused){setInside(i);return;}setPortal(true);window.setTimeout(()=>{setInside(i);setPortal(false)},650)};
 const goCity=()=>{if(paused){city.current?.scrollIntoView({behavior:"auto"});return;}setPortal(true);window.setTimeout(()=>{city.current?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});setPortal(false)},650)};
 const p=inside===null?null:projects[inside];
 return <>
 <section id="top" ref={hero} className="gold-origin" data-paused={paused}>
 <div className="gold-stage">
 <div className="gold-dust" aria-hidden="true"/>
 <div className="gold-seed" style={{opacity:Math.max(0,1-progress*5)}}/>
 <div className="gold-identity" style={{opacity:1-Math.max(0,(progress-.65)/.35)}}>
 <p className="gold-kicker">THE INVISIBLE BUTTERFLY</p>
 <h1>{siteConfig.name}</h1><p className="gold-role">{siteConfig.role}</p>
 <p>{siteConfig.intro}</p><p>{siteConfig.supporting}</p>
 </div>
 <div className="gold-hero-flight" style={{left:(50+Math.sin(progress*Math.PI*2)*18)+"%",top:(23+progress*51)+"%",opacity:paused?0:Math.min(1,progress*5),transform:"translate(-50%,-50%) rotate("+(progress*30-15)+"deg)"}}><GoldenButterfly/></div>
 <div className="gold-bottom"><span>Scroll to follow ↓</span><button onClick={()=>setPaused(!paused)}>{paused?"Enable motion":"Pause motion"}</button><button onClick={goCity}>Enter the city ↗</button></div>
 </div></section>
 <section id="projects" ref={city} className="gold-projects" data-paused={paused}><div className="gold-project-stage">
 <div className="gold-project-heading"><p className="gold-kicker">01 / SELECTED PROJECTS</p><ButterflyWords as="h2" text="A city of invisible systems"/><p>Follow the butterfly. Choose a building to enter its project room.</p></div>
 <div className="gold-skyline" aria-label="Interactive project city"><div className="gold-cityglow"/>
 {projects.map((item,i)=><button key={item.slug} className={"gold-tower "+(active===i?"is-active":"")} style={{height:(52+(i%3)*14)+"%",left:(5+i*23)+"%"}} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={e=>enter(i,e.currentTarget)}>
 <span className="gold-roof"/><span className="gold-windows"/><span className="gold-tower-name">{item.name}</span><span className="gold-door"/>
 </button>)}
 <div className="gold-cityfly" style={{left:flight.x+"%",top:flight.y+"%"}}><GoldenButterfly/></div>
 </div>
 <div className="gold-project-detail" aria-live="polite"><p className="gold-kicker">BUILDING {String(active+1).padStart(2,"0")}</p>
 <h3>{projects[active].name}</h3><p>{projects[active].category}</p><p>{projects[active].summary}</p>
 <p className="gold-stack">{projects[active].backendStack.join(" · ")}</p>
 <div className="gold-links"><button onClick={e=>enter(active,e.currentTarget)}>Enter building →</button><Link href={"/projects/"+projects[active].slug}>Case study ↗</Link></div></div>
 </div></section>
 {p&&<div className="gold-room" data-paused={paused} role="dialog" aria-modal="true" aria-label={p.name+" project room"}>
 <div className="gold-room-inner"><button ref={closeRef} className="gold-room-close" onClick={()=>setInside(null)}>← Back to city</button>
 <div className="gold-room-art" aria-hidden="true"><div className="gold-room-hall"/><div className="gold-room-butterfly"><GoldenButterfly/></div></div>
 <div className="gold-room-copy"><p className="gold-kicker">PROJECT ROOM / {String((inside??0)+1).padStart(2,"0")}</p><h2>{p.name}</h2><p>{p.category}</p><p>{p.summary}</p><p className="gold-stack">{p.backendStack.join(" · ")}</p>
 <div className="gold-links"><Link href={"/projects/"+p.slug} onClick={()=>setInside(null)}>Full case study ↗</Link>{p.githubUrl&&<a href={p.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}{p.liveUrl&&<a href={p.liveUrl} target="_blank" rel="noreferrer">Live project ↗</a>}</div>
 <button className="gold-next" onClick={()=>setInside(((inside??0)+1)%projects.length)}>Next building →</button></div></div></div>}
 {portal&&<div className="gold-portal" aria-hidden="true"><span/></div>}
 </>;
}
