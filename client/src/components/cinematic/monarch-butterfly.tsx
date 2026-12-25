"use client";

import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * The golden monarch butterfly, drawn entirely in vector code.
 *
 * No bitmap is used anywhere: every wing, vein, white wing-tip dot, body
 * segment and antenna is a path in this file. The wing groups fold around the
 * body axis through the `.monarch--flap` rules in golden-world.css, so the
 * insect beats its wings in place; `GoldenButterfly` moves it across the page.
 */
export function MonarchButterfly({
  className,
  animated = true,
}: {
  className?: string;
  /** Set false for a still butterfly (used by reduced-motion visitors). */
  animated?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const goldId = `bf-gold-${uid}`;
  const glowId = `bf-glow-${uid}`;
  const bodyId = `bf-body-${uid}`;
  const arenaId = `bf-arena-${uid}`;

  /* One wing (left side). The right side is the same group mirrored. */
  const wing = (
    <>
      {/* Hindwing */}
      <path
        d="M 202 188 C 178 202 150 216 124 236 C 102 254 86 282 92 306 C 98 326 128 330 156 316 C 180 304 196 276 204 244 Z"
        fill={`url(#${goldId})`}
        stroke="#2b1503"
        strokeWidth="5"
        strokeLinejoin="round"
        opacity="0.97"
      />
      <g fill="none" stroke="#3a1d05" strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <path d="M 200 197 C 178 222 150 246 122 286" />
        <path d="M 202 205 C 184 232 160 262 112 280" />
        <path d="M 204 214 C 190 244 172 272 148 300" />
        <path d="M 203 222 C 192 252 184 280 178 302" />
      </g>
      <g fill="#fff1bd">
        <circle cx="103" cy="270" r="2.4" />
        <circle cx="98" cy="287" r="2.4" />
        <circle cx="100" cy="302" r="2.4" />
        <circle cx="111" cy="314" r="2.2" />
        <circle cx="128" cy="320" r="2.2" />
        <circle cx="148" cy="318" r="2.2" />
        <circle cx="166" cy="309" r="2.2" />
        <circle cx="180" cy="294" r="2.2" />
        <circle cx="190" cy="276" r="2.2" />
      </g>

      {/* Forewing */}
      <path
        d="M 202 166 C 176 136 132 96 92 62 C 72 44 48 30 32 40 C 18 50 24 78 38 104 C 60 146 96 178 140 198 C 160 208 184 208 202 194 Z"
        fill={`url(#${goldId})`}
        stroke="#2b1503"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Dark outer band */}
      <path
        d="M 36 48 C 25 66 33 92 48 116 C 70 152 104 178 142 194"
        fill="none"
        stroke="#2b1503"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.82"
      />
      <g fill="none" stroke="#3a1d05" strokeWidth="2.4" strokeLinecap="round">
        <path d="M 198 168 C 160 128 110 82 48 50" />
        <path d="M 200 172 C 160 140 104 102 42 92" />
        <path d="M 200 176 C 166 152 112 128 56 122" />
        <path d="M 200 180 C 170 166 126 152 84 156" />
        <path d="M 200 186 C 176 180 146 176 118 182" />
        <path d="M 200 190 C 180 190 162 192 144 194" />
      </g>
      <g fill="#fff3c4">
        <circle cx="46" cy="58" r="2.2" />
        <circle cx="40" cy="74" r="2.4" />
        <circle cx="45" cy="92" r="2.2" />
        <circle cx="57" cy="108" r="2.4" />
        <circle cx="71" cy="124" r="2.2" />
        <circle cx="87" cy="140" r="2.4" />
        <circle cx="105" cy="154" r="2.2" />
        <circle cx="125" cy="166" r="2.4" />
        <circle cx="147" cy="178" r="2.2" />
      </g>
    </>
  );

  return (
    <svg
      viewBox="0 0 420 360"
      role="presentation"
      aria-hidden="true"
      className={cn("monarch overflow-visible", animated && "monarch--flap", className)}
    >
      <defs>
        <linearGradient id={goldId} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#fff2bd" />
          <stop offset="0.32" stopColor="#ffc63a" />
          <stop offset="0.66" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#a85508" />
        </linearGradient>
        <radialGradient id={glowId} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffcf5c" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#ff9d1c" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ff9d1c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={bodyId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6b4413" />
          <stop offset="0.55" stopColor="#2e1806" />
          <stop offset="1" stopColor="#120802" />
        </linearGradient>
        <radialGradient id={arenaId} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6d8" />
          <stop offset="0.6" stopColor="#ffd166" />
          <stop offset="1" stopColor="#e08a12" />
        </radialGradient>
      </defs>

      {/* Soft halo behind the insect */}
      <circle cx="210" cy="190" r="190" fill={`url(#${glowId})`} />

      {/* Left wings */}
      <g
        className="monarch-wing"
        style={{ transformBox: "view-box", transformOrigin: "210px 178px" }}
      >
        {wing}
      </g>
      {/* Right wings: mirror of the left */}
      <g transform="translate(420 0) scale(-1 1)">
        <g
          className="monarch-wing"
          style={{ transformBox: "view-box", transformOrigin: "210px 178px" }}
        >
          {wing}
        </g>
      </g>

      {/* Antennae */}
      <g fill="none" strokeLinecap="round">
        <path d="M 205 140 C 196 116 182 98 160 84" stroke="#2e1806" strokeWidth="2.6" />
        <path d="M 215 140 C 224 116 238 98 260 84" stroke="#2e1806" strokeWidth="2.6" />
      </g>
      <g fill="#2e1806">
        <circle cx="160" cy="84" r="4.2" />
        <circle cx="260" cy="84" r="4.2" />
      </g>
      <g fill="#ffd36b">
        <circle cx="160" cy="84" r="1.6" />
        <circle cx="260" cy="84" r="1.6" />
      </g>

      {/* Body: abdomen, thorax, head */}
      <path
        d="M 204 190 C 200 212 202 240 210 266 C 218 240 220 212 216 190 Z"
        fill={`url(#${bodyId})`}
        stroke="#160a02"
        strokeWidth="1.4"
      />
      <g stroke="#e2a534" strokeWidth="1.1" opacity="0.65">
        <path d="M 204.5 204 H 215.5" />
        <path d="M 204 216 H 216" />
        <path d="M 204.5 228 H 215.5" />
        <path d="M 205.5 240 H 214.5" />
        <path d="M 207 252 H 213" />
      </g>
      <ellipse cx="210" cy="176" rx="11" ry="23" fill={`url(#${bodyId})`} stroke="#160a02" strokeWidth="1.4" />
      <ellipse cx="206" cy="168" rx="3.2" ry="10" fill="#a06a1e" opacity="0.55" />
      <circle cx="210" cy="146" r="9" fill="#2e1806" />
      <circle cx="205.5" cy="144" r="2.2" fill={`url(#${arenaId})`} />
      <circle cx="214.5" cy="144" r="2.2" fill={`url(#${arenaId})`} />

      {/* A few loose scales near the body */}
      <g fill="#ffe08a" opacity="0.9">
        <circle cx="198" cy="214" r="1.6" />
        <circle cx="222" cy="208" r="1.4" />
        <circle cx="197" cy="232" r="1.3" />
        <circle cx="223" cy="228" r="1.5" />
      </g>
    </svg>
  );
}
