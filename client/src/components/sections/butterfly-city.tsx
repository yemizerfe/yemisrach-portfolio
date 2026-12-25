"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { GoldenButterfly, ButterflyWords } from "./golden-butterfly";

export function ButterflyCity(){
 const [progress,setProgress]=useState(0);
 const [active,setActive]=useState(0);
 const [paused,setPaused]=useState(false);
 const [manual,setManual]=useState(false);
 useEffect(()=>{
 let frame=0;
 const update=()=>{frame=0; const hero=document.getElementById("top"); if(hero)setProgress(Math.max(0,Math.min(1,window.scrollY/Math.max(1,hero.offsetHeight-window.innerHeight))));};
 const scroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
 update();window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll);return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll)};
 },[]);
 useEffect(()=>{
 const update=()=>{const el=document.getElementById("projects");if(!el)return;const r=el.getBoundingClientRect();if(r.top<=0&&r.bottom>window.innerHeight){const p=Math.max(0,Math.min(.999,( -r.top)/Math.max(1,r.height-window.innerHeight)));setActive(Math.floor(p*projects.length));setManual(false);}};
 window.addEventListener("scroll",update,{passive:true});return()=>window.removeEventListener("scroll",update);
 },[]);
 return <>
 <section id="top" className="gold-origin" data-paused={paused}>
 <div className="gold-stage">
 <div className="gold-dust" aria-hidden="true"/>
 <div className="gold-seed" style={{opacity:1-progress,transform:"scale("+(1+progress*3)+")"}}/>
 <div className="gold-identity" style={{opacity:1-Math.max(0,(progress-.55)/.45)}}>
 <p className="gold-kicker">THE INVISIBLE BUTTERFLY</p>
 <h1>{siteConfig.name}</h1><p className="gold-role">{siteConfig.role}</p>
 <p>{siteConfig.intro}</p><p>{siteConfig.supporting}</p>
 </div>
 <GoldenButterfly className="gold-born" /><div className="gold-born-cover" style={{opacity:1-progress}}/>
 <div className="gold-bottom"><span>Scroll to begin ↓</span><button onClick={()=>setPaused(!paused)}>{paused?"Enable motion":"Pause motion"}</button><a href="#projects">Skip to projects</a></div>
 </div></section>
 <section id="projects" className="gold-projects"><div className="gold-project-stage">
 <div className="gold-project-heading"><p className="gold-kicker">01 / SELECTED PROJECTS</p><ButterflyWords as="h2" text="A city of invisible systems"/><p>Explore the backend systems behind each building.</p></div>
 <div className="gold-skyline" aria-label="Interactive project city">
 <div className="gold-cityglow"/>
 {projects.map((p,i)=><button key={p.slug} className={"gold-tower "+(active===i?"is-active":"")} style={{height:(52+(i%3)*14)+"%",left:(5+i*23)+"%"}} onClick={()=>{setActive(i);setManual(true)}} aria-pressed={active===i}>
 <span className="gold-roof"/><span className="gold-windows"/><span className="gold-tower-name">{p.name}</span>
 </button>)}
 <div className="gold-cityfly" style={{left:(10+active*23)+"%"}}><GoldenButterfly/></div>
 </div>
 <div className="gold-project-detail" aria-live="polite">
 <p className="gold-kicker">BUILDING {String(active+1).padStart(2,"0")}</p>
 <h3>{projects[active].name}</h3><p>{projects[active].category}</p><p>{projects[active].summary}</p>
 <p className="gold-stack">{projects[active].backendStack.join(" · ")}</p>
 <div className="gold-links"><Link href={"/projects/"+projects[active].slug}>Explore case study ↗</Link>
 {projects[active].githubUrl&&<a href={projects[active].githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}
 {projects[active].liveUrl&&<a href={projects[active].liveUrl} target="_blank" rel="noreferrer">Live project ↗</a>}</div>
 </div>
 </div></section>
 </>;
}
