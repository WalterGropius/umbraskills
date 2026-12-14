import { rng, ridge, ridgeY, Person } from "./Landscape";
import Rosette from "./Rosette";

// Úvodní scéna: úplné zatmění nad horským hřebenem. Všechno jsou samostatné vrstvy,
// které se hýbou jen přes transform/opacity (plynulé i na telefonu):
//   hvězdy → záře → dvě protiběžné růžice (moaré) → rozpínající se kruhy → koróna →
//   kotouč s „dechem“ → oběžnice → hřebeny s postavou na vrcholu.
// Rozměry scény se odvíjejí od CSS proměnné --S (průměr scény), viz globals.css.

const TW = 6000; // šířka terénu v jednotkách, kde 1000 = --S
const TH = 1600;
const AX = 3000; // vrchol s postavou — přesně pod zatměním

function starField(seed: number, n: number) {
  const r = rng(seed);
  return Array.from({ length: n }, () => ({
    x: r() * 1600,
    y: 84 + Math.pow(r(), 1.5) * 816,
    s: 0.45 + Math.pow(r(), 3) * 1.5,
    o: 0.3 + r() * 0.7,
  }));
}

/** Paprsky koróny: kuželový přechod s nepravidelně jasnými pruhy. */
function coronaRays(seed: number) {
  const r = rng(seed);
  const stops: string[] = [];
  let a = 0;
  let first = "";
  while (a < 356) {
    const alpha = (0.05 + Math.pow(r(), 2.4) * 0.9).toFixed(2);
    const color = `rgba(255,${214 + Math.round(r() * 26)},${150 + Math.round(r() * 50)},${alpha})`;
    if (!first) first = color;
    stops.push(`${color} ${a.toFixed(1)}deg`);
    a += 3 + r() * 10;
  }
  stops.push(`${first} 360deg`);
  return `conic-gradient(from 0deg, ${stops.join(", ")})`;
}

const far = ridge(101, 330, 95, 120, [[3950, 120], [1750, 90], [5200, 70]], TW, TH, 620);
const mid = ridge(102, 440, 110, 160, [[2150, 150], [4550, 110], [600, 90]], TW, TH, 700);
// Popředí: rozeklaný hřeben a uprostřed ručně vedený štít (střídání strmých stěn a
// polic), na jehož vrcholu stojí postava. [dx od vrcholu, y]
const PEAK: [number, number][] = [
  [-720, 566], [-640, 548], [-560, 498], [-500, 506], [-430, 450], [-380, 446], [-330, 390],
  [-270, 378], [-215, 316], [-170, 300], [-120, 234], [-78, 214], [-40, 166], [-14, 146],
  [0, 130],
  [22, 160], [48, 176], [86, 238], [120, 252], [150, 308], [205, 340], [236, 394], [300, 420],
  [345, 472], [420, 488], [470, 532], [560, 540], [640, 574], [720, 588],
];
const near = (() => {
  const r = rng(103);
  const pts: [number, number][] = PEAK.map(([dx, y]) => [AX + dx, y]);
  for (let x = -20; x <= TW + 20; x += 90 * (0.6 + r() * 0.8)) {
    const jitter = r() * 56;
    if (Math.abs(x - AX) < 770) continue;
    pts.push([x, 612 - jitter - 60 * Math.sin(x / 520) - 34 * Math.sin(x / 170 + 1)]);
  }
  pts.sort((a, b) => a[0] - b[0]);
  return `M-20,${TH} ` + pts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + ` L${TW + 20},${TH} Z`;
})();
const apexY = ridgeY(near, AX);

const layers = [starField(11, 110), starField(12, 70)]; // 1. vrstva stojí, 2. se třpytí
const rays = [coronaRays(21), coronaRays(22)];

export default function HeroScene() {
  return (
    <div className="hero__scene" aria-hidden="true">
      {layers.map((stars, i) => (
        <svg key={i} className={`stars stars--${i + 1}`} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <g fill="#fff3da">
            {stars.map((s, j) => (
              <circle key={j} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.s.toFixed(2)} opacity={s.o.toFixed(2)} />
            ))}
          </g>
        </svg>
      ))}

      <div className="eclipse">
        <div className="eclipse__glow" />
        <Rosette className="eclipse__rosette eclipse__rosette--a" n={30} rx={492} ry={196} />
        <Rosette className="eclipse__rosette eclipse__rosette--b" n={22} rx={470} ry={300} />
        <div className="eclipse__ripple" style={{ animationDelay: "0s" }} />
        <div className="eclipse__ripple" style={{ animationDelay: "-4.5s" }} />
        <div className="eclipse__ripple" style={{ animationDelay: "-9s" }} />
        <div className="eclipse__orbit eclipse__orbit--a"><i /></div>
        <div className="eclipse__orbit eclipse__orbit--b"><i /></div>
        <div className="eclipse__corona eclipse__corona--a" style={{ backgroundImage: rays[0] }} />
        <div className="eclipse__corona eclipse__corona--b" style={{ backgroundImage: rays[1] }} />
        <div className="eclipse__halo" />
        <div className="eclipse__disc">
          <span className="breath breath--in">nádech</span>
          <span className="breath breath--out">výdech</span>
        </div>
        <div className="eclipse__bead"><i /></div>
      </div>

      <svg className="terrain" viewBox={`0 0 ${TW} ${TH}`} preserveAspectRatio="xMidYMin meet">
        <defs>
          <radialGradient id="terrain-haze" gradientUnits="userSpaceOnUse" cx={AX} cy="330" r="1700">
            <stop offset="0" stopColor="#ffbf73" stopOpacity=".34" />
            <stop offset=".45" stopColor="#c88442" stopOpacity=".12" />
            <stop offset="1" stopColor="#c88442" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="terrain-rim" gradientUnits="userSpaceOnUse" cx={AX} cy={apexY - 120} r="520">
            <stop offset="0" stopColor="#ffe3b0" stopOpacity=".95" />
            <stop offset=".55" stopColor="#d79a54" stopOpacity=".3" />
            <stop offset="1" stopColor="#d79a54" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="terrain-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset=".12" stopColor="#3b2617" />
            <stop offset=".3" stopColor="#1c120b" />
          </linearGradient>
        </defs>
        <path d={far} fill="url(#terrain-far)" />
        <path d={far} fill="url(#terrain-haze)" />
        <path d={mid} fill="#120c08" />
        <path d={mid} fill="url(#terrain-haze)" opacity=".28" />
        <g fill="#050403">
          <path d={near} />
          <Person x={AX} y={apexY + 3} s={1.55} />
        </g>
        <path d={near} fill="none" stroke="url(#terrain-rim)" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
