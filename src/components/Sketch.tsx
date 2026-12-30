import React from "react";

interface SketchProps {
  name: string;
  className?: string;
}

export default function Sketch({ name, className = "w-full h-auto" }: SketchProps) {
  const ink = "#1B1A17";
  const accent = "#C84B2E";
  const soft = "rgba(27,26,23,0.22)";
  const common = {
    fill: "none",
    stroke: ink,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  };

  let content: React.ReactNode = null;

  switch (name) {
    case "nodes":
      content = (
        <>
          <circle cx="80" cy="66" r="12" stroke={accent} strokeWidth="1.8" fill={accent} fillOpacity="0.12" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = 80 + Math.cos(rad) * 44;
            const y = 66 + Math.sin(rad) * 44;
            return (
              <g key={i}>
                <line x1="80" y1="66" x2={x} y2={y} stroke={i % 3 === 0 ? accent : soft} strokeWidth="1" strokeDasharray={i % 2 ? "2 3" : undefined} />
                <circle cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.8} fill={i % 3 === 0 ? accent : ink} />
              </g>
            );
          })}
          <circle cx="80" cy="66" r="44" stroke={soft} strokeWidth="1" strokeDasharray="3 4" />
        </>
      );
      break;
    case "keyboard":
      content = (
        <>
          <rect x="18" y="42" width="124" height="56" rx="5" {...common} />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={25 + c * 14}
                y={49 + r * 11}
                width="10"
                height="8"
                rx="1.5"
                fill={r === 2 && c === 4 ? accent : "none"}
                stroke={r === 2 && c === 4 ? accent : soft}
                strokeWidth="1.1"
              />
            ))
          )}
          <rect x="52" y="93" width="56" height="7" rx="2" {...common} />
          <path d="M30 26l6-6m94 6l-6-6M80 20v-8" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
      break;
    case "cup":
      content = (
        <>
          <path d="M42 52h62v34c0 16-13 28-31 28s-31-12-31-28V52Z" {...common} />
          <path d="M104 58h12c10 0 16 7 16 15s-6 15-16 15h-12" {...common} />
          <path d="M46 52c0-8 8-12 8-20M66 52c0-8 8-12 8-20M86 52c0-8 8-12 8-20" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M30 118h90" stroke={soft} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="73" cy="70" r="3" fill={accent} />
        </>
      );
      break;
    case "compass":
      content = (
        <>
          <circle cx="80" cy="65" r="42" {...common} />
          <circle cx="80" cy="65" r="34" stroke={soft} strokeWidth="1" strokeDasharray="2 4" />
          <path d="M80 32l9 33-9 33-9-33 9-33Z" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.7" />
          <path d="M47 65h66" stroke={soft} strokeWidth="1" />
          <circle cx="80" cy="65" r="3.2" fill={ink} />
          <path d="M80 15v8M80 107v8M30 65h8M122 65h8" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
        </>
      );
      break;
    case "chart":
      content = (
        <>
          <path d="M24 106h112M24 106V24" {...common} />
          <path d="M32 92l22-22 18 12 26-38 30 16" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="54" cy="70" r="3" fill={ink} />
          <circle cx="72" cy="82" r="3" fill={ink} />
          <circle cx="98" cy="44" r="3.5" fill={accent} />
          <circle cx="128" cy="60" r="3" fill={ink} />
          <path d="M32 40h34M32 52h22" stroke={soft} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M98 44v62" stroke={accent} strokeWidth="1" strokeDasharray="3 4" />
        </>
      );
      break;
    case "headphones":
      content = (
        <>
          <path d="M44 78V64c0-20 16-36 36-36s36 16 36 36v14" {...common} />
          <rect x="34" y="72" width="18" height="32" rx="6" {...common} />
          <rect x="108" y="72" width="18" height="32" rx="6" {...common} />
          <path d="M52 101c8 12 48 12 56 0" stroke={accent} strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M66 52h28M72 62h16" stroke={soft} strokeWidth="1.2" strokeLinecap="round" />
        </>
      );
      break;
    case "seed":
      content = (
        <>
          <path d="M80 110V66" {...common} />
          <path d="M80 78C58 78 44 64 44 44c20 0 34 12 36 34Z" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.7" />
          <path d="M80 66c2-22 16-34 36-34 0 20-14 34-36 34Z" {...common} />
          <path d="M56 110h48" stroke={soft} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="80" cy="28" r="3" fill={accent} />
          <path d="M80 20v-6" stroke={accent} strokeWidth="1.3" strokeLinecap="round" />
        </>
      );
      break;
    case "shoe":
      content = (
        <>
          <path d="M28 84c8-2 16-10 22-22l10 10c12 6 24 8 38 8 16 0 28 6 34 14 2 3 0 7-4 7H32c-5 0-7-4-4-7Z" {...common} />
          <path d="M28 101h104" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M62 72l8 8M70 66l8 8M78 61l7 8" stroke={soft} strokeWidth="1.3" strokeLinecap="round" />
          <path d="M38 52c8-6 18-5 24 2" stroke={accent} strokeWidth="1.4" strokeLinecap="round" strokeDasharray="3 4" />
        </>
      );
      break;
    default:
      content = <circle cx="80" cy="65" r="30" {...common} />;
  }

  return (
    <svg viewBox="0 0 160 130" className={className} aria-hidden="true" focusable="false">
      {content}
    </svg>
  );
}
