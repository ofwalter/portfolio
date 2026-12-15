"use client";

import { useEffect, useRef } from "react";

/** Must match the body's dot grid in globals.css. */
const GAP = 28;
const ALPHA = 0.13;

/** Cursor: how far it reaches, and how far it pushes a dot at most (px). */
const REACH = 110;
const PUSH = 9;
/** Spring that pulls pushed dots back home. */
const STIFFNESS = 0.06;
const DAMPING = 0.82;

/** Droplets: a ring that spreads out like a drop landing in still water. */
const DROP_EVERY = [1, 2]; // seconds between drops, random in this range
const DROP_SPEED = 70; // px per second
const DROP_LIFE = 7; // seconds
const DROP_WIDTH = 46; // px, thickness of the ring
const DROP_LIFT = 5; // px a dot moves as the ring passes
const DROP_GLOW = 0.28; // extra opacity at the crest
const DROP_GROW = 1.2; // extra px of dot size at the crest
const CLICK_STRENGTH = 1.6; // a click lands a bigger drop

/** A slow swell over the whole grid, so it is never fully still. */
const SWELL = 0.9; // px

type Dot = { x: number; y: number; vx: number; vy: number };
/** x, y in page coordinates so drops scroll with the page. */
type Drop = { x: number; y: number; born: number; strength: number };

/**
 * Redraws the page's dot grid on a canvas so it can move: a slow swell, droplet ripples
 * that land now and then (and on click), and dots the cursor nudges aside. Off when reduced
 * motion is set: the plain CSS grid stays.
 */
export function DotGrid() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    root.dataset.liveGrid = "";

    // Only dots the cursor has pushed are stored, keyed by grid cell.
    const pushed = new Map<string, Dot>();
    const drops: Drop[] = [];
    const mouse = { x: -1e4, y: -1e4 };
    // 0–1, how fast the mouse moved since the last frame. Only movement pushes dots.
    let stir = 0;
    let frame = 0;
    let nextDrop = 1.2;

    function resize() {
      const ratio = devicePixelRatio || 1;
      el!.width = innerWidth * ratio;
      el!.height = innerHeight * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function addDrop(x: number, y: number, now: number, strength = 1) {
      drops.push({ x, y: y + scrollY, born: now, strength });
    }

    function pushDots() {
      const top = scrollY;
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
          const dot = pushed.get(key) ?? { x: 0, y: 0, vx: 0, vy: 0 };
          const force = (1 - dist / REACH) ** 2 * PUSH * 0.25 * stir;
          dot.vx += (dx / dist) * force;
          dot.vy += (dy / dist) * force;
          pushed.set(key, dot);
        }
      }
      stir = 0;

      for (const [key, dot] of pushed) {
        dot.vx = (dot.vx - dot.x * STIFFNESS) * DAMPING;
        dot.vy = (dot.vy - dot.y * STIFFNESS) * DAMPING;
        dot.x += dot.vx;
        dot.y += dot.vy;
        const far = Math.hypot(dot.x, dot.y);
        if (far > PUSH) {
          dot.x *= PUSH / far;
          dot.y *= PUSH / far;
        }
        if (far < 0.05 && Math.abs(dot.vx) + Math.abs(dot.vy) < 0.05) pushed.delete(key);
      }
    }

    function draw(ms: number) {
      frame = requestAnimationFrame(draw);
      const now = ms / 1000;

      if (now > nextDrop) {
        addDrop(Math.random() * innerWidth, Math.random() * innerHeight, now);
        nextDrop = now + DROP_EVERY[0] + Math.random() * (DROP_EVERY[1] - DROP_EVERY[0]);
      }
      while (drops.length && now - drops[0].born > DROP_LIFE) drops.shift();

      pushDots();

      const top = scrollY;
      const firstRow = Math.floor(top / GAP);
      const rows = Math.ceil(innerHeight / GAP) + 1;
      const cols = Math.ceil(innerWidth / GAP) + 1;

      ctx!.clearRect(0, 0, innerWidth, innerHeight);
      ctx!.fillStyle = "#fff";

      for (let j = firstRow; j < firstRow + rows; j++) {
        for (let i = 0; i < cols; i++) {
          const homeX = i * GAP + GAP / 2;
          const homeY = j * GAP + GAP / 2;
          let x = homeX;
          let y = homeY - top;
          let alpha = ALPHA;
          let crest = 0;

          // Swell: two slow waves crossing, a fraction of a pixel to a pixel.
          x += Math.sin(homeY * 0.012 + now * 0.5) * SWELL;
          y += Math.cos(homeX * 0.01 + now * 0.4) * SWELL;

          for (const drop of drops) {
            const dx = homeX - drop.x;
            const dy = homeY - drop.y;
            const dist = Math.hypot(dx, dy) || 1;
            const age = now - drop.born;
            const off = dist - age * DROP_SPEED;
            if (Math.abs(off) > DROP_WIDTH * 1.5) continue;
            // A wave packet: a couple of crests inside a soft envelope, fading with age.
            const fade = (1 - age / DROP_LIFE) ** 2 * Math.min(age * 2, 1) * drop.strength;
            const envelope = Math.exp(-((off / DROP_WIDTH) ** 2) * 2);
            const wave = Math.sin((off / DROP_WIDTH) * Math.PI * 2) * envelope * fade;
            x += (dx / dist) * wave * DROP_LIFT;
            y += (dy / dist) * wave * DROP_LIFT;
            crest += Math.max(wave, 0);
          }

          const dot = pushed.get(`${i},${j}`);
          if (dot) {
            x += dot.x;
            y += dot.y;
          }

          alpha += crest * DROP_GLOW;
          ctx!.globalAlpha = Math.min(alpha, 0.45);
          // A 2px square matches the CSS dot; a 1px arc renders much fainter.
          const size = 2 + Math.min(crest, 2) * DROP_GROW;
          ctx!.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const speed = Math.hypot(event.clientX - mouse.x, event.clientY - mouse.y);
      stir = Math.max(stir, Math.min(speed / 24, 1));
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    }

    function onLeave() {
      mouse.x = mouse.y = -1e4;
    }

    function onClick(event: MouseEvent) {
      addDrop(event.clientX, event.clientY, performance.now() / 1000, CLICK_STRENGTH);
    }

    resize();
    frame = requestAnimationFrame(draw);
    addEventListener("resize", resize);
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onClick, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      delete root.dataset.liveGrid;
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onClick);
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
