"use client";
import { useEffect } from "react";

export function WritingJourney() {
 useEffect(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;
  const targets = Array.from(document.querySelectorAll<HTMLElement>("main h1, main h2, main h3, main p, .gold-journey p, .gold-journey h2, .gold-project strong, .gold-project small"))
   .filter(el => !el.closest("nav") && !el.classList.contains("gold-writing") && !el.querySelector("h1,h2,h3,p") && !!el.textContent?.trim());
  let active = true;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const queue: HTMLElement[] = [];
  let busy = false;
  const next = () => {
   if (!active || busy) return;
   const el = queue.shift(); if (!el) return;
   if (el.getBoundingClientRect().bottom < 0 || el.getBoundingClientRect().top > window.innerHeight) { el.style.opacity = ""; next(); return; }
   busy = true;
   el.style.opacity = "";
   el.animate([{clipPath:"inset(0 100% 0 0)",filter:"brightness(1.8)"},{clipPath:"inset(0 0 0 0)",filter:"brightness(1)"}],{duration:1500,easing:"linear"});
   window.dispatchEvent(new CustomEvent("gold-write",{detail:el}));
   timer=setTimeout(()=>{busy=false;next();},1550);
  };
  const observer = new IntersectionObserver(entries=>{
   for(const entry of entries) if(entry.isIntersecting) {const el=entry.target as HTMLElement; observer.unobserve(el);queue.push(el);}
   next();
  },{threshold:0.1});
  targets.forEach(el=>{el.style.opacity="0";observer.observe(el);});
  return ()=>{active=false;clearTimeout(timer);observer.disconnect();targets.forEach(el=>{el.style.opacity="";});};
 },[]);
 return null;
}
