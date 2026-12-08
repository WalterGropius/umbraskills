import { useId } from "react";

// Značka umbraskills: zářící prstenec (zatmění — „umbra“) a z něj kořeny (růst).
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3d6" />
          <stop offset=".45" stopColor="#e2b06b" />
          <stop offset="1" stopColor="#8a5a2b" />
        </linearGradient>
        <radialGradient id={`${id}-core`} cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#3a3027" />
          <stop offset="1" stopColor="#0f0d0b" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="24" r="17" fill={`url(#${id}-core)`} />
      <circle cx="32" cy="24" r="17" fill="none" stroke={`url(#${id}-g)`} strokeWidth="3.2" />
      <path d="M21 15a13 13 0 0 1 9-5" fill="none" stroke="#fff6e0" strokeWidth="1.6" strokeLinecap="round" opacity=".9" />
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M32 41v6c0 4-3 6-6 8" />
        <path d="M32 46c0 4 4 6 7 9" />
        <path d="M29 49c-3 1-6 0-9 3" />
        <path d="M35 49c3 0 6 1 8 4" />
        <path d="M26 55c-2 1-3 3-4 5M39 55c1 2 3 3 4 5M32 47v13" />
      </g>
    </svg>
  );
}

export default function Logo({ size = 38 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo__word">
        umbraskills<span>.com</span>
      </span>
    </span>
  );
}
