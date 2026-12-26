"use client";

import { useEffect, useRef, useState } from "react";

import { MonarchButterfly } from "@/components/cinematic/monarch-butterfly";

/**
 * The flying golden monarch that drifts in front of the whole page.
 *
 * The butterfly itself is the vector `MonarchButterfly`; this component only
 * gives it a flight path and paints the glowing sparkle wake behind it on a
 * 2D canvas. With `prefers-reduced-motion` it rests in one place and the
 * canvas is never started.
 */
export function GoldenButterfly() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    /* Wide, slow figure that keeps the butterfly in the upper two thirds. */
    const flight = (t: number): [number, number] => {
      const narrow = width < 768;
      const ax = narrow ? 0.3 : 0.36;
      const ay = narrow ? 0.13 : 0.2;
      const x =
        width * (0.5 + ax * Math.sin(t * 0.42)) +
        width * 0.05 * Math.sin(t * 1.31 + 0.7);
      const y =
        height * (narrow ? 0.26 : 0.32) +
        height * ay * Math.sin(t * 0.74 + 0.8) +
        height * 0.04 * Math.sin(t * 1.7);
      return [x, y];
    };

    const started = performance.now();
    let raf = 0;

    const draw = (now: number) => {
      const t = (now - started) / 1000;
      const [x, y] = flight(t);

      /* Heading from the velocity of the path. */
      const [nx, ny] = flight(t + 0.06);
      const angle = Math.max(-32, Math.min(32, Math.atan2(ny - y, nx - x) * 0.55 * (180 / Math.PI)));

      wrap.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`;

      /* Sparkle wake: dense along the path, thinning into loose glitter */
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      const steps = 130;
      for (let i = steps; i >= 0; i--) {
        const life = 1 - i / steps;
        const [px, py] = flight(t - i * 0.019);
        const jitter = Math.sin(t * 7 + i * 1.7) * (2 + i * 0.12);
        const radius = 0.5 + life * life * 2.6;
        const twinkle = 0.7 + 0.3 * Math.sin(t * 9 + i * 0.9);
        ctx.globalAlpha = life * life * 0.5 * twinkle;
        ctx.fillStyle = i % 4 === 0 ? "#ffe9a8" : "#ffb428";
        ctx.beginPath();
        ctx.arc(px, py + jitter * 0.4, radius, 0, Math.PI * 2);
        ctx.fill();
        if (i % 5 === 0) {
          ctx.globalAlpha = life * 0.35;
          ctx.beginPath();
          ctx.arc(px + jitter * 2.2, py - jitter * 1.6, radius * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      /* Warm bloom at the body */
      const bloom = ctx.createRadialGradient(x, y, 0, x, y, 90);
      bloom.addColorStop(0, "rgba(255, 196, 80, 0.34)");
      bloom.addColorStop(1, "rgba(255, 160, 30, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = bloom;
      ctx.beginPath();
      ctx.arc(x, y, 90, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-[16%] top-[20%] z-[5] w-24 sm:w-32"
      >
        <MonarchButterfly animated={false} className="h-auto w-full" />
      </div>
    );
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[4]"
      />
      <div
        ref={wrapRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[5] w-20 will-change-transform sm:w-24 md:w-36"
        style={{ transform: "translate3d(-9999px, 0, 0)" }}
      >
        <MonarchButterfly className="h-auto w-full" />
      </div>
    </>
  );
}
