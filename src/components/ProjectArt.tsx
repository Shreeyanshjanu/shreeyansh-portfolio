import type { ProjectArt as Art } from "@/data/portfolio";

/** Monochrome illustrated previews used until real screenshots are added. */
export default function ProjectArt({ art }: { art: Art }) {
  const s = { stroke: "currentColor", fill: "none", strokeWidth: 2 } as const;
  const common = "h-full w-full text-white transition-transform duration-700 ease-out group-hover:scale-[1.04]";

  switch (art) {
    case "swap":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${i ? 240 : 70} 55)`}>
              <rect width="90" height="140" rx="14" {...s} opacity=".9" />
              <rect x="14" y="18" width="62" height="40" rx="6" fill="currentColor" opacity=".12" />
              <rect x="14" y="70" width="44" height="6" rx="3" fill="currentColor" opacity=".5" />
              <rect x="14" y="84" width="58" height="6" rx="3" fill="currentColor" opacity=".25" />
              <rect x="14" y="110" width="62" height="16" rx="8" fill="currentColor" opacity={i ? 0.9 : 0.25} />
            </g>
          ))}
          <path d="M175 108h50m-12-12 12 12-12 12M225 142h-50m12-12-12 12 12 12" {...s} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tutor":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          <rect x="70" y="45" width="120" height="160" rx="8" {...s} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x="88" y={70 + i * 18} width={i % 2 ? 64 : 84} height="6" rx="3" fill="currentColor" opacity={i === 2 ? 0.9 : 0.25} />
          ))}
          <path d="M190 103c30 0 30-20 55-20" {...s} strokeDasharray="4 5" opacity=".6" />
          <rect x="230" y="60" width="110" height="46" rx="12" fill="currentColor" opacity=".12" />
          <rect x="244" y="74" width="70" height="6" rx="3" fill="currentColor" opacity=".7" />
          <rect x="244" y="86" width="50" height="6" rx="3" fill="currentColor" opacity=".35" />
          <rect x="230" y="120" width="110" height="70" rx="12" {...s} opacity=".8" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx="248" cy={140 + i * 16} r="5" {...s} strokeWidth={1.5} fill={i === 1 ? "currentColor" : "none"} />
              <rect x="260" y={137 + i * 16} width="60" height="6" rx="3" fill="currentColor" opacity=".3" />
            </g>
          ))}
        </svg>
      );
    case "detect":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          <path d="M60 205h280" {...s} opacity=".3" />
          <path d="M95 205l15-70h50l15 70Z" fill="currentColor" opacity=".12" />
          <circle cx="250" cy="175" r="30" fill="currentColor" opacity=".12" />
          <rect x="82" y="118" width="106" height="100" {...s} strokeDasharray="10 6" />
          <rect x="82" y="100" width="70" height="18" fill="currentColor" />
          <text x="88" y="113" fontSize="11" fontWeight="700" fill="#0b0b0b" fontFamily="sans-serif">plastic 0.94</text>
          <rect x="210" y="133" width="80" height="80" {...s} strokeDasharray="10 6" />
          <rect x="210" y="115" width="62" height="18" fill="currentColor" />
          <text x="216" y="128" fontSize="11" fontWeight="700" fill="#0b0b0b" fontFamily="sans-serif">metal 0.88</text>
          {[[320, 40], [340, 40], [340, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="currentColor" opacity=".5" />)}
        </svg>
      );
    case "wave":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          {Array.from({ length: 34 }).map((_, i) => {
            const h = Math.round(14 + Math.abs(Math.sin(i * 0.55) * 70) + (i % 3) * 6);
            return <rect key={i} x={Math.round(62 + i * 8.2)} y={125 - Math.round(h / 2)} width="4" height={h} rx="2" fill="currentColor" opacity={0.25 + (i % 5) * 0.14} />;
          })}
          <g fontFamily="sans-serif" fontWeight="700" fill="currentColor">
            <text x="70" y="50" fontSize="22" opacity=".85">नमस्ते</text>
            <text x="250" y="50" fontSize="22" opacity=".5">ਸਤ ਸ੍ਰੀ ਅਕਾਲ</text>
            <text x="140" y="225" fontSize="22" opacity=".6">வணக்கம்</text>
          </g>
        </svg>
      );
    case "satellite":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 6 }).map((_, c) => (
              <rect key={`${r}${c}`} x={60 + c * 22} y={50 + r * 25} width="22" height="25" fill="currentColor" opacity={0.08 + (((r * 7 + c * 3) % 5) * 0.07)} />
            ))
          )}
          <path d="M210 125h30m-10-10 10 10-10 10" {...s} strokeLinecap="round" strokeLinejoin="round" />
          <rect x="255" y="50" width="100" height="150" {...s} opacity=".8" />
          <path d="M255 150c20-10 30-40 55-38s30 20 45 18M255 90c25 6 40-8 60 0s28 12 40 8" {...s} strokeWidth={1.5} opacity=".7" />
          <path d="M255 180c30-4 50-24 100-20" {...s} strokeWidth={1.5} opacity=".4" />
          <circle cx="300" cy="125" r="4" fill="currentColor" />
        </svg>
      );
    case "api":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          <rect x="60" y="45" width="280" height="160" rx="10" {...s} opacity=".8" />
          <path d="M60 72h280" {...s} opacity=".4" />
          {[0, 1, 2].map((i) => <circle key={i} cx={76 + i * 12} cy="58" r="3.5" fill="currentColor" opacity=".5" />)}
          <rect x="78" y="88" width="42" height="18" rx="4" fill="currentColor" />
          <text x="86" y="101" fontSize="10" fontWeight="800" fill="#0b0b0b" fontFamily="monospace">POST</text>
          <rect x="128" y="88" width="190" height="18" rx="4" fill="currentColor" opacity=".15" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={90 + (i % 2) * 14} y={122 + i * 16} width={[120, 160, 90, 140][i]} height="6" rx="3" fill="currentColor" opacity={0.2 + i * 0.12} />
          ))}
          <g transform="translate(270 150)">
            <circle r="26" {...s} />
            <path d="M-10 0l6 6 14-14" {...s} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );
  }
}
