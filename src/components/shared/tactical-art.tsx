"use client";

import { CoverArt } from "@/lib/types";

type Variant = CoverArt;

const PALETTES: Record<Variant, { far: string; mid: string; near: string; glow: string }> = {
  "ops-mountain": { far: "#1a1d12", mid: "#12140c", near: "#080905", glow: "#8f9a56" },
  industrial: { far: "#241c14", mid: "#171310", near: "#0c0a08", glow: "#e0a458" },
  convoy: { far: "#1c1a12", mid: "#13120c", near: "#0a0906", glow: "#8f9a56" },
  port: { far: "#141c1e", mid: "#0f1416", near: "#080b0c", glow: "#7ea5a8" },
  valley: { far: "#161e12", mid: "#10160c", near: "#080a06", glow: "#8f9a56" },
  urban: { far: "#181816", mid: "#111110", near: "#090908", glow: "#e0a458" },
  briefing: { far: "#181a12", mid: "#12140d", near: "#0a0b07", glow: "#8f9a56" },
  extraction: { far: "#1a1614", mid: "#12100e", near: "#0a0908", glow: "#c76b4a" },
  sabotage: { far: "#1c1512", mid: "#130f0d", near: "#0a0807", glow: "#e0a458" },
};

function Ridge({ points, fill, opacity = 1 }: { points: string; fill: string; opacity?: number }) {
  return <polygon points={points} fill={fill} opacity={opacity} />;
}

export function TacticalArt({ variant, className = "" }: { variant: Variant; className?: string }) {
  const p = PALETTES[variant];

  return (
    <svg
      className={className}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.far} />
          <stop offset="55%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.near} />
        </linearGradient>
        <radialGradient id={`glow-${variant}`} cx="50%" cy="28%" r="60%">
          <stop offset="0%" stopColor={p.glow} stopOpacity="0.25" />
          <stop offset="100%" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`beam-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.glow} stopOpacity="0.18" />
          <stop offset="100%" stopColor={p.glow} stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#sky-${variant})`} />
      <rect width="1600" height="900" fill={`url(#glow-${variant})`} />

      {/* Volumetric light beams */}
      <polygon points="700,0 900,0 1150,900 550,900" fill={`url(#beam-${variant})`} />

      {variant === "ops-mountain" && (
        <>
          <Ridge points="0,620 200,520 420,600 650,480 900,580 1150,470 1350,560 1600,500 1600,900 0,900" fill={p.far} opacity={0.55} />
          <Ridge points="0,700 250,630 500,690 780,600 1050,680 1300,610 1600,660 1600,900 0,900" fill={p.mid} opacity={0.75} />
          <Ridge points="0,780 300,740 600,800 900,730 1200,790 1600,750 1600,900 0,900" fill={p.near} />
          {/* watchtower */}
          <g opacity="0.85">
            <rect x="1180" y="560" width="10" height="180" fill={p.near} />
            <rect x="1150" y="540" width="70" height="22" fill={p.near} />
            <line x1="1150" y1="740" x2="1180" y2="562" stroke={p.near} strokeWidth="6" />
            <line x1="1220" y1="740" x2="1190" y2="562" stroke={p.near} strokeWidth="6" />
            <rect x="1178" y="500" width="14" height="40" fill={p.near} />
          </g>
          {/* distant helicopter silhouette */}
          <g opacity="0.5" transform="translate(360,300)">
            <ellipse cx="0" cy="0" rx="34" ry="10" fill={p.near} />
            <rect x="-4" y="-8" width="8" height="18" fill={p.near} />
            <line x1="-46" y1="0" x2="46" y2="0" stroke={p.near} strokeWidth="3" />
          </g>
        </>
      )}

      {variant === "industrial" && (
        <>
          <Ridge points="0,760 1600,760 1600,900 0,900" fill={p.mid} opacity={0.8} />
          {[120, 260, 980, 1120, 1300].map((x, i) => (
            <g key={x} opacity={0.85}>
              <rect x={x} y={760 - (i % 2 === 0 ? 260 : 180)} width="34" height={i % 2 === 0 ? 260 : 180} fill={p.near} />
              <ellipse cx={x + 17} cy={760 - (i % 2 === 0 ? 260 : 180) - 6} rx="20" ry="10" fill={p.glow} opacity="0.12" />
            </g>
          ))}
          <rect x="500" y="620" width="600" height="140" fill={p.near} opacity="0.9" />
          <rect x="560" y="560" width="60" height="60" fill={p.near} opacity="0.9" />
          <rect x="900" y="560" width="60" height="60" fill={p.near} opacity="0.9" />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x={520 + i * 56} y="660" width="24" height="50" fill={p.glow} opacity="0.06" />
          ))}
        </>
      )}

      {variant === "convoy" && (
        <>
          <Ridge points="0,650 1600,650 1600,900 0,900" fill={p.mid} opacity={0.7} />
          {/* road perspective */}
          <polygon points="620,900 980,900 850,560 750,560" fill={p.near} opacity="0.9" />
          <polygon points="790,900 810,900 800,560 800,560" fill={p.glow} opacity="0.15" />
          {[720, 660, 610].map((y, i) => (
            <rect key={y} x={790 - i * 4} y={y} width={20 + i * 8} height="6" fill={p.glow} opacity="0.3" />
          ))}
          {/* vehicle silhouettes */}
          <g opacity="0.85">
            <rect x="770" y="700" width="60" height="26" rx="4" fill={p.near} />
            <rect x="782" y="686" width="36" height="18" rx="3" fill={p.near} />
          </g>
        </>
      )}

      {variant === "port" && (
        <>
          <Ridge points="0,680 1600,680 1600,900 0,900" fill={p.mid} opacity={0.6} />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect key={i} x={i * 120} y="680" width="1600" height="2" fill={p.glow} opacity={0.05 + (i % 3) * 0.02} transform={`translate(0 ${i * 14})`} />
          ))}
          {/* cranes */}
          {[260, 1220].map((x, i) => (
            <g key={x} opacity="0.85">
              <rect x={x} y="380" width="12" height="340" fill={p.near} />
              <line x1={x - 140} y1="400" x2={x + 160} y2="400" stroke={p.near} strokeWidth="10" />
              <line x1={x} y1="400" x2={x - (i === 0 ? 120 : -140)} y2="470" stroke={p.near} strokeWidth="4" />
            </g>
          ))}
          <rect x="80" y="700" width="220" height="80" fill={p.near} opacity="0.8" />
          <rect x="1300" y="700" width="220" height="80" fill={p.near} opacity="0.8" />
        </>
      )}

      {variant === "valley" && (
        <>
          <Ridge points="0,560 260,500 520,580 800,470 1080,570 1350,490 1600,540 1600,900 0,900" fill={p.far} opacity={0.5} />
          <Ridge points="0,660 320,610 640,680 960,600 1280,670 1600,620 1600,900 0,900" fill={p.mid} opacity={0.75} />
          <Ridge points="0,760 400,720 800,780 1200,730 1600,770 1600,900 0,900" fill={p.near} />
          {/* tree silhouettes */}
          {Array.from({ length: 18 }).map((_, i) => {
            const x = 40 + i * 88 + (i % 3) * 12;
            const h = 60 + (i % 4) * 18;
            return (
              <polygon key={i} points={`${x},${800 - h} ${x - 20},800 ${x + 20},800`} fill={p.near} opacity="0.9" />
            );
          })}
        </>
      )}

      {variant === "urban" && (
        <>
          <Ridge points="0,680 1600,680 1600,900 0,900" fill={p.mid} opacity={0.5} />
          {Array.from({ length: 16 }).map((_, i) => {
            const x = i * 105;
            const h = 120 + ((i * 37) % 260);
            return (
              <g key={i}>
                <rect x={x} y={780 - h} width="80" height={h} fill={p.near} opacity="0.92" />
                {Array.from({ length: Math.floor(h / 40) }).map((_, j) => (
                  <rect key={j} x={x + 12} y={780 - h + 14 + j * 40} width="10" height="14" fill={p.glow} opacity="0.1" />
                ))}
              </g>
            );
          })}
        </>
      )}

      {variant === "extraction" && (
        <>
          <Ridge points="0,700 1600,700 1600,900 0,900" fill={p.mid} opacity={0.6} />
          {Array.from({ length: 10 }).map((_, i) => {
            const x = i * 170;
            const h = 100 + ((i * 53) % 220);
            return <rect key={i} x={x} y={800 - h} width="130" height={h} fill={p.near} opacity="0.9" />;
          })}
          <g opacity="0.6" transform="translate(1150,260)">
            <ellipse cx="0" cy="0" rx="30" ry="9" fill={p.near} />
            <line x1="-40" y1="0" x2="40" y2="0" stroke={p.near} strokeWidth="3" />
          </g>
        </>
      )}

      {variant === "sabotage" && (
        <>
          <Ridge points="0,700 1600,700 1600,900 0,900" fill={p.mid} opacity={0.7} />
          {/* rail lines perspective */}
          <polygon points="700,900 900,900 830,600 770,600" fill={p.near} opacity="0.7" />
          {Array.from({ length: 12 }).map((_, i) => {
            const t = i / 12;
            const y = 900 - t * 300;
            const w = 200 - t * 160;
            return <rect key={i} x={800 - w / 2} y={y} width={w} height="6" fill={p.glow} opacity="0.2" />;
          })}
          <rect x="1180" y="560" width="200" height="140" fill={p.near} opacity="0.85" />
        </>
      )}

      {variant === "briefing" && (
        <>
          <Ridge points="0,760 1600,760 1600,900 0,900" fill={p.mid} opacity={0.5} />
          <circle cx="800" cy="450" r="220" fill="none" stroke={p.glow} strokeOpacity="0.12" strokeWidth="2" />
          <circle cx="800" cy="450" r="140" fill="none" stroke={p.glow} strokeOpacity="0.14" strokeWidth="2" />
          <line x1="800" y1="180" x2="800" y2="720" stroke={p.glow} strokeOpacity="0.08" strokeWidth="2" />
          <line x1="540" y1="450" x2="1060" y2="450" stroke={p.glow} strokeOpacity="0.08" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}
