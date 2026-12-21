import { useId } from "react";
import type { Scene } from "@/lib/content";

// Původní vektorové „fotky“ krajiny za soumraku: vrstvy hřebenů, nízké slunce jako
// zlatý prstenec (zatmění — „umbra“), drobné siluety. Deterministické (seed), takže
// se server a klient vždy shodnou.

const W = 800;
const H = 400;

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Jagged ridge line from x=0 to x=w, closed to the bottom. `bumps` force local peaks
 * ([x, height, radius?]); each bump gets an exact vertex at its centre so a figure can
 * stand on it.
 */
export function ridge(
  seed: number,
  base: number,
  amp: number,
  step: number,
  bumps: [number, number, number?][] = [],
  w = W,
  h = H,
  bumpR = 140
) {
  const r = rng(seed);
  const lift = (x: number) => {
    let b = 0;
    for (const [bx, bh, br = bumpR] of bumps) {
      const d = Math.abs(x - bx);
      if (d < br) b += bh * Math.pow(1 - d / br, 1.6);
    }
    return b;
  };
  const pts: [number, number][] = [];
  for (let x = -20; x <= w + 20; x += step * (0.6 + r() * 0.8)) {
    pts.push([x, base - r() * amp - lift(x)]);
  }
  for (const [bx] of bumps) pts.push([bx, base - amp * 0.5 - lift(bx)]);
  pts.sort((a, b) => a[0] - b[0]);
  return `M-20,${h} ` + pts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + ` L${w + 20},${h} Z`;
}

/** Výška hřebene v bodě nejbližším k x (pro posazení postavy na vrchol). */
export function ridgeY(path: string, x: number) {
  const pts = [...path.matchAll(/L(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  let best = pts[0];
  for (const p of pts) if (Math.abs(p[0] - x) < Math.abs(best[0] - x)) best = p;
  return best[1];
}

export const Person = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="0" cy="-35" r="3.6" />
    <path d="M-4.6,-30.5 Q0,-32.5 4.6,-30.5 L5.6,-15 L3.4,-14.5 L3,0 L0.9,0 L0,-12.5 L-0.9,0 L-3,0 L-3.4,-14.5 L-5.6,-15 Z" />
  </g>
);

const Meditator = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="0" cy="-23" r="3.4" />
    <path d="M-12,0 Q-11,-5.5 -6,-7 L-5,-17 Q0,-20 5,-17 L6,-7 Q11,-5.5 12,0 Z" />
  </g>
);

const Lotus = ({ x, y, s = 1, id }: { x: number; y: number; s?: number; id: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={`url(#${id}-petal)`}>
    <path d="M0,0 C-8,-10 -6,-26 0,-34 C6,-26 8,-10 0,0 Z" />
    <path d="M0,0 C-14,-4 -22,-16 -22,-26 C-12,-22 -4,-14 0,0 Z" opacity=".92" />
    <path d="M0,0 C14,-4 22,-16 22,-26 C12,-22 4,-14 0,0 Z" opacity=".92" />
    <path d="M0,0 C-20,2 -32,-6 -36,-12 C-24,-12 -10,-8 0,0 Z" opacity=".8" />
    <path d="M0,0 C20,2 32,-6 36,-12 C24,-12 10,-8 0,0 Z" opacity=".8" />
  </g>
);

type Cfg = { sunX: number; sunY: number; seed: number; water: boolean; ring?: boolean };

const cfg: Record<Scene, Cfg> = {
  summit: { sunX: 560, sunY: 230, seed: 7, water: false, ring: true },
  pair: { sunX: 470, sunY: 250, seed: 11, water: false },
  lake: { sunX: 400, sunY: 238, seed: 23, water: true },
  lotus: { sunX: 520, sunY: 236, seed: 31, water: true },
  "peak-group": { sunX: 430, sunY: 240, seed: 41, water: false },
  meditate: { sunX: 360, sunY: 230, seed: 53, water: true },
  path: { sunX: 400, sunY: 222, seed: 61, water: false },
  dawn: { sunX: 300, sunY: 246, seed: 71, water: false },
};

const INK = "#060504";

const spriteId = (scene: Scene) => `krajina-${scene}`;

/**
 * Definice scén pro stránku, která jich ukazuje víc: každá scéna je v HTML jen jednou a
 * `<Landscape shared>` se na ni odkazuje přes <use>. Patří na začátek stránky.
 * (Ne display: none — v některých prohlížečích by pak nefungovaly přechody.)
 */
export function LandscapeSprite({ scenes }: { scenes: Scene[] }) {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      {[...new Set(scenes)].map((s) => (
        <g key={s} id={spriteId(s)}>
          <Scenery scene={s} />
        </g>
      ))}
    </svg>
  );
}

export default function Landscape({
  scene,
  className,
  title,
  shared,
}: {
  scene: Scene;
  className?: string;
  title?: string;
  /** Scéna je už na stránce v <LandscapeSprite>. */
  shared?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {shared ? <use href={`#${spriteId(scene)}`} /> : <Scenery scene={scene} />}
    </svg>
  );
}

function Scenery({ scene }: { scene: Scene }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = cfg[scene];
  const horizon = c.water ? 262 : 300;

  const far = ridge(c.seed, horizon - 18, 40, 34, [[c.sunX + 180, 40]]);
  const mid = ridge(c.seed + 1, horizon + 6, 46, 46, [[c.sunX - 220, 50]]);

  // popředí: u „vrcholových“ scén skála se špičkou, na kterou se posadí postava
  const peakX = scene === "summit" ? 560 : scene === "pair" ? 560 : scene === "peak-group" ? 430 : 600;
  const nearBumps: [number, number, number?][] =
    scene === "summit" || scene === "pair" || scene === "peak-group" ? [[peakX, 120]] : [];
  const near = c.water
    ? ridge(c.seed + 2, H + 40, 10, 60)
    : ridge(c.seed + 2, H - 30, 26, 40, nearBumps);
  const topY = ridgeY(near, peakX) + 2;

  const star = rng(c.seed * 13 + 5);
  const stars = Array.from({ length: 46 }, () => ({
    x: star() * W,
    y: 48 + star() * star() * 150,
    r: 0.35 + star() * 0.75,
    o: 0.25 + star() * 0.6,
  }));

  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050403" />
          <stop offset=".36" stopColor="#120c08" />
          <stop offset=".58" stopColor="#2e1d11" />
          <stop offset=".72" stopColor="#6a4425" />
          <stop offset=".8" stopColor="#9b6a39" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx={c.sunX / W} cy={c.sunY / H} r=".52">
          <stop offset="0" stopColor="#fff1d0" stopOpacity=".95" />
          <stop offset=".06" stopColor="#ffd58e" stopOpacity=".8" />
          <stop offset=".2" stopColor="#e39a4c" stopOpacity=".42" />
          <stop offset=".45" stopColor="#8a5226" stopOpacity=".16" />
          <stop offset=".75" stopColor="#5a3418" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-corona`}>
          <stop offset=".4" stopColor="#fff6e0" stopOpacity="0" />
          <stop offset=".46" stopColor="#fff6e0" stopOpacity=".95" />
          <stop offset=".6" stopColor="#ffd58e" stopOpacity=".5" />
          <stop offset="1" stopColor="#e39a4c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-moon`} cx=".38" cy=".32" r=".8">
          <stop offset="0" stopColor="#2a1f16" />
          <stop offset="1" stopColor="#060504" />
        </radialGradient>
        <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8703a" />
          <stop offset=".3" stopColor="#3a2718" />
          <stop offset="1" stopColor="#070605" />
        </linearGradient>
        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1cf" />
          <stop offset=".5" stopColor="#d9a35c" />
          <stop offset="1" stopColor="#7c5126" stopOpacity=".15" />
        </linearGradient>
        <linearGradient id={`${id}-petal`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#7d4f24" />
          <stop offset="1" stopColor="#ffe2a8" />
        </linearGradient>
        <linearGradient id={`${id}-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2aa66" stopOpacity="0" />
          <stop offset="1" stopColor="#e2aa66" stopOpacity=".22" />
        </linearGradient>
      </defs>

      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <g fill="#fff3da">
        {stars.map((s, i) => (
          <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} opacity={s.o.toFixed(2)} />
        ))}
      </g>
      <rect width={W} height={H} fill={`url(#${id}-sun)`} />

      {/* slunce jako prstenec zatmění */}
      <circle cx={c.sunX} cy={c.sunY} r="31" fill={`url(#${id}-corona)`} />
      <circle cx={c.sunX} cy={c.sunY} r="13.5" fill={`url(#${id}-moon)`} />
      <circle cx={c.sunX} cy={c.sunY} r="13.5" fill="none" stroke="#fff6e0" strokeWidth="1.6" />

      {c.ring && (
        <g opacity=".9">
          <circle cx={peakX + 6} cy={topY - 70} r="108" fill="none" stroke={`url(#${id}-ring)`} strokeWidth="5" strokeDasharray="520 160" transform={`rotate(-150 ${peakX + 6} ${topY - 70})`} />
          <circle cx={peakX + 6} cy={topY - 70} r="124" fill="none" stroke={`url(#${id}-ring)`} strokeWidth="1" strokeDasharray="300 480" opacity=".6" transform={`rotate(-120 ${peakX + 6} ${topY - 70})`} />
        </g>
      )}

      <path d={far} fill="#4a3220" opacity=".7" />
      <rect x="0" y={horizon - 90} width={W} height="90" fill={`url(#${id}-haze)`} />
      <path d={mid} fill="#1d140d" opacity=".95" />

      {c.water && (
        <>
          <rect x="0" y={horizon + 28} width={W} height={H - horizon} fill={`url(#${id}-water)`} />
          {Array.from({ length: 9 }).map((_, i) => (
            <rect
              key={i}
              x={c.sunX - 70 + ((i * 37) % 120) - 20}
              y={horizon + 36 + i * 9}
              width={70 - i * 5}
              height="1.4"
              rx=".7"
              fill="#ffd894"
              opacity={0.7 - i * 0.06}
            />
          ))}
        </>
      )}

      <g fill={INK}>
        <path d={near} />
        {scene === "summit" && <Person x={peakX} y={topY} s={1.25} />}
        {scene === "pair" && (
          <>
            <Person x={peakX - 7} y={topY} s={1.15} />
            <Person x={peakX + 7} y={topY} s={1.05} />
          </>
        )}
        {scene === "peak-group" && (
          <>
            <Person x={peakX - 22} y={topY + 6} s={0.95} />
            <Person x={peakX - 8} y={topY} s={1.05} />
            <Person x={peakX + 8} y={topY} s={1.1} />
            <Person x={peakX + 22} y={topY + 6} s={0.9} />
          </>
        )}
        {scene === "meditate" && (
          <>
            <path d={`M${c.sunX + 150},${H} L${c.sunX + 170},${horizon + 70} L${c.sunX + 330},${horizon + 66} L${c.sunX + 360},${H} Z`} />
            <Meditator x={c.sunX + 250} y={horizon + 68} s={1.4} />
          </>
        )}
        {scene === "path" && (
          <>
            <path d={`M330,${H} C370,360 390,330 396,${horizon + 6} L404,${horizon + 6} C410,330 430,360 470,${H} Z`} fill="#5a3d26" opacity=".5" />
            <Person x={400} y={horizon + 30} s={0.8} />
          </>
        )}
        {scene === "dawn" && <Person x={250} y={ridgeY(near, 250) + 2} s={1.1} />}
      </g>

      {scene === "lotus" && <Lotus x={c.sunX} y={horizon + 52} s={1.5} id={id} />}
    </>
  );
}
