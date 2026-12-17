"use client";

import React, { useEffect, useRef, useState } from "react";

export function AmbientGlow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = Math.max(window.innerHeight * 0.9, 600));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = Math.max(window.innerHeight * 0.9, 600);
    };
    window.addEventListener("resize", handleResize);

    // Academic Light-Theme Optical Dispersion: Oxford Navy, Antique Gold, Harvard Crimson
    const orbs = [
      { x: width * 0.25, y: height * 0.35, vx: 0.08, vy: 0.05, r: 320, color: "rgba(0, 33, 71, 0.04)" },
      { x: width * 0.72, y: height * 0.42, vx: -0.06, vy: 0.07, r: 360, color: "rgba(197, 168, 128, 0.09)" },
      { x: width * 0.5, y: height * 0.28, vx: 0.04, vy: -0.06, r: 280, color: "rgba(165, 28, 48, 0.03)" },
    ];

    let t = 0;
    const render = () => {
      t += 0.003;
      ctx.clearRect(0, 0, width, height);

      // Subtle volumetric caustic light dispersion
      orbs.forEach((orb, i) => {
        orb.x += Math.sin(t + i) * 0.4 + orb.vx;
        orb.y += Math.cos(t + i * 1.3) * 0.35 + orb.vy;

        if (orb.x < -100 || orb.x > width + 100) orb.vx *= -1;
        if (orb.y < -100 || orb.y > height + 100) orb.vy *= -1;

        const grad = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.r + Math.sin(t * 1.5 + i) * 20
        );
        grad.addColorStop(0, orb.color);
        grad.addColorStop(0.5, orb.color.replace(/[\d\.]+\)$/, "0.015)"));
        grad.addColorStop(1, "rgba(250, 249, 246, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r + 60, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-40 select-none -z-10"
        aria-hidden="true"
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] rounded-full bg-gradient-to-r from-academic-gold/10 via-oxford-100/30 to-harvard-50/20 blur-[120px]" />
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none -z-10"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
