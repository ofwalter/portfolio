"use client";

import { useEffect, useRef, useState } from "react";
import type { site } from "@/content";

type Copy = (typeof site)["game"];

/** Colors from the theme (canvas can't read Tailwind classes). */
const ACCENT = "#e08a64";
const HEADING = "#ececef";
const MUTED = "#9d9da4";

/** World is W px wide; y grows downward, the ground sits at y = 0. */
const W = 400;
const PX_PER_M = 20;

const GRAVITY = 1700;
const MAX_FALL = 1100;
const RUN = 230;
const ACCEL_GROUND = 1600;
const ACCEL_AIR = 1100;
const FRICTION = 1400;
const JUMP = 620;
const KICKFLIP = 580; // second jump in the air
const JUMP_CUT = 0.45; // letting go of jump early keeps this share of the upward speed
const COYOTE = 0.08; // seconds you can still jump after rolling off a ledge
const BUFFER = 0.12; // seconds a jump press is remembered before landing
const FLIP_TIME = 0.42;
const PW = 30; // player hitbox width
const STEP = 1 / 120;
const BEST_KEY = "skate-best";
/** Crumbling ledges: how long they hold once stood on, and how long until they come back. */
const CRUMBLE_HOLD = 0.45;
const CRUMBLE_BACK = 2.4;

type Kind = "solid" | "move" | "crumble";
/**
 * Moving ledges slide around `home` by `range` px; `timer` counts up on a crumbling
 * ledge once stood on (-1 while intact).
 */
type Plat = { x: number; y: number; w: number; kind: Kind; home: number; range: number; speed: number; phase: number; timer: number };
type Input = { left: boolean; right: boolean; jump: boolean; queued: boolean };
type Win = { time: number; best: number };

/** Small seeded random so the level is the same every visit. */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ledge(x: number, y: number, w: number, kind: Kind = "solid", range = 0, speed = 0, phase = 0): Plat {
  return { x, y, w, kind, home: x, range, speed, phase, timer: -1 };
}

/**
 * Ground, a zig-zag of ledges, and a goal at the top. Every 5th gap needs the double jump.
 * Past the first few, ledges start to move or crumble, more often the higher you get.
 */
function buildLevel(): Plat[] {
  const rand = mulberry32(11);
  const plats: Plat[] = [ledge(0, 0, W)];
  let y = 0;
  let cx = W / 2;
  for (let i = 1; i <= 26; i++) {
    const big = i % 5 === 0;
    y -= big ? 135 + rand() * 25 : 72 + rand() * 30;
    const w = big ? 80 : 58 + rand() * 50;
    let nx = cx + (rand() < 0.5 ? -1 : 1) * (60 + rand() * 90);
    if (nx < w / 2 + 8 || nx > W - w / 2 - 8) nx = 2 * cx - nx;
    nx = Math.min(W - w / 2 - 8, Math.max(w / 2 + 8, nx));
    cx = nx;
    const roll = rand();
    const odds = i < 4 ? 0 : 0.35 + (i / 26) * 0.35;
    if (roll < odds / 2) {
      const range = Math.min(25 + rand() * 30, cx - w / 2 - 8, W - cx - w / 2 - 8);
      plats.push(ledge(cx - w / 2, y, w, "move", Math.max(0, range), 1.2 + rand() * 0.9, rand() * Math.PI * 2));
    } else if (roll < odds) {
      plats.push(ledge(cx - w / 2, y, w, "crumble"));
    } else {
      plats.push(ledge(cx - w / 2, y, w));
    }
  }
  plats.push(ledge(W / 2 - 70, y - 110, 140));
  return plats;
}

/** Solid ledges are a plain line; moving ones show their track; crumbling ones are cracked and shake before they go. */
function drawLedge(ctx: CanvasRenderingContext2D, plat: Plat, goal: boolean) {
  const { y, w } = plat;
  let x = plat.x;
  ctx.lineWidth = 2;

  if (plat.kind === "move") {
    ctx.strokeStyle = "rgb(157 157 164 / 0.25)";
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(plat.home - plat.range, y + 5);
    ctx.lineTo(plat.home + plat.range + w, y + 5);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  if (plat.kind === "crumble") {
    if (plat.timer > CRUMBLE_HOLD) {
      // Gone: a faint outline where it will come back.
      ctx.strokeStyle = "rgb(157 157 164 / 0.15)";
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      ctx.setLineDash([]);
      return;
    }
    const shake = plat.timer >= 0 ? (Math.random() - 0.5) * 3 : 0;
    x += shake;
    const fade = plat.timer >= 0 ? 1 - (plat.timer / CRUMBLE_HOLD) * 0.6 : 1;
    ctx.fillStyle = `rgb(236 236 239 / ${0.06 * fade})`;
    ctx.fillRect(x, y, w, 10);
    ctx.strokeStyle = `rgb(236 236 239 / ${0.7 * fade})`;
    ctx.setLineDash([9, 3]);
    ctx.beginPath();
    ctx.moveTo(x, y + shake * 0.5);
    ctx.lineTo(x + w, y - shake * 0.5);
    ctx.stroke();
    ctx.setLineDash([]);
    return;
  }

  ctx.fillStyle = "rgb(236 236 239 / 0.06)";
  ctx.fillRect(x, y, w, 10);
  ctx.strokeStyle = goal ? ACCENT : "rgb(236 236 239 / 0.7)";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.stroke();
  if (plat.kind === "move") {
    ctx.fillStyle = MUTED;
    ctx.fillRect(x - 1, y - 1, 3, 3);
    ctx.fillRect(x + w - 2, y - 1, 3, 3);
  }
}

/**
 * Pixel art. Each sprite is a grid of palette keys ("." is empty), drawn once to a tiny
 * canvas and scaled up with smoothing off so the pixels stay crisp. One sprite pixel = PX world px.
 */
const PX = 2;
const PALETTE: Record<string, string> = {
  O: ACCENT, // frog
  D: "#a85a3c", // frog outline and shade
  L: "#f3c4a6", // belly
  W: HEADING, // eye white, wheels
  K: "#161618", // pupil
  B: "#c4c4ca", // deck edge
  G: "#4a4a50", // grip tape
  T: MUTED, // trucks
};

/** Frog body, facing right. Rows down to the feet, which rest on the deck. */
const FROG_TOP = [
  "...........DDD......",
  "..........DWWKD.....",
  "......DDDDDWKKDD....",
  ".....DOOOOOOOOOOD...",
  "....DOOOOOOOOOOOOD..",
  "....DOOOOOOOODDDDD..",
  "...DOOOOOOOLLLLLD...",
  "...DOOOOOOLLLLLD....",
  "..DOODOOOLLLLD......",
  "..DOOODOOLLLD.......",
];
const FROG: Record<string, string[]> = {
  idle: [...FROG_TOP, "..DOOOODDOODD.......", "..DDDDDD.DDDD......."],
  // Back leg kicks the ground behind the board (rows past the feet hang below the deck).
  push: [...FROG_TOP, "..DOOO..DOODD.......", ".DOOD....DDDD.......", "DOD.................", "DD..................", "DD..................", "DDD................."],
  // Legs stretched, mid-air.
  air: [...FROG_TOP, "...DOOD..DOOD.......", "..DOOD....DOD.......", "..DDD.....DDD......."],
};
FROG.crouch = FROG.idle.filter((_, i) => i !== 4);
FROG.blink = FROG.idle.map((row, i) => (i === 1 ? row.replace(/[WK]/g, "O") : i === 2 ? row.replace(/[WK]/g, "D") : row));
/** Which row the feet are on, counted from the top. */
const FEET: Record<string, number> = { idle: 11, push: 11, air: 12, crouch: 10, blink: 11 };

/** Board frames: at rest, then the four faces a kickflip shows as it spins. Row 1 is the deck. */
const BOARD: Record<string, string[]> = {
  rest: ["B..................B", ".BBBBBBBBBBBBBBBBBB.", "....TT........TT....", "...WWWW......WWWW...", "....WW........WW...."],
  bottom: ["....................", ".BBBBBBBBBBBBBBBBBB.", "BBBBOOOOOOOOOOOOBBBB", ".BBBBBBBBBBBBBBBBBB.", "...................."],
  upside: ["....WW........WW....", "...WWWW......WWWW...", "....TT........TT....", ".BBBBBBBBBBBBBBBBBB.", "B..................B"],
  grip: ["....................", ".GGGGGGGGGGGGGGGGGG.", "GGGGGGGGGGGGGGGGGGGG", ".GGGGGGGGGGGGGGGGGG.", "...................."],
};
const FLIP_FRAMES = ["bottom", "upside", "grip", "rest"];

function makeSprite(grid: string[]) {
  const c = document.createElement("canvas");
  c.width = 20;
  c.height = grid.length;
  const g = c.getContext("2d")!;
  grid.forEach((row, y) =>
    [...row].forEach((key, x) => {
      if (key === ".") return;
      g.fillStyle = PALETTE[key];
      g.fillRect(x, y, 1, 1);
    }),
  );
  return c;
}

type Sprites = { frog: Record<string, HTMLCanvasElement>; board: Record<string, HTMLCanvasElement> };
function makeSprites(): Sprites {
  const map = (set: Record<string, string[]>) =>
    Object.fromEntries(Object.entries(set).map(([k, grid]) => [k, makeSprite(grid)]));
  return { frog: map(FROG), board: map(BOARD) };
}

/** The frog on its board. `flip` runs 0 → 1 during the double-jump kickflip, else -1. */
function drawSkater(
  ctx: CanvasRenderingContext2D,
  sprites: Sprites,
  p: { x: number; y: number; face: number; ground: boolean; flip: number; squash: number },
  pushing: boolean,
  time: number,
) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(Math.round(p.x), Math.round(p.y));
  ctx.scale(p.face, 1);
  const half = (20 * PX) / 2;

  // Board: bottom of the wheels sits on p.y. During a flip it spins through its faces, a bit lower.
  const flipping = p.flip >= 0;
  const board = sprites.board[flipping ? FLIP_FRAMES[Math.min(3, Math.floor(p.flip * 4))] : "rest"];
  const boardY = -5 * PX + (flipping ? PX : 0);
  ctx.drawImage(board, -half, boardY, 20 * PX, 5 * PX);

  // Frog: feet on the deck, tucked up while the board flips.
  let pose = "idle";
  if (flipping || !p.ground) pose = "air";
  else if (p.squash > 0.3) pose = "crouch";
  else if (pushing && (time * 2.5) % 1 < 0.5) pose = "push";
  else if (time % 3.2 < 0.14) pose = "blink";
  const frog = sprites.frog[pose];
  const lift = flipping ? Math.round(Math.sin(p.flip * Math.PI) * 4) * PX : 0;
  const deckTop = -4 * PX;
  ctx.drawImage(frog, -half, deckTop - (FEET[pose] + 1) * PX - lift, 20 * PX, frog.height * PX);
  ctx.restore();
}

export function SkateGame({ copy }: { copy: Copy }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heightRef = useRef<HTMLSpanElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const input = useRef<Input>({ left: false, right: false, jump: false, queued: false });
  const resetRef = useRef<() => void>(() => {});
  const [win, setWin] = useState<Win | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const level = buildLevel();
    const goal = level[level.length - 1];
    const goalM = Math.round(-goal.y / PX_PER_M);
    const mono =
      getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains-mono").trim() ||
      "monospace";
    const keys = input.current;
    const sprites = makeSprites();

    let scale = 1;
    let viewH = 600;
    let dpr = 1;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      scale = r.width / W;
      viewH = r.height / scale;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const p = { x: W / 2, y: 0, vx: 0, vy: 0, face: 1, ground: true, jumps: 0, coyote: 0, buffer: 0, flip: -1, squash: 0 };
    let on: Plat | null = null;
    let camY = 40 - viewH;
    let elapsed = 0;
    let started = false;
    let done = false;
    let clock = 0;

    const reset = () => {
      Object.assign(p, { x: W / 2, y: 0, vx: 0, vy: 0, face: 1, ground: true, jumps: 0, coyote: 0, buffer: 0, flip: -1, squash: 0 });
      camY = 40 - viewH;
      on = null;
      for (const plat of level) plat.timer = -1;
      elapsed = 0;
      started = false;
      done = false;
      keys.queued = false;
      setWin(null);
    };
    resetRef.current = reset;

    const finish = () => {
      done = true;
      const saved = Number(localStorage.getItem(BEST_KEY)) || Infinity;
      const best = Math.min(saved, elapsed);
      localStorage.setItem(BEST_KEY, String(best));
      setWin({ time: elapsed, best });
    };

    const update = (dt: number) => {
      clock += dt;
      p.squash = Math.max(0, p.squash - dt * 6);
      if (done) return;

      // Ledges first, so a moving one carries you along.
      for (const plat of level) {
        if (plat.kind === "move") {
          const before = plat.x;
          plat.x = plat.home + Math.sin(clock * plat.speed + plat.phase) * plat.range;
          if (on === plat) p.x += plat.x - before;
        } else if (plat.kind === "crumble") {
          if (plat.timer < 0 && on === plat) plat.timer = 0;
          if (plat.timer >= 0 && (plat.timer += dt) > CRUMBLE_HOLD + CRUMBLE_BACK) plat.timer = -1;
        }
      }

      const dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      if (!started && (dir || keys.queued)) started = true;
      if (started) elapsed += dt;

      if (dir) {
        p.vx += dir * (p.ground ? ACCEL_GROUND : ACCEL_AIR) * dt;
        p.face = dir;
      } else if (p.ground) {
        const slow = FRICTION * dt;
        p.vx = Math.abs(p.vx) <= slow ? 0 : p.vx - Math.sign(p.vx) * slow;
      }
      p.vx = Math.max(-RUN, Math.min(RUN, p.vx));

      if (keys.queued) {
        p.buffer = BUFFER;
        keys.queued = false;
      }
      p.buffer -= dt;
      if (p.ground) p.coyote = COYOTE;
      else if ((p.coyote -= dt) <= 0) p.jumps = Math.max(p.jumps, 1);

      if (p.buffer > 0) {
        if (p.ground || p.coyote > 0) {
          p.vy = -JUMP;
          p.jumps = 1;
          p.ground = false;
          p.coyote = 0;
          p.buffer = 0;
        } else if (p.jumps < 2) {
          p.vy = -KICKFLIP;
          p.jumps = 2;
          p.flip = 0;
          p.buffer = 0;
        }
      }
      if (!keys.jump && p.vy < -JUMP * JUMP_CUT) p.vy = -JUMP * JUMP_CUT;

      p.vy = Math.min(MAX_FALL, p.vy + GRAVITY * dt);
      p.x += p.vx * dt;
      if (p.x < PW / 2 || p.x > W - PW / 2) {
        p.x = Math.max(PW / 2, Math.min(W - PW / 2, p.x));
        p.vx = 0;
      }

      const prevY = p.y;
      p.y += p.vy * dt;
      p.ground = false;
      on = null;
      if (p.vy >= 0) {
        for (const plat of level) {
          if (plat.timer > CRUMBLE_HOLD) continue;
          const over = p.x + PW / 2 > plat.x && p.x - PW / 2 < plat.x + plat.w;
          if (over && prevY <= plat.y && p.y >= plat.y) {
            if (p.vy > 300) p.squash = 1;
            p.y = plat.y;
            p.vy = 0;
            p.ground = true;
            on = plat;
            p.jumps = 0;
            p.flip = -1;
            if (plat === goal) finish();
            break;
          }
        }
      }
      if (p.flip >= 0 && (p.flip += dt / FLIP_TIME) >= 1) p.flip = -1;

      const target = p.y - viewH * 0.62;
      camY += (target - camY) * Math.min(1, dt * 6);
      camY = Math.max(goal.y - 140, Math.min(40 - viewH, camY));
    };

    let lastHud = "";
    const render = () => {
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      ctx.clearRect(0, 0, W, viewH);
      ctx.translate(0, -camY);

      // Height marks every 10 m.
      ctx.font = `10px ${mono}`;
      ctx.textBaseline = "bottom";
      ctx.setLineDash([2, 6]);
      ctx.lineWidth = 1;
      for (let m = 10; m < goalM; m += 10) {
        const y = -m * PX_PER_M;
        if (y < camY - 20 || y > camY + viewH + 20) continue;
        ctx.strokeStyle = "rgb(157 157 164 / 0.18)";
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
        ctx.fillStyle = "rgb(157 157 164 / 0.5)";
        ctx.fillText(`${m}m`, 6, y - 3);
      }
      ctx.setLineDash([]);

      for (const plat of level) {
        if (plat.y < camY - 20 || plat.y > camY + viewH + 20) continue;
        drawLedge(ctx, plat, plat === goal);
      }

      // Flag on the goal.
      const fx = goal.x + goal.w / 2;
      ctx.strokeStyle = HEADING;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(fx, goal.y);
      ctx.lineTo(fx, goal.y - 48);
      ctx.stroke();
      const wave = Math.sin(clock * 4) * 3;
      ctx.fillStyle = ACCENT;
      ctx.beginPath();
      ctx.moveTo(fx + 1, goal.y - 48);
      ctx.quadraticCurveTo(fx + 12, goal.y - 46 + wave, fx + 24, goal.y - 41);
      ctx.quadraticCurveTo(fx + 12, goal.y - 37 + wave, fx + 1, goal.y - 34);
      ctx.fill();

      const pushing = p.ground && !done && Math.abs(p.vx) > 40 && (keys.left || keys.right);
      drawSkater(ctx, sprites, p, pushing, clock);

      const hud = `${Math.max(0, Math.round(-p.y / PX_PER_M))}m / ${goalM}m|${elapsed.toFixed(1)}s`;
      if (hud !== lastHud) {
        lastHud = hud;
        const [h, t] = hud.split("|");
        if (heightRef.current) heightRef.current.textContent = h;
        if (timeRef.current) timeRef.current.textContent = t;
      }
    };

    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const frame = (now: number) => {
      acc += Math.min(0.1, (now - last) / 1000);
      last = now;
      while (acc >= STEP) {
        update(STEP);
        acc -= STEP;
      }
      render();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const setKey = (e: KeyboardEvent, down: boolean) => {
      switch (e.code) {
        case "ArrowLeft":
        case "KeyA":
          keys.left = down;
          break;
        case "ArrowRight":
        case "KeyD":
          keys.right = down;
          break;
        case "Space":
        case "ArrowUp":
        case "KeyW":
          if (down && !e.repeat) keys.queued = true;
          keys.jump = down;
          break;
        case "KeyR":
          if (down) reset();
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    const onDown = (e: KeyboardEvent) => {
      if (!e.metaKey && !e.ctrlKey && !e.altKey) setKey(e, true);
    };
    const onUp = (e: KeyboardEvent) => setKey(e, false);
    const onBlur = () => Object.assign(keys, { left: false, right: false, jump: false });
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  /** Touch buttons: hold to move, press to jump. */
  const hold = (key: "left" | "right" | "jump") => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      if (key === "jump") input.current.queued = true;
      input.current[key] = true;
    },
    onPointerUp: () => (input.current[key] = false),
    onPointerCancel: () => (input.current[key] = false),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  });
  const touchButton =
    "flex h-14 select-none touch-none items-center justify-center rounded-lg border border-border font-mono text-sm text-muted active:border-muted active:text-heading";

  return (
    <div>
      <div className="flex justify-between font-mono text-[13px] text-muted tabular-nums">
        <span ref={heightRef}>0m</span>
        <span ref={timeRef}>0.0s</span>
      </div>
      <div className="relative mt-2 overflow-hidden rounded-lg border border-border">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={copy.canvasLabel}
          className="block h-[min(68dvh,640px)] w-full"
        />
        {win && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-bg/80 text-center backdrop-blur-sm">
            <p className="font-serif text-5xl leading-none text-heading">{copy.win}</p>
            <p className="font-mono text-[13px] text-muted tabular-nums">
              {copy.stats.time} {win.time.toFixed(1)}s · {copy.stats.best} {win.best.toFixed(1)}s
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => resetRef.current()}
              className="text-link mt-2 inline-flex min-h-11 items-center font-mono text-sm"
            >
              ↻ {copy.again}
            </button>
          </div>
        )}
      </div>
      <div className="mt-3 hidden grid-cols-[1fr_1fr_1.4fr] gap-3 pointer-coarse:grid">
        <button type="button" aria-label={copy.controls.left} className={touchButton} {...hold("left")}>
          ←
        </button>
        <button type="button" aria-label={copy.controls.right} className={touchButton} {...hold("right")}>
          →
        </button>
        <button type="button" aria-label={copy.controls.jump} className={touchButton} {...hold("jump")}>
          {copy.controls.jump}
        </button>
      </div>
    </div>
  );
}
