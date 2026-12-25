import type { ProjectArt as Art } from "@/data/portfolio";

/** Illustrated previews used when no project screenshot is configured. */
export default function ProjectArt({ art, label }: { art: Art; label?: string }) {
  const s = { stroke: "currentColor", fill: "none", strokeWidth: 2 } as const;
  const common = "h-full w-full text-white transition-transform duration-700 ease-out group-hover:scale-[1.04]";

  switch (art) {
    case "object-editor":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          <defs>
            <radialGradient id="editor-halo">
              <stop stopColor="#9685ff" stopOpacity=".3" />
              <stop offset="1" stopColor="#7565ef" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Color wheel and pointer from selective-object-editor/images/readme/mark.svg. */}
          <g transform={label ? "translate(200 103)" : "translate(200 125)"}>
            <circle r="115" fill="url(#editor-halo)" />
            <g transform="scale(2.45) translate(-41 -40)">
              <path d="M15 26v-7q0-4 4-4h7m21 0h7q4 0 4 4v7M15 47v7q0 4 4 4h7"
                fill="none" stroke="white" strokeLinecap="round" strokeWidth="3" />
              <circle cx="36.5" cy="36.5" r="15.5" fill="#9685ff" />
              <path d="M21 36.5a15.5 15.5 0 0 1 15.5-15.5v15.5L25.54 47.46A15.45 15.45 0 0 1 21 36.5Z" fill="#4fdbc6" />
              <path d="M36.5 21A15.5 15.5 0 0 1 52 36.5H36.5Z" fill="#ffd466" />
              <path d="M39 38l10.5 27 4-9L63 66l5-5-9.5-9.5 9-4Z" fill="white" stroke="#1a2138" strokeWidth="3.2" strokeLinejoin="round" />
            </g>
          </g>
          {label && (
            <text x="200" y="215" textAnchor="middle" className="font-display" fill="currentColor"
              fontWeight="700" fontSize="27" letterSpacing="-.8">{label}</text>
          )}
        </svg>
      );
    case "phone-server":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          <defs>
            <radialGradient id="phone-halo">
              <stop stopColor="#5d7fff" stopOpacity=".32" />
              <stop offset="1" stopColor="#214ae8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="phone-cloud" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#91baff" />
              <stop offset="1" stopColor="#365bfc" />
            </linearGradient>
          </defs>
          <g transform={label ? "translate(200 102)" : "translate(200 125)"}>
            <circle r="115" fill="url(#phone-halo)" />
            <g fill="none" stroke="#e1eaff" strokeWidth="3.5" strokeLinecap="round">
              <rect x="-41" y="-73" width="82" height="146" rx="15" />
              <path d="M-9-63h18M-12 63h24" />
            </g>
            {/* Cloud mark from the project's landing page, with a terminal prompt. */}
            <path transform="translate(-66 -66) scale(5.5)" fill="url(#phone-cloud)"
              d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
            <path d="M-19-8l13 13-13 13M3 18h18" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {label && (
            <text x="200" y="215" textAnchor="middle" className="font-display" fill="currentColor"
              fontWeight="700" fontSize="27" letterSpacing="-.8">{label}</text>
          )}
        </svg>
      );
    case "swap":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          <defs>
            <radialGradient id="swap-halo">
              <stop stopColor="#36cb92" stopOpacity=".26" />
              <stop offset="1" stopColor="#1f6f54" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="swap-house" x1="0" y1="0" x2=".8" y2="1">
              <stop stopColor="#98f4cb" />
              <stop offset="1" stopColor="#32be8c" />
            </linearGradient>
          </defs>
          <g transform={label ? "translate(200 102)" : "translate(200 125)"}
            fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle r="115" fill="url(#swap-halo)" />
            <path d="M-74-10 0-70 74-10M-58-21v70q0 15 15 15h86q15 0 15-15v-70"
              stroke="url(#swap-house)" strokeWidth="10" />
            <path d="M-28-6h56L14-20M28-6 14 8" stroke="#fffdf9" strokeWidth="8" />
            <path d="M28 26h-56l14 14M-28 26l14-14" stroke="#ffab70" strokeWidth="8" />
          </g>
          {label && (
            <text x="200" y="215" textAnchor="middle" className="font-display" fill="currentColor"
              fontWeight="700" fontSize="27" letterSpacing="-.8">{label}</text>
          )}
        </svg>
      );
    case "tutor":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          <defs>
            <radialGradient id="orbit-halo">
              <stop stopColor="#51d7c4" stopOpacity=".27" />
              <stop offset="1" stopColor="#245663" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Orbit mark adapted from ai_tutor_chatbot/docs/orbit.svg. */}
          <g transform={label ? "translate(200 104)" : "translate(200 125)"}>
            <circle r="116" fill="url(#orbit-halo)" />
            <g fill="none" stroke="#84ecd3" strokeWidth="3" transform="scale(3.4)">
              <circle r="14" />
              <ellipse rx="24" ry="7" transform="rotate(-35)" />
              <circle cx="15" cy="-16" r="2" fill="#84ecd3" />
            </g>
          </g>
          {label && (
            <text x="200" y="215" textAnchor="middle" className="font-display" fill="currentColor"
              fontWeight="700" fontSize="27" letterSpacing="-.8">{label}</text>
          )}
        </svg>
      );
    case "detect":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          <defs>
            <radialGradient id="waste-halo">
              <stop stopColor="#16be84" stopOpacity=".21" />
              <stop offset="1" stopColor="#16be84" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g transform={label ? "translate(200 110)" : "translate(200 133)"}>
            <circle cy="-8" r="115" fill="url(#waste-halo)" />
            <path d="M-70-54v-10q0-14 14-14h10 M46-78h10q14 0 14 14v10 M70 38v10q0 14-14 14H46 M-46 62h-10q-14 0-14-14V38"
              fill="none" stroke="#e6fff5" strokeWidth="3.5" strokeLinecap="round" />
            {["#85f5bd", "#40dca3", "#17b88b"].map((fill, i) => (
              <g key={fill} transform={`rotate(${i * 120})`}>
                <path d="M-25-36l12-21q3-5 9-5h13q5 0 8 5l15 26 10-6-5 30-28-11 9-5L1-52l-12 24Z" fill={fill} />
                <path d="M-25-36l12-21q3-5 9-5h1l6 13-14 21Z" fill="#003b32" opacity=".32" />
              </g>
            ))}
          </g>
          {label && (
            <text x="200" y="215" textAnchor="middle" className="font-display" fill="currentColor"
              fontWeight="700" fontSize="27" letterSpacing="-.8">{label}</text>
          )}
        </svg>
      );
    case "wave":
      return (
        <svg viewBox="0 0 400 250" className={common} aria-hidden="true">
          <defs>
            <radialGradient id="itantra-halo">
              <stop stopColor="#88f6a3" stopOpacity=".2" />
              <stop offset="1" stopColor="#46bc73" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* iTantra waveform from offline-multilingual-transceiver/site/media/mark.svg. */}
          <g transform={label ? "translate(200 103)" : "translate(200 125)"}>
            <circle r="115" fill="url(#itantra-halo)" />
            <path d="M4 21v6m8-13v20m8-27v34m8-26v18m8-22v26m8-17v8"
              transform="scale(3.6) translate(-24 -24)" fill="none" stroke="#88f6a3"
              strokeWidth="4.3" strokeLinecap="round" />
          </g>
          {label && (
            <text x="200" y="215" textAnchor="middle" className="font-display" fill="currentColor"
              fontWeight="700" fontSize="27" letterSpacing="-.8">{label}</text>
          )}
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
