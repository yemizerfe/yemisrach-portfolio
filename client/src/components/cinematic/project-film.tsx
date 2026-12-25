"use client";
import {useEffect,useRef} from "react";
import Link from "next/link";
import {City,Butterfly} from "@/components/cinematic/golden-journey";
import type {Project} from "@/types/portfolio";
import {CaseStudyBlocks} from "@/components/shared/case-study-blocks";

export function ProjectFilm({project}:{project:Project}){
 const root=useRef<HTMLDivElement>(null),fly=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  let raf=0; const tick=()=>{
   const el=root.current,b=fly.current;if(!el||!b)return;
   const rect=el.getBoundingClientRect(),h=innerHeight;
   const p=Math.max(0,Math.min(1,-rect.top/Math.max(1,rect.height-h)));
   b.style.transform="translate3d("+((.18+.58*p)*innerWidth)+"px,"+((.25+.09*Math.sin(p*12))*h)+"px,0) rotate("+Math.sin(p*15)*7+"deg)";
   raf=requestAnimationFrame(tick);
  };raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);
 },[]);
 return <main ref={root} className="project-film">
 <style>{`
 .project-film{background:#07080e;color:#ffe0a3;position:relative}
 .pf-stage{height:100vh;position:sticky;top:0;overflow:hidden;isolation:isolate}
 .pf-stage .virtual-city{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 .pf-stage:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#05060de8,#05060d66 55%,transparent)}
 .pf-fly{position:absolute;top:0;left:0;width:clamp(100px,15vw,220px);pointer-events:none;filter:drop-shadow(0 0 12px #ffae28)}
 .pf-fly .gold-wing{width:100%;animation:pf-flutter .38s ease-in-out infinite alternate}
 @keyframes pf-flutter{to{transform:scaleY(.85) rotate(3deg)}}
 .pf-copy{position:absolute;left:7%;top:45%;transform:translateY(-50%);max-width:min(620px,80%)}
 .pf-copy h1{font:normal clamp(3rem,7vw,7rem)/1 Georgia,serif;color:#ffda8a}
 .pf-copy p{font-size:1.2rem;line-height:1.6}
 .pf-copy a,.pf-end a{color:#ffda8a;text-decoration:underline}
 .pf-chapter{position:relative;min-height:80vh;padding:12vh 8%;background:linear-gradient(120deg,#080910,#17121a 70%,#382619);border-top:1px solid #a16b36}
 .pf-chapter h2,.pf-chapter p,.pf-chapter span{color:inherit}
 .pf-chapter h2{font-family:Georgia,serif;color:#ffda8a}
 .pf-end{padding:12vh 8%;background:#080910}
 `}</style>
 <section className="pf-stage"><City district={3}/><div ref={fly} className="pf-fly"><Butterfly/></div>
 <div className="pf-copy"><a href="/">← Return to city</a><p>{project.category}</p><h1>{project.name}</h1><p>{project.tagline}</p><p>Scroll to enter the building ↓</p></div></section>
 {project.caseStudy.map((block,i)=><section className="pf-chapter" key={block.id}><p>SCENE {String(i+1).padStart(2,"0")}</p><CaseStudyBlocks blocks={[block]}/></section>)}
 <div className="pf-end"><a href="/">← Return to the city</a></div>
 </main>
}
