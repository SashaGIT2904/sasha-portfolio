import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";

const LAYERS = 56;
const POINTS = 132;
const TAU = Math.PI * 2;

type Point = { x: number; y: number; visor: boolean };

const smooth = (a: number, b: number, v: number) => {
  const k = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
/** Angular distance to the front of the helmet, from 0 to PI. */
const fromFront = (a: number) => Math.abs(Math.atan2(Math.sin(a), Math.cos(a)));

/** One horizontal slice of an original helmet. z goes from 0 (neck) to 1 (crown). */
function slice(z: number): Point[] {
  const dome = z < 0.56 ? 1 : Math.sqrt(Math.max(0, 1 - ((z - 0.56) / 0.45) ** 2));
  const body = (0.86 + 0.14 * smooth(0, 0.4, z)) * dome;
  const points: Point[] = [];
  for (let i = 0; i < POINTS; i++) {
    const a = (i / POINTS) * TAU;
    const front = fromFront(a);
    const back = Math.PI - front;
    let r = body;
    // Chin and cheeks
    r += 0.17 * Math.exp(-((front / 0.42) ** 2)) * smooth(0.02, 0.2, z) * (1 - smooth(0.34, 0.46, z));
    r -= 0.1 * Math.exp(-(((front - 0.95) / 0.3) ** 2)) * (1 - smooth(0.24, 0.42, z));
    // Brow above the visor
    r += 0.07 * smooth(1.35, 0.9, front) * smooth(0.6, 0.63, z) * (1 - smooth(0.63, 0.78, z));
    // Crest from brow to nape
    const ridge = Math.exp(-((Math.min(front, back) / 0.13) ** 2));
    r += 0.12 * ridge * smooth(0.62, 0.74, z);
    // Ear discs
    const ear = Math.hypot((front - Math.PI / 2) / 0.32, (z - 0.44) / 0.14);
    if (ear < 1) r += 0.09;
    // Visor, set into the shell and lower at the sides
    const lower = 0.45 + 0.05 * smooth(0.2, 1.1, front);
    const visor = front < 1.12 && z > lower && z < 0.6;
    if (visor) r -= 0.13;
    points.push({ x: Math.cos(a) * r * 1.12, y: Math.sin(a) * r * 0.9, visor });
  }
  return points;
}

const model = Array.from({ length: LAYERS }, (_, i) => slice(i / (LAYERS - 1)));

function draw(ctx: CanvasRenderingContext2D, size: number, printed: number, yaw: number) {
  ctx.clearRect(0, 0, size, size);
  const scale = size * 0.31;
  const tilt = 0.36;
  const height = size * 0.6;
  const cx = size / 2;
  const base = size * 0.8;
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const project = (x: number, y: number, z: number): [number, number] => [
    cx + (x * cos - y * sin) * scale,
    base - z * height + (x * sin + y * cos) * scale * tilt,
  ];
  const trace = (points: [number, number][]) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
  };

  // Print bed
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#2b333d";
  for (let i = -6; i <= 6; i++) {
    const k = i / 4;
    ctx.beginPath();
    ctx.moveTo(...project(k, -1.5, -0.015));
    ctx.lineTo(...project(k, 1.5, -0.015));
    ctx.moveTo(...project(-1.5, k, -0.015));
    ctx.lineTo(...project(1.5, k, -0.015));
    ctx.stroke();
  }

  for (let l = 0; l < printed; l++) {
    const layer = model[l]!;
    const pts = layer.map((p) => project(p.x, p.y, l / (LAYERS - 1)));
    const top = l === printed - 1;
    // Filling each slice hides the far side of the ones below it.
    trace(pts);
    ctx.fillStyle = "#0b0f14";
    ctx.fill();

    if (top && printed < LAYERS) {
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = "#6b4335";
      for (let i = -14; i <= 14; i++) {
        const k = i / 7;
        ctx.beginPath();
        ctx.moveTo(...project(k - 1.5, -1.5, l / (LAYERS - 1)));
        ctx.lineTo(...project(k + 1.5, 1.5, l / (LAYERS - 1)));
        ctx.moveTo(...project(k + 1.5, -1.5, l / (LAYERS - 1)));
        ctx.lineTo(...project(k - 1.5, 1.5, l / (LAYERS - 1)));
        ctx.stroke();
      }
      ctx.restore();
      trace(pts);
      ctx.strokeStyle = "#ff6a3d";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.lineWidth = 1;
      continue;
    }

    for (const visor of [false, true]) {
      ctx.beginPath();
      layer.forEach((p, i) => {
        const next = (i + 1) % POINTS;
        if ((p.visor && layer[next]!.visor) !== visor) return;
        ctx.moveTo(...pts[i]!);
        ctx.lineTo(...pts[next]!);
      });
      ctx.strokeStyle = visor ? "#ff6a3d" : "#8d96a1";
      ctx.stroke();
    }
  }
}

export function Slicer() {
  const { t } = useI18n();
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const inView = useInView(box, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [printed, setPrinted] = useState(reduced ? LAYERS : 1);
  const [auto, setAuto] = useState(!reduced);
  const yaw = useRef(0.95);
  const drag = useRef<number | null>(null);
  const count = useRef(printed);
  count.current = printed;

  // Prints itself once when first seen; any use of the slider takes over.
  useEffect(() => {
    if (!auto || !inView) return;
    const id = setInterval(() => {
      if (count.current >= LAYERS) setAuto(false);
      else setPrinted(count.current + 1);
    }, 60);
    return () => clearInterval(id);
  }, [auto, inView]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let frame = 0;
    let last = 0;
    const start = performance.now();
    const paint = (now: number) => {
      // 30 frames per second are enough for a slow turn.
      if (now - last > 32) {
        last = now;
        const size = el.clientWidth;
        const dpr = Math.min(devicePixelRatio, 2);
        if (el.width !== Math.round(size * dpr)) el.width = el.height = Math.round(size * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const sway = reduced ? 0 : Math.sin((now - start) / 3800) * 0.35;
        draw(ctx, size, count.current, yaw.current + sway);
      }
      frame = requestAnimationFrame(paint);
    };
    if (inView) frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced]);

  return (
    <div ref={box}>
      <canvas
        ref={canvas}
        role="img"
        aria-label={t.maker.canvas}
        className="aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
        onPointerDown={(e) => {
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current === null) return;
          yaw.current -= (e.clientX - drag.current) * 0.01;
          drag.current = e.clientX;
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      />
      <div className="mt-2 flex items-center gap-5">
        <input
          type="range"
          min={1}
          max={LAYERS}
          value={printed}
          aria-label={t.maker.slider}
          aria-valuetext={`${t.maker.layer} ${printed} ${t.maker.of} ${LAYERS}`}
          onChange={(e) => {
            setAuto(false);
            setPrinted(Number(e.target.value));
          }}
          style={{ "--fill": `${((printed - 1) / (LAYERS - 1)) * 100}%` } as React.CSSProperties}
          className="slider min-w-0 flex-1"
        />
        <p aria-hidden className="w-28 text-right text-[0.9375rem] text-mute tabular-nums">
          {t.maker.layer} {printed} {t.maker.of} {LAYERS}
        </p>
      </div>
    </div>
  );
}
