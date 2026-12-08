import { useId } from "react";
import type { Scene } from "@/lib/content";

// Původní vektorové „fotky“ krajiny za soumraku: vrstvy hřebenů, nízké zlaté slunce,
// drobné siluety. Deterministické (seed), takže se server a klient vždy shodnou.

const W = 800;
const H = 400;

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Jagged ridge line from x=0 to x=W, closed to the bottom. `bumps` force local peaks. */
function ridge(seed: number, base: number, amp: number, step: number, bumps: [number, number][] = []) {
  const r = rng(seed);
  const pts: [number, number][] = [];
  for (let x = -20; x <= W + 20; x += step * (0.6 + r() * 0.8)) {
    let y = base - r() * amp;
    for (const [bx, bh] of bumps) {
      const d = Math.abs(x - bx);
      if (d < 140) y -= bh * Math.pow(1 - d / 140, 1.6);
    }
    pts.push([x, y]);
  }
  return `M-20,${H} ` + pts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + ` L${W + 20},${H} Z`;
}

function ridgeY(path: string, x: number) {
  // nejbližší bod hřebene k x (pro posazení postavy na vrchol)
  const pts = [...path.matchAll(/L(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  let best = pts[0];
  for (const p of pts) if (Math.abs(p[0] - x) < Math.abs(best[0] - x)) best = p;
  return best[1];
}

const Person = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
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

export default function Landscape({
  scene,
  className,
  title,
}: {
  scene: Scene;
  className?: string;
  title?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = cfg[scene];
  const horizon = c.water ? 262 : 300;

  const far = ridge(c.seed, horizon - 18, 40, 34, [[c.sunX + 180, 40]]);
  const mid = ridge(c.seed + 1, horizon + 6, 46, 46, [[c.sunX - 220, 50]]);

  // popředí: u „vrcholových“ scén skála se špičkou, na kterou se posadí postava
  const peakX = scene === "summit" ? 560 : scene === "pair" ? 560 : scene === "peak-group" ? 430 : 600;
  const nearBumps: [number, number][] =
    scene === "summit" || scene === "pair" || scene === "peak-group" ? [[peakX, 120]] : [];
  const near = c.water
    ? ridge(c.seed + 2, H + 40, 10, 60)
    : ridge(c.seed + 2, H - 30, 26, 40, nearBumps);
  const topY = ridgeY(near, peakX) + 2;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14110f" />
          <stop offset=".42" stopColor="#4a3424" />
          <stop offset=".66" stopColor="#b9773d" />
          <stop offset=".74" stopColor="#f0c27f" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx={c.sunX / W} cy={c.sunY / H} r=".55">
          <stop offset="0" stopColor="#fff4d8" stopOpacity="1" />
          <stop offset=".05" stopColor="#ffd894" stopOpacity=".95" />
          <stop offset=".22" stopColor="#e9a456" stopOpacity=".45" />
          <stop offset=".6" stopColor="#7a4a24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98a49" />
          <stop offset=".35" stopColor="#4b3426" />
          <stop offset="1" stopColor="#120f0d" />
        </linearGradient>
        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1cf" />
          <stop offset=".5" stopColor="#d9a35c" />
          <stop offset="1" stopColor="#7c5126" stopOpacity=".2" />
        </linearGradient>
        <linearGradient id={`${id}-petal`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#7d4f24" />
          <stop offset="1" stopColor="#ffe2a8" />
        </linearGradient>
        <linearGradient id={`${id}-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0c27f" stopOpacity="0" />
          <stop offset="1" stopColor="#f0c27f" stopOpacity=".28" />
        </linearGradient>
      </defs>

      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <rect width={W} height={H} fill={`url(#${id}-sun)`} />
      <circle cx={c.sunX} cy={c.sunY} r="13" fill="#fff6e0" />

      {c.ring && (
        <g opacity=".95">
          <circle cx={peakX + 6} cy={topY - 70} r="108" fill="none" stroke={`url(#${id}-ring)`} strokeWidth="9" strokeDasharray="520 160" transform={`rotate(-150 ${peakX + 6} ${topY - 70})`} />
        </g>
      )}

      <path d={far} fill="#8b6345" opacity=".55" />
      <rect x="0" y={horizon - 90} width={W} height="90" fill={`url(#${id}-haze)`} />
      <path d={mid} fill="#3b2a20" opacity=".9" />

      {c.water && (
        <>
          <rect x="0" y={horizon + 28} width={W} height={H - horizon} fill={`url(#${id}-water)`} />
          {Array.from({ length: 9 }).map((_, i) => (
            <rect
              key={i}
              x={c.sunX - 70 + ((i * 37) % 120) - 20}
              y={horizon + 36 + i * 9}
              width={70 - i * 5}
              height="1.6"
              rx=".8"
              fill="#ffd894"
              opacity={0.7 - i * 0.06}
            />
          ))}
        </>
      )}

      <g fill="#120f0d">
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
            <path d={`M330,${H} C370,360 390,330 396,${horizon + 6} L404,${horizon + 6} C410,330 430,360 470,${H} Z`} fill="#6b4a30" opacity=".55" />
            <Person x={400} y={horizon + 30} s={0.8} />
          </>
        )}
        {scene === "dawn" && <Person x={250} y={ridgeY(near, 250) + 2} s={1.1} />}
      </g>

      {scene === "lotus" && <Lotus x={c.sunX} y={horizon + 52} s={1.5} id={id} />}
    </svg>
  );
}
