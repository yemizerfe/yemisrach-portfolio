"use client";
import { useEffect, useRef, useState } from "react";

export function GoldenButterfly({className=""}:{className?:string}) {
 return <svg className={className} viewBox="0 0 120 90" aria-hidden="true" fill="none">
 <defs><linearGradient id="goldwing" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff4a5"/><stop offset=".35" stopColor="#f9c632"/><stop offset=".75" stopColor="#d88a0a"/><stop offset="1" stopColor="#ffe68b"/></linearGradient></defs>
 <g fill="url(#goldwing)" stroke="#543609" strokeWidth="2">
 <path d="M58 45C40 8 8 0 4 13C1 31 17 46 40 49C18 48 13 60 24 73C38 88 52 64 58 49Z"/>
 <path d="M62 45C80 8 112 0 116 13C119 31 103 46 80 49C102 48 107 60 96 73C82 88 68 64 62 49Z"/>
 </g><g stroke="#725015" strokeWidth="1.2" opacity=".8"><path d="M57 45L10 17M57 45L18 34M57 47L28 65M63 45L110 17M63 45L102 34M63 47L92 65"/></g>
 <g fill="#fff3b1"><circle cx="12" cy="19" r="2"/><circle cx="22" cy="33" r="2"/><circle cx="30" cy="66" r="2"/><circle cx="108" cy="19" r="2"/><circle cx="98" cy="33" r="2"/><circle cx="90" cy="66" r="2"/></g>
 <path d="M60 34Q55 45 60 65Q65 45 60 34Z" fill="#352510"/><path d="M59 37L51 26M61 37L69 26" stroke="#f4c75a" strokeWidth="1.5"/>
 </svg>;
}

// Each word remains real, selectable text. Scroll progress moves the butterfly
// across the words; reduced-motion users see the complete text immediately.
export function ButterflyWords({text, as="p", className=""}:{text:string;as?:"h1"|"h2"|"p";className?:string}) {
 const ref=useRef<HTMLDivElement>(null);
 const [progress,setProgress]=useState(1);
 const words=text.split(/\\s+/);
 useEffect(()=>{
  const el=ref.current;if(!el)return;
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0;
  const update=()=>{frame=0;if(mq.matches){setProgress(1);return;}
   const r=el.getBoundingClientRect();const vh=window.innerHeight;
   setProgress(Math.max(0,Math.min(1,(vh*.88-r.top)/Math.max(vh*.35,r.height+vh*.12))));
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  update();window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);mq.addEventListener("change",schedule);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);mq.removeEventListener("change",schedule)};
 },[]);
 const Tag=as;
 const count=Math.min(words.length,Math.floor(progress*words.length)+1);
 return <div ref={ref} className={"bw-wrap "+className}><Tag className="bw-text">{words.map((word,i)=><span key={i} className={"bw-word "+(i<count?"bw-ink":"")}>{word}{i===count-1&&progress<1&&<GoldenButterfly className="bw-fly"/>}{" "}</span>)}</Tag></div>;
}
