"use client";

import { useEffect, useRef } from "react";

const FARBEN = ["#006B2D", "#FFD835", "#1E88E5", "#E8503E", "#FF6B9D"];

/** Lässt beim Laden der Seite und bei jedem Klick Konfetti regnen. */
export default function Konfetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    // Wer Animationen im System abgeschaltet hat, sieht kein Konfetti.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    type Teil = { x: number; y: number; vx: number; vy: number; dreh: number; farbe: string };
    let teile: Teil[] = [];
    let frame = 0;

    const groesse = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const zeichnen = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      teile = teile.filter((t) => t.y < canvas.height + 20);
      for (const t of teile) {
        t.x += t.vx;
        t.y += t.vy;
        t.dreh += 0.1;
        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.rotate(t.dreh);
        ctx.fillStyle = t.farbe;
        ctx.fillRect(-5, -3, 10, 6);
        ctx.restore();
      }
      frame = teile.length > 0 ? requestAnimationFrame(zeichnen) : 0;
    };

    const start = () => {
      for (let i = 0; i < 120; i++) {
        teile.push({
          x: Math.random() * canvas.width,
          y: -Math.random() * canvas.height * 0.6,
          vx: Math.random() * 2 - 1,
          vy: 2 + Math.random() * 3,
          dreh: Math.random() * Math.PI,
          farbe: FARBEN[Math.floor(Math.random() * FARBEN.length)],
        });
      }
      if (!frame) frame = requestAnimationFrame(zeichnen);
    };

    groesse();
    start();
    window.addEventListener("resize", groesse);
    window.addEventListener("click", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", groesse);
      window.removeEventListener("click", start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
    />
  );
}
