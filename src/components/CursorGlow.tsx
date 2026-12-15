"use client";

import { useEffect, useRef } from "react";

const WIDTH = 560;
const HEIGHT = 420;
/** Time constant of the trail in ms. Higher = lazier. */
const LAG = 110;

/**
 * The "Let's talk" glow, trailing the mouse behind the page and lighting up the dot grid.
 * Mouse only: does nothing on touch screens or when reduced motion is set.
 */
export function CursorGlow() {
  const box = useRef<HTMLDivElement>(null);
  const dots = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let visible = false;
    let frame = 0;
    let last = 0;

    function draw(now: number) {
      frame = 0;
      const ease = 1 - Math.exp(-Math.min(now - last, 50) / LAG);
      last = now;
      pos.x += (target.x - pos.x) * ease;
      pos.y += (target.y - pos.y) * ease;
      const settled = Math.hypot(target.x - pos.x, target.y - pos.y) < 0.5;

      const left = pos.x - WIDTH / 2;
      const top = pos.y - HEIGHT / 2;
      if (box.current) box.current.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      // Cancel out the box's movement so lit dots sit exactly on the page's own grid.
      if (dots.current) {
        dots.current.style.backgroundPosition = `${-left % 28}px ${-(top + scrollY) % 28}px`;
      }
      if (!settled) schedule();
    }

    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(draw);
    }

    function wake() {
      if (!frame) last = performance.now();
      schedule();
    }

    function show(on: boolean) {
      visible = on;
      if (box.current) box.current.style.opacity = on ? "1" : "0";
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || reduced.matches) return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        // Appear under the cursor instead of sliding in from where it left.
        Object.assign(pos, target);
        show(true);
      }
      wake();
    }

    const onLeave = () => show(false);
    const onScroll = () => visible && wake();

    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={box}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 -z-10 opacity-0 transition-opacity duration-500 motion-reduce:hidden"
      style={{ width: WIDTH, height: HEIGHT }}
    >
      <div className="cursor-glow absolute inset-0 blur-[14px]" />
      <div className="cursor-stripes absolute inset-0" />
      <div ref={dots} className="cursor-dots absolute inset-0" />
    </div>
  );
}
