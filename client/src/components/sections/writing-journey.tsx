"use client";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { GoldenButterfly } from "./golden-butterfly";

// Enhance existing server-rendered content without replacing its copy or links.
export function WritingJourney({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 const fly=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const host=root.current, butterfly=fly.current;if(!host||!butterfly)return;
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  const paused=()=>document.querySelector(".gold-origin")?.getAttribute("data-paused")==="true";
  const elements=Array.from(host.querySelectorAll<HTMLElement>("h1,h2,h3,p,li")).filter(e=>e.textContent?.trim()&&!e.closest("button,a,nav,form")&&!e.querySelector("h1,h2,h3,p,li"));
  let frame=0;
  const update=()=>{frame=0;let point:{x:number;y:number}|null=null;
   for(const e of elements){
    const r=e.getBoundingClientRect(), vh=window.innerHeight;
    const p=media.matches||paused()?1:Math.max(0,Math.min(1,(vh*.85-r.top)/Math.max(90,r.height+vh*.12)));
    e.style.clipPath=p>=1?"":`inset(0 ${(1-p)*100}% 0 0)`;
    if(p>0&&p<1&&r.bottom>0&&r.top<vh)point={x:r.left+r.width*p,y:r.top+r.height*.5};
   }
   butterfly.style.display=point?"block":"none";
   if(point){butterfly.style.left=point.x+"px";butterfly.style.top=point.y+"px";}
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  update();const observer=new MutationObserver(schedule);const origin=document.querySelector(".gold-origin");if(origin)observer.observe(origin,{attributes:true,attributeFilter:["data-paused"]});
  window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);media.addEventListener("change",schedule);
  return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule);elements.forEach(e=>e.style.clipPath="");};
 },[]);
 return <div ref={root} className="writing-journey">{children}<div ref={fly} className="writing-fly" aria-hidden="true"><GoldenButterfly/></div></div>;
}
