"use client";

import { useEffect, useRef } from "react";

/** Must match the body's dot grid in globals.css. */
const GAP = 28;
const DOT = "rgb(255 255 255 / 0.06)";
/** How far the cursor reaches, and how far it pushes a dot at most (px). */
const REACH = 110;
const PUSH = 9;
/** Spring that pulls dots back home. */
const STIFFNESS = 0.06;
const DAMPING = 0.82;

type Dot = { x: number; y: number; vx: number; vy: number };

/**
 * Redraws the page's dot grid on a canvas so the cursor can nudge the dots aside as it
 * passes; they spring back after. Only on mouse screens without reduced motion: elsewhere
 * the plain CSS grid stays.
 */
export function DotGrid() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    const live = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!el || !ctx || !live.matches) return;

    const root = document.documentElement;
    root.dataset.liveGrid = "";

    // Only dots that have moved are stored, keyed by grid cell.
    const moved = new Map<string, Dot>();
    const mouse = { x: -1e4, y: -1e4 };
    // 0–1, how fast the mouse moved since the last frame. Only movement pushes dots.
    let stir = 0;
    let frame = 0;

    function resize() {
      const ratio = devicePixelRatio || 1;
      el!.width = innerWidth * ratio;
      el!.height = innerHeight * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      schedule();
    }

    function draw() {
      frame = 0;
      const top = scrollY;
      const firstRow = Math.floor(top / GAP);
      const rows = Math.ceil(innerHeight / GAP) + 1;
      const cols = Math.ceil(innerWidth / GAP) + 1;

      // Push dots near a moving cursor. A still cursor lets them settle back.
      const mx = Math.floor(mouse.x / GAP);
      const my = Math.floor((mouse.y + top) / GAP);
      const span = Math.ceil(REACH / GAP);
      for (let j = my - span; stir && j <= my + span; j++) {
        for (let i = mx - span; i <= mx + span; i++) {
          const dx = i * GAP + GAP / 2 - mouse.x;
          const dy = j * GAP + GAP / 2 - top - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist >= REACH || dist === 0) continue;
          const key = `${i},${j}`;
          const dot = moved.get(key) ?? { x: 0, y: 0, vx: 0, vy: 0 };
          const force = (1 - dist / REACH) ** 2 * PUSH * 0.25 * stir;
          dot.vx += (dx / dist) * force;
          dot.vy += (dy / dist) * force;
          moved.set(key, dot);
        }
      }

      stir = 0;

      // Spring every moved dot back, clamp how far it can go.
      for (const [key, dot] of moved) {
        dot.vx = (dot.vx - dot.x * STIFFNESS) * DAMPING;
        dot.vy = (dot.vy - dot.y * STIFFNESS) * DAMPING;
        dot.x += dot.vx;
        dot.y += dot.vy;
        const far = Math.hypot(dot.x, dot.y);
        if (far > PUSH) {
          dot.x *= PUSH / far;
          dot.y *= PUSH / far;
        }
        if (far < 0.05 && Math.abs(dot.vx) + Math.abs(dot.vy) < 0.05) moved.delete(key);
      }

      ctx!.clearRect(0, 0, innerWidth, innerHeight);
      ctx!.fillStyle = DOT;
      for (let j = firstRow; j < firstRow + rows; j++) {
        for (let i = 0; i < cols; i++) {
          const dot = moved.get(`${i},${j}`);
          const x = i * GAP + GAP / 2 + (dot?.x ?? 0);
          const y = j * GAP + GAP / 2 - top + (dot?.y ?? 0);
          // A 2px square matches the CSS dot; a 1px arc renders much fainter.
          ctx!.fillRect(x - 1, y - 1, 2, 2);
        }
      }

      if (moved.size) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const speed = Math.hypot(event.clientX - mouse.x, event.clientY - mouse.y);
      stir = Math.max(stir, Math.min(speed / 24, 1));
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      schedule();
    }

    function onLeave() {
      mouse.x = mouse.y = -1e4;
    }

    resize();
    addEventListener("resize", resize);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      delete root.dataset.liveGrid;
      removeEventListener("resize", resize);
      removeEventListener("scroll", schedule);
      removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 hidden size-full [[data-live-grid]_&]:block"
    />
  );
}
