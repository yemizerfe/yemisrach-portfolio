"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function GoldenButterfly() {
  const butterflyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = butterflyRef.current;
    if (!el) return;

    const tl = gsap.timeline({ repeat: -1 });
    tl.to(el, { x: window.innerWidth * 0.3, y: -80, rotation: 15, duration: 4, ease: "sine.inOut" })
      .to(el, { x: window.innerWidth * 0.7, y: 40, rotation: -10, duration: 5, ease: "sine.inOut" })
      .to(el, { x: window.innerWidth * 0.5, y: -60, rotation: 20, duration: 4, ease: "sine.inOut" })
      .to(el, { x: window.innerWidth * 0.2, y: 20, rotation: -15, duration: 5, ease: "sine.inOut" })
      .to(el, { x: window.innerWidth * 0.5, y: 0, rotation: 0, duration: 4, ease: "sine.inOut" });

    const wings = el.querySelectorAll(".wing");
    wings.forEach((w) => {
      gsap.to(w, {
        scaleX: 0.3,
        duration: 0.15,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={butterflyRef}
      className="pointer-events-none fixed left-[10%] top-[20%] z-50"
      style={{ transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      <svg
        width="120"
        height="100"
        viewBox="0 0 120 100"
        className="drop-shadow-[0_0_20px_rgba(240,180,41,0.8)]"
      >
        <g className="wing" style={{ transformOrigin: "60px 50px" }}>
          <path
            d="M60 50 C30 20, 10 10, 5 30 C0 50, 15 70, 60 50Z"
            fill="url(#wingGrad)"
            stroke="#f0b429"
            strokeWidth="1"
          />
          <path
            d="M60 50 C40 35, 25 30, 20 45"
            fill="none"
            stroke="#f5c542"
            strokeWidth="0.5"
            opacity="0.7"
          />
        </g>
        <g className="wing" style={{ transformOrigin: "60px 50px" }}>
          <path
            d="M60 50 C90 20, 110 10, 115 30 C120 50, 105 70, 60 50Z"
            fill="url(#wingGrad)"
            stroke="#f0b429"
            strokeWidth="1"
          />
          <path
            d="M60 50 C80 35, 95 30, 100 45"
            fill="none"
            stroke="#f5c542"
            strokeWidth="0.5"
            opacity="0.7"
          />
        </g>
        <ellipse cx="60" cy="50" rx="3" ry="12" fill="#f5f0e6" />
        <circle cx="60" cy="38" r="4" fill="#f5f0e6" />
        <path d="M58 35 Q50 25, 48 20" fill="none" stroke="#f0b429" strokeWidth="1" />
        <path d="M62 35 Q70 25, 72 20" fill="none" stroke="#f0b429" strokeWidth="1" />
        <defs>
          <linearGradient id="wingGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0b429" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#f5c542" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#c9922a" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}