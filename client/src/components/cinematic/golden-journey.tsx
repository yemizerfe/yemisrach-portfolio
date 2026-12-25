"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

const gold = "#ffc65c";


// Photographic city backdrop; decorative layers never intercept navigation.
function Skyline({ district = false }: {district?:boolean}) {
 return <div aria-hidden="true" style={{position:"absolute",inset:0,backgroundImage: `linear-gradient(0deg,rgba(13,8,4,.30),rgba(5,7,14,.08)),url("https://images.unsplash.com/${district ? "photo-1486406146926-c627a92ad1ab" : "photo-1519501025264-65ba15a82390"}?auto=format&fit=crop&w=2200&q=85")`,backgroundSize:"cover",backgroundPosition:"center",filter:"sepia(.32) saturate(1.25)",animation:"city-drift 32s ease-in-out infinite alternate"}}/>;
}

function Butterfly() {
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=ref.current; if(!el) return;
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0, last=0, x=0, y=0, angle=0, initialized=false;
  let writing: {target:HTMLElement; start:number; fromX:number; fromY:number} | null=null;
  const begin=(e:Event)=>{const target=(e as CustomEvent<HTMLElement>).detail; writing={target,start:performance.now(),fromX:x,fromY:y};};
  window.addEventListener("gold-write",begin);
  const draw=(now:number)=>{
   const dt=Math.min(50,now-(last||now)); last=now;
   const t=now/1000,w=window.innerWidth,h=window.innerHeight;
   const size=el.offsetWidth;
   // A continuous figure-eight over the skyline, with no teleport at the loop boundary.
   let tx=w*(.64+.27*Math.sin(t*.42)), ty=h*(.35+.16*Math.sin(t*.84+.6));
   if(writing){
    const r=writing.target.getBoundingClientRect();
    const p=Math.min(1,(now-writing.start)/1500);
    const ease=p*p*(3-2*p);
    const lineX=r.left+r.width*p-size*.72, lineY=r.top+r.height*.65-size*.48;
    const enter=Math.min(1,p*5); const blend=enter*enter*(3-2*enter);
    tx=writing.fromX*(1-blend)+lineX*blend; ty=writing.fromY*(1-blend)+lineY*blend;
    if(p>=1) writing=null;
   }
   if(!initialized){x=tx;y=ty;initialized=true;}
   const k=1-Math.exp(-dt/115), dx=tx-x, dy=ty-y;
   x+=dx*k;y+=dy*k;
   const desired=Math.max(-22,Math.min(22,dx*.45+Math.sin(t*2)*4));
   angle+=(desired-angle)*(1-Math.exp(-dt/180));
   el.style.transform=`translate3d(${x}px,${y}px,0) rotate(${angle}deg)`;
   frame=requestAnimationFrame(draw);
  };
  const sync=()=>{cancelAnimationFrame(frame);last=0;if(!mq.matches&&!document.hidden)frame=requestAnimationFrame(draw);};
  sync();mq.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener("gold-write",begin);mq.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync);};
 },[]);
 return <div ref={ref} aria-hidden="true" className="gold-butterfly"><img src="/golden-butterfly.webp" alt="" style={{width:"100%",height:"auto",display:"block",filter:"drop-shadow(0 0 8px #ffb52b)"}}/></div>;
}

function WritingTitle({text}:{text:string}) {
 const ref=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{
   const el=ref.current;if(!el||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){window.dispatchEvent(new CustomEvent("gold-write",{detail:el}));el.classList.add("write-on");observer.disconnect()}},{threshold:.2});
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
 .gold-butterfly:before{content:"";position:absolute;right:80%;top:55%;width:110px;height:3px;background:linear-gradient(90deg,transparent,#ffd16b);box-shadow:0 0 14px #ffb329;transform:rotate(12deg);border-radius:50%}
 @keyframes city-drift{from{transform:scale(1.02) translateX(-.5%)}to{transform:scale(1.12) translateX(1%)}}
 .gold-butterfly img{animation:butterfly-breathe 1.1s ease-in-out infinite alternate;transform-origin:65% 48%}
 @keyframes butterfly-breathe{from{transform:scaleY(1)}to{transform:scaleY(.92)}}
 .gold-wing{transform-origin:80px 63px;animation:gold-flap .35s ease-in-out infinite alternate}
 @keyframes gold-flap{to{transform:scaleX(.65)}}
 .gold-writing.write-on{animation:gold-write 1.6s ease-out both}
 @keyframes gold-write{from{clip-path:inset(0 100% 0 0);filter:brightness(2)}to{clip-path:inset(0 0 0 0);filter:brightness(1)}}
 .gold-buildings{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;padding:40px 6vw 80px;background:#090c14}
 .gold-project{display:flex;flex-direction:column;justify-content:end;min-height:250px;background:linear-gradient(180deg,#151b27,#302115 80%,#100d0a);box-shadow:inset 0 0 24px #b47a2929,0 0 20px #f7b64a15;border-radius:6px 6px 0 0}
 .gold-project{position:relative;overflow:hidden;border-radius:0;min-height:320px;clip-path:polygon(8% 9%,50% 0,92% 9%,100% 100%,0 100%);padding:30px 20px 20px;background:linear-gradient(90deg,#11151e,#4c3520 48%,#15151a 52%,#090b12);border-top:2px solid #ffcc70}
 .gold-project:before{content:"";position:absolute;inset:25px 12px 100px;background:repeating-linear-gradient(90deg,transparent 0 13px,#ffbe5355 14px 17px,transparent 18px 26px),repeating-linear-gradient(0deg,transparent 0 15px,#ffbe5333 16px 19px,transparent 20px 25px);mask-image:linear-gradient(black,transparent);pointer-events:none}
 .gold-project strong{position:relative;font-family:Georgia,serif;font-size:1.6rem;color:#ffd17a}
 .gold-project small{color:#e7d3b3;line-height:1.5;margin-top:8px}
 @media(max-width:700px){.gold-buildings{grid-template-columns:repeat(2,minmax(0,1fr))}.gold-copy{padding:100px 6vw 50px}.gold-scene:after{background:linear-gradient(90deg,#03060de8,#03060d70)}.gold-butterfly{width:65px}}
 @media(prefers-reduced-motion:reduce){.gold-wing,.gold-writing.write-on,.gold-butterfly img{animation:none}.gold-butterfly{display:none}}
 `}</style>
 <Butterfly/>
 <section id="top" className="gold-scene"><div className="absolute inset-0 -z-10"><Skyline/></div>
 <div className="gold-copy"><div className="gold-kicker">The awakening · Ethiopia</div><WritingTitle text={siteConfig.name}/><p style={{color:gold}}>{siteConfig.role}</p><p>{siteConfig.intro}</p><p>{siteConfig.supporting}</p>
 <div className="gold-actions"><a href="#projects">Explore projects</a><Link href={siteConfig.resumePath}>View resume</Link><a href="#contact">Contact me</a></div></div></section>
 <section id="projects" className="gold-scene"><div className="absolute inset-0 -z-10"><Skyline district/></div><div className="gold-copy"><div className="gold-kicker">The project skyline</div><h2>Explore my work</h2><p>Enter a project to explore its engineering case study.</p></div></section>
 <div className="gold-buildings">{projects.map(p=><Link key={p.slug} href={`/projects/${p.slug}`} className="gold-project"><strong>{p.name}</strong><small>{p.tagline}</small><small>Enter project →</small></Link>)}</div>
 </div>;
}
