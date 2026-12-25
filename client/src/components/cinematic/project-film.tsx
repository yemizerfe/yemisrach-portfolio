"use client";
import {useEffect,useRef,useState} from "react";
import {City,Butterfly,PalaceHall} from "@/components/cinematic/golden-journey";
import type {Project} from "@/types/portfolio";

// Preserve case-study content as cinematic typography rather than legacy cards.
function lines(value: unknown): string[] {
 if(typeof value==="string") return [value];
 if(Array.isArray(value)) return value.flatMap(lines);
 if(value && typeof value==="object") return Object.entries(value).filter(([k])=>!["id","kind","status","src","url","href","image","images"].includes(k)).flatMap(([,v])=>lines(v));
 return [];
}
export function ProjectFilm({project}:{project:Project}){
 const root=useRef<HTMLElement>(null),fly=useRef<HTMLDivElement>(null),ink=useRef<HTMLDivElement>(null);
 const [scene,setScene]=useState(0);
 const blocks=project.caseStudy;
 const count=blocks.length+2;
 useEffect(()=>{
 let raf=0,last=0,p=0,x=0,y=0,active=-1;
 const tick=(t:number)=>{const el=root.current,b=fly.current;if(!el||!b)return;
 const dt=Math.min(40,t-(last||t));last=t;
 const h=innerHeight,w=innerWidth;
 const target=Math.max(0,Math.min(count-1,-el.getBoundingClientRect().top/h));
 p+=(target-p)*(1-Math.exp(-dt/150));
 const n=Math.min(count-1,Math.floor(p+.4));if(n!==active){active=n;setScene(n)}
 const tx=w*(.12+.72*(.5-.5*Math.cos(p*Math.PI)));
 let ty=h*(.32+.10*Math.sin(p*2.5)+.025*Math.sin(t/240));
 const writing=ink.current; const written=n===0?1:Math.min(1,Math.max(0,(p-n+.4)*1.6));
 let writeX=tx; if(writing && written>0 && written<1){const rect=writing.getBoundingClientRect();writeX=rect.left+rect.width*written;ty=rect.top+rect.height*.5+5*Math.sin(t/250);}
 if(!x){x=tx;y=ty}x+=(writeX-x)*(1-Math.exp(-dt/120));y+=(ty-y)*(1-Math.exp(-dt/120));
 b.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${12*Math.sin(t/370)+4*Math.sin(t/170)}deg)`;
 if(ink.current)ink.current.style.setProperty("--write",String(n===0?1:Math.min(1,Math.max(0,(p-n+.4)*1.6))));
 raf=requestAnimationFrame(tick)};
 raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);
 },[count]);
 const block=scene>0&&scene<=blocks.length?blocks[scene-1]:null;
 return <main ref={root} className="project-film" style={{height:count*100+"vh"}}>
 <style>{`
 .project-film{background:#07080e;color:#ffe0a3;position:relative}
 .pf-stage{height:100vh;position:sticky;top:0;overflow:hidden;isolation:isolate}
 .pf-stage .virtual-city,.pf-stage .fantasy-realm,.pf-stage .palace-hall,.pf-interior{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 .pf-stage:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#05060de8,#05060d66 55%,transparent)}
 .pf-fly{position:absolute;top:0;left:0;width:clamp(100px,15vw,220px);pointer-events:none;z-index:4;filter:drop-shadow(0 0 12px #ffae28)}
 .pf-fly .gold-wing{width:100%;animation:pf-flutter .32s ease-in-out infinite alternate}
 @keyframes pf-flutter{to{transform:scaleY(.72) rotate(4deg)}}
 .pf-copy{position:absolute;left:7%;top:54%;transform:translateY(-50%);max-width:min(650px,80%);max-height:65vh;overflow:auto}
 .pf-copy h1,.pf-copy h2{font:normal clamp(2.4rem,5vw,5rem)/1.05 Georgia,serif;color:#ffda8a}
 .pf-copy p,.pf-copy li{font-size:clamp(1rem,1.4vw,1.25rem);line-height:1.6}
 .pf-copy a{color:#ffda8a;text-decoration:underline}
 .pf-ink{clip-path:inset(0 calc((1 - var(--write,1))*100%) 0 0)}
 .pf-nav{position:absolute;bottom:4%;left:7%;display:flex;gap:20px;z-index:5}
 .pf-nav a,.pf-nav button{background:none;border:0;color:#ffda8a;text-decoration:underline;cursor:pointer;font:inherit}
 @media(prefers-reduced-motion:reduce){.pf-fly .gold-wing{animation:none}.pf-ink{clip-path:none}}
 `}</style>
 <section className="pf-stage">
 {scene===0?<City district={3}/>:<PalaceHall district={scene}/>}
 <div ref={fly} className="pf-fly"><Butterfly/></div>
 <div className="pf-copy" key={scene}><div ref={ink} className="pf-ink">
 <p>SCENE {String(scene+1).padStart(2,"0")} / {project.category}</p>
 {scene===0?<><h1>{project.name}</h1><p>{project.tagline}</p></>:block?<><h2>{block.title}</h2>{block.status==="planned"&&<p>Designed / planned</p>}<ul>{lines(block).filter(v=>v!==block.title&&v!==block.id).map((v,i)=><li key={i}>{v}</li>)}</ul></>:<h2>End of scene</h2>}
 </div></div>
 <nav className="pf-nav"><a href="/">← Return to city</a><button onClick={()=>window.scrollTo({top:scene===0?innerHeight:Math.min((scene+1)*innerHeight,(count-1)*innerHeight),behavior:"smooth"})}>{scene===0?"Enter building ↓":"Next scene ↓"}</button></nav>
 </section></main>
}
