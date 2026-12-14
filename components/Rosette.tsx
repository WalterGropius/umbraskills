import { useId } from "react";

// Giloš / mandala z tenkých zlatých elips. Dvě růžice otáčené proti sobě vytvářejí
// pomalu se přelévající moaré — „hypnotický“ motiv webu. Čistě dekorativní.
export default function Rosette({
  n = 24,
  rx = 480,
  ry = 190,
  className,
}: {
  n?: number;
  rx?: number;
  ry?: number;
  className?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg className={className} viewBox="-500 -500 1000 1000" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-r`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="500">
          <stop offset=".18" stopColor="#fff1d2" stopOpacity=".95" />
          <stop offset=".5" stopColor="#dcae6c" stopOpacity=".6" />
          <stop offset=".8" stopColor="#b98445" stopOpacity=".22" />
          <stop offset="1" stopColor="#b98445" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke={`url(#${id}-r)`} strokeWidth="1">
        {Array.from({ length: n }, (_, i) => (
          <ellipse
            key={i}
            rx={rx}
            ry={ry}
            transform={`rotate(${((i * 180) / n).toFixed(2)})`}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}
