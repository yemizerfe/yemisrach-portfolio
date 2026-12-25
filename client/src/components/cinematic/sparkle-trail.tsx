"use client";

import { useId, useMemo } from "react";

import { cn } from "@/lib/utils";

type Seg = [c1x: number, c1y: number, c2x: number, c2y: number, ex: number, ey: number];

type TrailSpec = {
  start: [number, number];
  viewBox: string;
  segments: Seg[];
  /** Butterfly anchor in the same viewBox, if the scene shows one on the trail. */
  head: [number, number];
};

const TRAILS: Record<"loop" | "sweep" | "spiral", TrailSpec> = {
  /* Big loose loop around the butterfly, as on the home scene. */
  loop: {
    viewBox: "0 0 1000 560",
    start: [640, 190],
    head: [640, 190],
    segments: [
      [540, 128, 420, 132, 318, 196],
      [176, 286, 52, 392, 82, 474],
      [112, 548, 316, 542, 486, 452],
      [652, 364, 780, 258, 640, 190],
      [560, 160, 500, 210, 430, 280],
    ],
  },
  /* Long streak that crosses the skyline and fades off to the lower left. */
  sweep: {
    viewBox: "0 0 1000 560",
    start: [660, 120],
    head: [660, 120],
    segments: [
      [540, 138, 450, 182, 372, 238],
      [262, 316, 150, 392, 78, 470],
      [46, 506, 30, 530, 8, 552],
    ],
  },
  /* Trail that curls into the portal ring. */
  spiral: {
    viewBox: "0 0 1000 560",
    start: [500, 280],
    head: [560, 290],
    segments: [
      [420, 340, 300, 330, 236, 262],
      [176, 198, 232, 112, 340, 122],
      [470, 134, 548, 210, 520, 290],
      [504, 334, 458, 354, 414, 340],
    ],
  },
};

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function bezier(s: Seg, p0: [number, number], t: number): [number, number] {
  const u = 1 - t;
  const x =
    u * u * u * p0[0] +
    3 * u * u * t * s[0] +
    3 * u * t * t * s[2] +
    t * t * t * s[4];
  const y =
    u * u * u * p0[1] +
    3 * u * u * t * s[1] +
    3 * u * t * t * s[3] +
    t * t * t * s[5];
  return [x, y];
}

/**
 * The golden sparkle trail that follows the butterfly through a scene.
 *
 * The streak, its glow and every sparkle are generated from the same cubic
 * segments, so the glitter sits on the light instead of being sprinkled at
 * random over the scene.
 */
export function SparkleTrail({
  variant = "loop",
  className,
  sparkles = 70,
}: {
  variant?: keyof typeof TRAILS;
  className?: string;
  sparkles?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `trail-grad-${uid}`;
  const blurId = `trail-blur-${uid}`;

  const trail = TRAILS[variant];

  const { d, dots } = useMemo(() => {
    let path = `M ${trail.start[0]} ${trail.start[1]}`;
    let prev = trail.start;
    const all: { x: number; y: number; r: number; o: number; delay: number; dur: number }[] = [];
    const random = rng(variant.length * 7919 + 13);
    let acc = 0;
    for (const seg of trail.segments) {
      path += ` C ${seg[0]} ${seg[1]}, ${seg[2]} ${seg[3]}, ${seg[4]} ${seg[5]}`;
      const share = Math.max(5, Math.round((sparkles * 4) / trail.segments.length));
      for (let i = 0; i < share; i++) {
        const t = random();
        const [x, y] = bezier(seg, prev, t);
        const spread = 2 + random() * 13;
        const a = random() * Math.PI * 2;
        all.push({
          x: x + Math.cos(a) * spread,
          y: y + Math.sin(a) * spread,
          r: 0.7 + random() * random() * 3.4,
          o: 0.3 + random() * 0.7,
          delay: -random() * 4,
          dur: 1.8 + random() * 2.6,
        });
        acc++;
      }
      prev = [seg[4], seg[5]];
    }
    return { d: path, dots: all.slice(0, acc) };
  }, [trail, sparkles, variant.length]);

  return (
    <svg
      viewBox={trail.viewBox}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
      className={cn("pointer-events-none overflow-visible", className)}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.4" stopColor="#ffc84a" />
          <stop offset="0.8" stopColor="#f08c10" />
          <stop offset="1" stopColor="#f08c10" stopOpacity="0" />
        </linearGradient>
        <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Wide glow under the thread */}
      <path
        d={d}
        fill="none"
        stroke="#ff9f1c"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.42"
        filter={`url(#${blurId})`}
      />
      {/* Solid golden core */}
      <path
        d={d}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Light packets that run along the trail */}
      <path
        d={d}
        fill="none"
        stroke="#fff0b8"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="46 190"
        className="trail-dash"
      />

      {/* Glitter resting on the light */}
      <g>
        {dots.map((dot, i) => (
          <circle
            key={i}
            cx={dot.x}
            cy={dot.y}
            r={dot.r}
            fill={dot.r > 2.4 ? "#ffe9a8" : "#ffbf40"}
            opacity={dot.o}
            className="trail-spark"
            style={{ animationDelay: `${dot.delay}s`, animationDuration: `${dot.dur}s` }}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * The head of a trail: a small burst of sparks placed where the butterfly sits.
 */
export function SparkleBurst({ className }: { className?: string }) {
  const dots = useMemo(() => {
    const random = rng(4242);
    return Array.from({ length: 16 }, () => ({
      x: 50 + (random() - 0.5) * 92,
      y: 50 + (random() - 0.5) * 92,
      r: 0.6 + random() * 2.2,
      o: 0.4 + random() * 0.6,
      delay: -random() * 3,
      dur: 1.6 + random() * 2.2,
    }));
  }, []);

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={cn("pointer-events-none", className)}>
      <circle cx="50" cy="50" r="34" fill="#ffb020" opacity="0.22" filter="blur(8px)" />
      {dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.x}
          cy={dot.y}
          r={dot.r}
          fill="#ffe6a0"
          opacity={dot.o}
          className="trail-spark"
          style={{ animationDelay: `${dot.delay}s`, animationDuration: `${dot.dur}s` }}
        />
      ))}
    </svg>
  );
}
