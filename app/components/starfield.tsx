"use client";

import { useEffect, useRef } from "react";

const STAR_COUNT = 70;
const DEPTH = 1000;
const SPEED = 40; // depth units per second

type Star = { x: number; y: number; z: number; phase: number };

function spawn(z: number): Star {
  return {
    x: Math.random() - 0.5,
    y: Math.random() - 0.5,
    z,
    phase: Math.random() * Math.PI * 2,
  };
}

/** Yellow stars drifting towards the viewer, behind all content. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stars = Array.from({ length: STAR_COUNT }, () =>
      spawn(Math.random() * DEPTH),
    );
    let frame = 0;
    let last = 0;

    const draw = (now: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const spread = Math.max(width, height);
      context.clearRect(0, 0, width, height);
      context.fillStyle = "hsl(50 100% 60%)";

      for (const star of stars) {
        // Perspective: near stars (small z) sit further out and look larger.
        const scale = 300 / (star.z + 100);
        const fadeIn = Math.min(1, (DEPTH - star.z) / 200);
        const twinkle = 0.65 + 0.35 * Math.sin(now / 500 + star.phase);
        context.globalAlpha = fadeIn * twinkle * 0.9;
        context.beginPath();
        context.arc(
          width / 2 + star.x * spread * scale,
          height / 2 + star.y * spread * scale,
          Math.min(1.6, 0.5 + scale * 0.35),
          0,
          Math.PI * 2,
        );
        context.fill();
      }
    };

    const tick = (now: number) => {
      // Cap the step so stars do not jump after the tab was in the background.
      const seconds = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      stars.forEach((star, index) => {
        star.z -= SPEED * seconds;
        if (star.z <= 0) stars[index] = spawn(DEPTH);
      });
      draw(now);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (motion.matches) {
        draw(0);
      } else {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(motion.matches ? 0 : performance.now());
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    motion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", start);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}
