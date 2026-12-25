"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

const buildings = [
  { slug: "estateplus", label: "EstatePlus", x: 8, height: 48, color: "#4adbd0", detail: "Real estate intelligence" },
  { slug: "ceooo", label: "CEOOO", x: 30, height: 66, color: "#c6a0ff", detail: "Business integrations" },
  { slug: "nexusguard", label: "NexusGuard", x: 53, height: 57, color: "#7dafff", detail: "Security testing & analysis" },
  { slug: "wetalk", label: "weTalk", x: 76, height: 42, color: "#ffc887", detail: "Real-time communication" },
];

export function ButterflyCity() {
  const [active, setActive] = useState<string | null>(null);
  const [motion, setMotion] = useState(true);
  const selected = buildings.find((b) => b.slug === active);
  const project = projects.find((p) => p.slug === active);

  return (
    <section id="top" className="bf-hero" aria-labelledby="bf-title" data-motion={motion ? "on" : "off"}>
      <div className="bf-intro">
        <p className="bf-eyebrow">THE INVISIBLE BUTTERFLY · PORTFOLIO</p>
        <h1 id="bf-title">Software changes<br /><span>the world behind it.</span></h1>
        <p className="bf-description">I’m {siteConfig.name}, a backend software engineer. Explore the invisible systems behind each project.</p>
        <div className="bf-controls">
          <a href="#city" className="bf-primary">Explore the city ↓</a>
          <a href="#projects" className="bf-secondary">View projects</a>
          <button type="button" className="bf-motion" onClick={() => setMotion(!motion)} aria-pressed={!motion}>{motion ? "Pause motion" : "Enable motion"}</button>
        </div>
      </div>
      <div id="city" className="bf-city" aria-label="Interactive project city">
        <div className="bf-stars" aria-hidden="true" />
        <div className="bf-horizon" aria-hidden="true" />
        <div className="bf-ground" aria-hidden="true" />
        <div className="bf-butterfly" aria-hidden="true">
          <svg viewBox="0 0 100 80" fill="none"><defs><linearGradient id="wing" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f5d8ff"/><stop offset=".5" stopColor="#a97aff"/><stop offset="1" stopColor="#49e6ff"/></linearGradient></defs><g fill="url(#wing)" stroke="#e6d7ff" strokeWidth="1.3"><path d="M49 39C29 4 4 1 5 18C6 34 20 43 39 45C12 42 13 67 29 68C39 68 46 54 49 43Z"/><path d="M51 39C71 4 96 1 95 18C94 34 80 43 61 45C88 42 87 67 71 68C61 68 54 54 51 43Z"/></g><path d="M50 29L50 56M50 30L43 20M50 30L57 20" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
        </div>
        {buildings.map((b, i) => (
          <button key={b.slug} type="button" className={"bf-building" + (active === b.slug ? " bf-active" : "")} style={{ left: b.x + "%", height: b.height + "%", "--bf-color": b.color, "--bf-index": i } as React.CSSProperties} onClick={() => setActive(active === b.slug ? null : b.slug)} aria-pressed={active === b.slug} aria-label={"Reveal architecture of " + b.label}>
            <span className="bf-building-top" />
            <span className="bf-windows" aria-hidden="true" />
            <span className="bf-circuit" aria-hidden="true"><i/><i/><i/></span>
            <span className="bf-building-label">{b.label}</span>
          </button>
        ))}
      </div>
      <div className="bf-reveal" aria-live="polite">
        {selected && project ? <><div><p className="bf-eyebrow">ARCHITECTURE REVEALED</p><h2>{selected.label}</h2><p>{selected.detail}</p><div className="bf-architecture" aria-label="Conceptual architecture"><span>Client</span><b>→</b><span>API</span><b>→</b><span>Data & services</span></div></div><Link className="bf-primary" href={"/projects/" + project.slug}>Explore case study ↗</Link><button type="button" className="bf-motion" onClick={() => setActive(null)}>Close</button></> : <p>✧ Select a building to reveal the software inside.</p>}
      </div>
    </section>
  );
}
