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
 const hues=["#f5b657","#8edcfa","#c5a0ff","#f5b657","#8be5ce","#d5a5ff","#f5b657"];
 const glow=hues[district%hues.length];
 return <div className="fantasy-realm" aria-hidden="true" key={district} style={{"--realm-glow":glow} as React.CSSProperties}>
 <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="realm-art">
 <defs>
 <linearGradient id="realm-sky" x2=".25" y2="1"><stop stopColor="#080b24"/><stop offset=".5" stopColor="#272044"/><stop offset="1" stopColor="#d18b62"/></linearGradient>
 <linearGradient id="realm-stone" x2=".8" y2="1"><stop stopColor="#514263"/><stop offset=".5" stopColor="#201d38"/><stop offset="1" stopColor="#090f24"/></linearGradient>
 <linearGradient id="realm-roof" x2="1" y2="1"><stop stopColor="#a4788b"/><stop offset=".45" stopColor="#4b365c"/><stop offset="1" stopColor="#15152d"/></linearGradient>
 <radialGradient id="realm-halo"><stop stopColor={glow} stopOpacity=".7"/><stop offset=".4" stopColor={glow} stopOpacity=".18"/><stop offset="1" stopColor={glow} stopOpacity="0"/></radialGradient>
 <linearGradient id="realm-water" x2="0" y2="1"><stop stopColor="#ab756b"/><stop offset="1" stopColor="#090e25"/></linearGradient>
 </defs>
 <rect width="1600" height="900" fill="url(#realm-sky)"/>
 <circle cx="1110" cy="260" r="320" fill="url(#realm-halo)"/>
 <circle cx="1110" cy="260" r="91" fill={glow} opacity=".82"/>
 <circle cx="1110" cy="260" r="106" fill="none" stroke={glow} opacity=".4"/>
 {Array.from({length:130},(_,i)=><circle key={i} cx={(i*137+37)%1600} cy={(i*79+17)%470} r={i%5===0?2:1} fill="#fff0c7" opacity={.25+(i%7)*.09}/>)}
 <path d="M0 475 L120 330 215 405 340 290 450 420 590 320 730 455 850 340 980 450 1100 345 1220 430 1390 300 1600 430 V700 H0Z" fill="#35304f" opacity=".8"/>
 <path d="M0 560 Q170 420 330 510 T650 480 T970 500 T1300 470 T1600 500 V740 H0Z" fill="#24233e"/>
 <rect y="665" width="1600" height="235" fill="url(#realm-water)"/>
 {Array.from({length:26},(_,i)=><path key={i} d={`M${650+(i*73)%600} ${690+i*8} h${30+(i*29)%140}`} stroke={glow} opacity={.12+(i%4)*.06} strokeWidth="2"/>)}
 <g transform="translate(830 0)">
 {[[0,420,105,240],[105,350,120,310],[220,265,130,395],[350,365,110,295],[455,410,115,250]].map(([x,y,w,h],i)=><g key={i}>
 <path d={`M${x} ${y} h${w} v${h} h-${w}Z`} fill="url(#realm-stone)" stroke="#8d6d80" strokeWidth="2"/>
 <path d={`M${x-15} ${y} Q${x+w*.25} ${y-22} ${x+w/2} ${y-110} Q${x+w*.75} ${y-22} ${x+w+15} ${y}Z`} fill="url(#realm-roof)" stroke={glow} strokeOpacity=".55" strokeWidth="2"/>
 <path d={`M${x+w/2} ${y-110} v-24`} stroke={glow} strokeWidth="3"/>
 {Array.from({length:3},(_,j)=><path key={j} d={`M${x+20+j*(w-35)/3} ${y+42} q8 -18 16 0 v29 h-16Z`} fill={glow} opacity=".8"/>)}
 </g>)}
 <path d="M-45 660 Q250 615 610 660 L590 700 Q250 735 -25 700Z" fill="#14152c" stroke="#6b5366" strokeWidth="3"/>
 </g>
 <path d="M0 720 Q160 610 340 715 T690 735 Q850 710 960 760 L0 900Z" fill="#11162b"/>
 <path d="M1600 690 Q1490 650 1410 745 L1330 900 H1600Z" fill="#11162b"/>
 <path d="M0 0 H1600 V65 Q1420 5 1310 60 T1020 40 Q850 0 690 70 T340 40 Q160 10 0 110Z" fill="#090d21" opacity=".8"/>
 </svg>
 <div className="realm-mist"/><div className="realm-vignette"/>
 </div>;
}

export function PalaceHall({district=0}:{district?:number}){
 const colors=["#e7b966","#a7c9ff","#bda0ef","#f3bc72","#80d9c8"];
 const light=colors[district%colors.length];
 return <div className="palace-hall" aria-hidden="true">
 <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
 <defs>
 <linearGradient id="ph-wall" x2=".8" y2="1"><stop stopColor="#55435a"/><stop offset=".5" stopColor="#211e32"/><stop offset="1" stopColor="#0b1020"/></linearGradient>
 <linearGradient id="ph-floor" x2=".2" y2="1"><stop stopColor="#66505a"/><stop offset="1" stopColor="#151326"/></linearGradient>
 <linearGradient id="ph-pillar" x2="1" y2="0"><stop stopColor="#151527"/><stop offset=".22" stopColor="#564050"/><stop offset=".48" stopColor="#92715e"/><stop offset=".7" stopColor="#493447"/><stop offset="1" stopColor="#18172a"/></linearGradient>
 <radialGradient id="ph-light"><stop stopColor={light} stopOpacity=".8"/><stop offset=".35" stopColor={light} stopOpacity=".22"/><stop offset="1" stopColor={light} stopOpacity="0"/></radialGradient>
 <linearGradient id="ph-door" x2="0" y2="1"><stop stopColor="#fce0a1"/><stop offset=".4" stopColor={light}/><stop offset="1" stopColor="#463754"/></linearGradient>
 </defs>
 <rect width="1600" height="900" fill="url(#ph-wall)"/>
 <path d="M0 0 L640 235 H1120 L1600 0Z" fill="#161526"/>
 <path d="M0 900 L640 550 H1120 L1600 900Z" fill="url(#ph-floor)"/>
 <path d="M640 235 H1120 V550 H640Z" fill="#332b40" stroke="#987255" strokeWidth="8"/>
 <ellipse cx="900" cy="470" rx="420" ry="340" fill="url(#ph-light)"/>
 <path d="M805 550 V370 Q805 290 880 254 Q955 290 955 370 V550Z" fill="#161426" stroke="#a57a56" strokeWidth="16"/>
 <path d="M824 550 V374 Q824 308 880 280 Q936 308 936 374 V550Z" fill="url(#ph-door)"/>
 <path d="M880 287 V550 M824 390 H936" stroke="#64495b" strokeWidth="5"/>
 {Array.from({length:13},(_,i)=><path key={i} d={`M${i*145-120} 900 L${640+i*40} 550`} stroke="#c39468" opacity=".27" strokeWidth="2"/>)}
 {Array.from({length:6},(_,i)=><path key={i} d={`M${i*65} ${580+i*i*12} H${1600-i*65}`} stroke="#ad8365" opacity=".25"/>)}
 {[0,1,2,3].map(i=>{const x=35+i*145, top=20+i*52, bottom=890-i*76, w=105-i*15;return <g key={i}>
 <path d={`M${x} ${top} h${w} V${bottom} h-${w}Z`} fill="url(#ph-pillar)" stroke="#765c5b" strokeWidth="2"/>
 <path d={`M${x-12} ${top} h${w+24} v18 h-${w+24}Z M${x-10} ${bottom-28} h${w+20} v28 h-${w+20}Z`} fill="#6d5051"/>
 <path d={`M${x+8} ${top+30} V${bottom-40}`} stroke="#c18e66" opacity=".45" strokeWidth="3"/>
 </g>})}
 {[0,1,2].map(i=>{const x=1510-i*120,top=10+i*55,bottom=900-i*80;return <g key={i}><path d={`M${x} ${top} h70 V${bottom} h-70Z`} fill="url(#ph-pillar)"/><path d={`M${x-8} ${bottom-25} h86 v25 h-86Z`} fill="#6d5051"/></g>})}
 {Array.from({length:32},(_,i)=><circle key={i} cx={500+(i*137)%850} cy={80+(i*83)%590} r={i%4===0?2.5:1.3} fill={light} opacity=".65"/>)}
 </svg><div className="realm-mist"/><div className="realm-vignette"/>
 </div>;
}

export function Butterfly(){return <svg viewBox="0 0 240 180" className="gold-wing" aria-hidden="true">
 <defs>
 <linearGradient id="wing-gold" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#743000"/><stop offset=".24" stopColor="#c77508"/><stop offset=".55" stopColor="#ffbc27"/><stop offset=".82" stopColor="#ffe586"/><stop offset="1" stopColor="#fff5c4"/></linearGradient>
 <radialGradient id="wing-light"><stop stopColor="#fff4aa"/><stop offset="1" stopColor="#ed9c13" stopOpacity="0"/></radialGradient>
 </defs>
 <g className="wing-pair" fill="url(#wing-gold)" stroke="#ffd36c" strokeWidth="1.2">
 <path d="M120 100 C103 63 74 20 25 9 Q9 6 15 25 Q9 39 22 50 Q15 65 31 75 Q28 91 48 99 Q71 112 113 115 C87 106 52 111 39 128 Q30 144 50 157 Q69 177 94 163 Q111 151 120 126Z"/>
 <path d="M120 100 C137 63 166 20 215 9 Q231 6 225 25 Q231 39 218 50 Q225 65 209 75 Q212 91 192 99 Q169 112 127 115 C153 106 188 111 201 128 Q210 144 190 157 Q171 177 146 163 Q129 151 120 126Z"/>
 <g fill="none" stroke="#854509" strokeWidth="1.4" opacity=".8">
 {[-1,1].map(d=><g key={d} transform={d===-1?"translate(240 0) scale(-1 1)":""}>
 <path d="M119 110 Q75 42 18 15 M119 112 Q68 60 20 38 M118 115 Q67 80 30 67 M117 117 Q75 99 46 93 M118 122 Q73 124 43 132 M118 125 Q86 145 57 158 M118 128 Q101 150 83 163"/>
 </g>)}
 </g>
 {[-1,1].map(d=><g key={d} transform={d===-1?"translate(240 0) scale(-1 1)":""}>
 {Array.from({length:9},(_,i)=><ellipse key={i} cx={20+i*5} cy={23+i*8.2} rx="2.2" ry="3.2" fill="#fff0a4" stroke="none"/>)}
 </g>)}
 </g>
 <path d="M119 100 Q112 82 104 74 M121 100 Q128 82 136 74" stroke="#ffe6a0" strokeWidth="1.8" fill="none"/>
 <ellipse cx="120" cy="116" rx="4.5" ry="19" fill="#ffdc70"/>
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
 const writing=ink.current;
 if(writing && assemble>.8 && written>0 && written<1){const r=writing.getBoundingClientRect();tx=r.left+r.width*written;}
 let ty=h*(.5+assemble*(-.14+.12*Math.cos(progress*1.4)))+assemble*(18*Math.sin(t*.0024)+5*Math.sin(t*.006));
 if(writing && assemble>.8 && written>0 && written<1){const r=writing.getBoundingClientRect();ty=r.top+r.height*.55+7*Math.sin(t*.004);}
 if(!x){x=tx;y=ty}
 const ox=x,oy=y;x+=(tx-x)*(1-Math.exp(-dt/110));y+=(ty-y)*(1-Math.exp(-dt/110));
 b.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${.04+.96*assemble})`;
 el.style.setProperty("--assembly",String(assemble)); b.style.opacity=String(assemble); el.style.setProperty("--seed",String(Math.max(0,1-assemble))); b.style.rotate=`${Math.sin(t*.0024)*9+Math.cos(t*.0011)*5}deg`;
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
 .cinema-environment{position:absolute;inset:0;z-index:-2;overflow:hidden;background:#080b13}
 .cinema-plate{position:absolute;inset:-5%;background-size:cover;background-position:center 54%;filter:sepia(.65) saturate(.8) brightness(.72);animation:film-reveal 1.5s cubic-bezier(.2,.7,.2,1) both}
 .cinema-atmosphere{position:absolute;inset:0;background:radial-gradient(ellipse at 75% 55%,#ffae3020,transparent 55%),linear-gradient(180deg,#03051055,transparent 50%,#100a0bcc);mix-blend-mode:screen}
 .cinema-vignette{position:absolute;inset:0;background:radial-gradient(ellipse at 65% 45%,transparent 35%,#03040bb0 100%)}
 @keyframes film-reveal{from{opacity:0;transform:scale(1.13)}to{opacity:1;transform:scale(1)}}
 .palace-hall{position:absolute;inset:0;z-index:-2;overflow:hidden;background:#171526;animation:city-in 1.4s ease both}
 .fantasy-realm{position:absolute;inset:0;z-index:-2;overflow:hidden;background:#101329;animation:city-in 1.5s ease both}
 .realm-art{width:100%;height:100%;display:block}
 .realm-mist{position:absolute;inset:-10%;background:radial-gradient(ellipse at 70% 72%,color-mix(in srgb,var(--realm-glow) 20%,transparent),transparent 40%);animation:mist-drift 12s ease-in-out infinite alternate;mix-blend-mode:screen}
 .realm-vignette{position:absolute;inset:0;background:radial-gradient(ellipse at 68% 42%,transparent 25%,#050718a0 100%)}
 @keyframes mist-drift{to{transform:translateX(5%) scale(1.05)}}
 .cinema-track{position:relative}
 .cinema-stage{position:sticky;top:0;height:100vh;overflow:hidden;background:#020308;isolation:isolate}
 .virtual-city{position:absolute;inset:0;width:100%;height:100%;z-index:-2;animation:city-in 1.2s ease both}
 @keyframes city-in{from{opacity:0;transform:scale(1.06)}to{opacity:1;transform:scale(1)}}
 .cinema-shade{position:absolute;inset:0;background:linear-gradient(90deg,#03040be8 0%,#03040b9c 37%,transparent 75%);z-index:-1}
 .cinema-copy{position:absolute;left:7%;top:48%;transform:translateY(-50%);width:min(550px,48%);z-index:3}
 .cinema-copy h1,.cinema-copy h2{font:normal clamp(2.8rem,6vw,6rem)/1.05 Georgia,serif;color:#ffda8a;text-shadow:0 0 25px #e9933a77;margin:16px 0}
 .cinema-copy p{font-size:clamp(1rem,1.5vw,1.25rem);line-height:1.6;max-height:35vh;overflow:auto}
 .cinema-ink p{color:#f5e4ca;text-shadow:0 2px 12px #000}
 .cinema-copy{transition:opacity .5s;filter:drop-shadow(0 3px 18px #0009)}
 .cinema-ink{mask-image:linear-gradient(90deg,#000 0%,#000 calc(var(--ink,1)*100%),transparent calc(var(--ink,1)*100% + 2%));
 .cinema-kicker{font:12px monospace;letter-spacing:.25em;text-transform:uppercase;color:#e7b968}
 .cinema-actions{display:flex;gap:18px;flex-wrap:wrap;margin-top:20px}
 .cinema-actions button,.cinema-actions a{background:none;border:0;border-bottom:1px solid #b98643;color:#ffdc98;padding:8px 0;cursor:pointer;text-decoration:none;font:inherit}
 .cinema-fly{transform-origin:center;position:absolute;left:0;top:0;width:clamp(110px,17vw,245px);z-index:4;pointer-events:none;will-change:transform;filter:drop-shadow(0 0 8px #ffb328) drop-shadow(0 0 20px #e98b0b)}
 .gold-wing{width:100%;overflow:visible;filter:drop-shadow(0 0 5px #ffcf69)}
 .wing-pair{transform-origin:120px 116px;animation:flutter .19s cubic-bezier(.45,0,.55,1) infinite alternate}
 @keyframes flutter{from{transform:scale(1,1) rotate(-2deg)}to{transform:scale(.46,.96) rotate(2deg)}}
 .cinema-dust{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
 .cinema-stage::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:1;opacity:.13;background:repeating-linear-gradient(0deg,transparent 0px,transparent 3px,#000 4px)}
 .cinema-light{position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;background:#ffe6a0;opacity:var(--seed,1);box-shadow:0 0 15px 5px #ffb52a,0 0 45px 12px #e99b2c77;transform:translate(-50%,-50%)}
 .cinema-hint{position:absolute;z-index:5;bottom:24px;left:7%;font:11px monospace;letter-spacing:.2em;color:#e8bb78;text-transform:uppercase}
 @media(max-width:700px){.cinema-copy{width:86%;top:60%}.cinema-copy h1,.cinema-copy h2{font-size:2.7rem}.cinema-shade{background:#03040b99}}
 @media(prefers-reduced-motion:reduce){.gold-wing,.virtual-city{animation:none}.cinema-ink{clip-path:none}}
 `}</style>
 <div className="cinema-track" style={{height:chapters.length*100+"vh"}}>
 {chapters.map((ch,i)=><div key={ch.id} id={"film-"+ch.id} style={{position:"absolute",top:i*100+"vh",width:1}}/>)}
 <div className="cinema-stage">
 {index>0&&(index===1||index===2?<City key={index} district={index}/>:<PalaceHall key={index} district={index}/>)}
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
