import React, { useId } from "react";
import { chainLogos } from "./ChainLogos";

/** One SVG scene per protection, drawn in the same 480x400 frame. */

const frame = { viewBox: "0 0 480 400", className: "h-auto w-full" };
const mono = "var(--font-mono)";
const sans = "var(--font-sans)";

/** Per-instance ids so duplicated scenes (mobile + desktop) never collide. */
function useIds() {
  const b = useId().replace(/:/g, "");
  return {
    h: b + "h",
    d: b + "d",
    v: b + "v",
    area: b + "a",
    glow: b + "g",
    soft: b + "s",
    grid: b + "p",
    url: (k: string) => `url(#${k})`,
  };
}

function Defs({ ids }: { ids: ReturnType<typeof useIds> }) {
  return (
    <defs>
      <linearGradient id={ids.h} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#00f4fd" />
        <stop offset="0.4" stopColor="#0569ff" />
        <stop offset="0.72" stopColor="#5922f6" />
        <stop offset="1" stopColor="#db15f2" />
      </linearGradient>
      <linearGradient id={ids.d} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#00f4fd" />
        <stop offset="0.5" stopColor="#5922f6" />
        <stop offset="1" stopColor="#db15f2" />
      </linearGradient>
      <linearGradient id={ids.v} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5922f6" />
        <stop offset="1" stopColor="#db15f2" stopOpacity="0.4" />
      </linearGradient>
      <linearGradient id={ids.area} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5922f6" stopOpacity="0.55" />
        <stop offset="1" stopColor="#00f4fd" stopOpacity="0" />
      </linearGradient>
      <filter id={ids.glow} x="-30%" y="-60%" width="160%" height="220%">
        <feGaussianBlur stdDeviation="6" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id={ids.soft} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="16" />
      </filter>
      <pattern id={ids.grid} width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M16 0H0V16" fill="none" stroke="rgba(255,255,255,0.04)" />
      </pattern>
    </defs>
  );
}

/* ─────────────────────────── 1. Jito ─────────────────────────── */
export function SceneJito() {
  const ids = useIds();
  return (
    <svg {...frame} role="img" aria-label="Public mempool versus private Jito bundle">
      <Defs ids={ids} />
      <rect width="480" height="400" fill={ids.url(ids.grid)} />

      {/* Typical launch */}
      <text x="24" y="34" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>Typical launch</text>
      <rect x="24" y="46" width="432" height="128" rx="18" fill="rgba(255,93,108,0.06)" stroke="rgba(255,93,108,0.3)" />
      <rect x="44" y="110" width="74" height="36" rx="10" fill="#fff" />
      <text x="81" y="133" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700" fontFamily={sans}>Launch</text>
      <line x1="118" y1="128" x2="436" y2="128" stroke="rgba(255,255,255,0.28)" strokeDasharray="3 5" />
      {[170, 250, 330].map((x) => (
        <g key={x}>
          <rect x={x} y="64" width="58" height="28" rx="8" fill="#1e1117" stroke="#ff5d6c" strokeOpacity="0.7" />
          <text x={x + 29} y="82" textAnchor="middle" fill="#ff5d6c" fontSize="10" fontWeight="700" fontFamily={mono}>BOT</text>
          <path d={`M${x + 29} 92 V120`} stroke="#ff5d6c" strokeWidth="1.5" />
          <path d={`M${x + 24} 114 L${x + 29} 121 L${x + 34} 114`} fill="none" stroke="#ff5d6c" strokeWidth="1.5" />
          <circle cx={x + 29} cy="128" r="4" fill="#ff5d6c" filter={ids.url(ids.glow)} />
        </g>
      ))}
      <text x="44" y="162" fill="#ff5d6c" fontSize="11" fontFamily={mono}>3 bots buy ahead in block 0</text>

      {/* LSOS */}
      <text x="24" y="210" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>On LSOS</text>
      <rect x="24" y="222" width="432" height="152" rx="18" fill="rgba(5,105,255,0.06)" stroke={ids.url(ids.d)} strokeOpacity="0.8" />
      {/* bots bouncing off the shield */}
      {[190, 270, 350].map((x) => (
        <g key={x} opacity="0.75">
          <path d={`M${x + 18} 196 V214`} stroke="#ff5d6c" strokeWidth="1.2" strokeDasharray="2 3" />
          <circle cx={x + 18} cy="222" r="7" fill="#1a0f14" stroke="#ff5d6c" />
          <path d={`M${x + 15} 219 l6 6 M${x + 21} 219 l-6 6`} stroke="#ff5d6c" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      ))}
      {/* beam */}
      <path d="M118 302 H440" stroke={ids.url(ids.h)} strokeWidth="16" opacity="0.4" filter={ids.url(ids.soft)} />
      <path d="M118 302 H440" stroke={ids.url(ids.h)} strokeWidth="3" />
      <path d="M118 302 H440" stroke="#fff" strokeOpacity="0.8" strokeWidth="1" strokeDasharray="2 14" className="lane-flow" />
      <rect x="44" y="284" width="74" height="36" rx="10" fill="#fff" />
      <text x="81" y="307" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700" fontFamily={sans}>Launch</text>
      <rect x="146" y="276" width="176" height="52" rx="26" fill="#0b0d16" />
      <rect x="146" y="276" width="176" height="52" rx="26" fill="rgba(89,34,246,0.22)" stroke={ids.url(ids.h)} strokeWidth="1.5" />
      <text x="234" y="300" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="600" fontFamily={sans}>Private Jito bundle</text>
      <text x="234" y="316" textAnchor="middle" fill="#7af9ff" fontSize="10" fontFamily={mono}>validator-direct</text>
      <g filter={ids.url(ids.glow)}>
        <path d="M396 270 L424 286 L396 302 L368 286 Z" fill="#00f4fd" />
        <path d="M368 286 L396 302 L396 336 L368 320 Z" fill="#3b2bd6" />
        <path d="M396 302 L424 286 L424 320 L396 336 Z" fill="#b018d6" />
      </g>
      <text x="396" y="290" textAnchor="middle" fill="#000" fontSize="11" fontWeight="800" fontFamily={mono}>0</text>
      <text x="44" y="356" fill="#3ee8a6" fontSize="11" fontFamily={mono}>mempool bypassed · 0 bots filled</text>
    </svg>
  );
}

/* ─────────────────────────── 2. Pools ─────────────────────────── */
const poolHues = [
  { name: "SOL", top: "#00f4fd", a: "#5922f6", b: "#db15f2" },
  { name: "USDC", top: "#7af9ff", a: "#0569ff", b: "#00f4fd" },
  { name: "Base", top: "#5aa0ff", a: "#0569ff", b: "#5922f6" },
  { name: "BNB Chain", top: "#f08bff", a: "#db15f2", b: "#5922f6" },
];

export function ScenePools() {
  const ids = useIds();
  return (
    <svg {...frame} role="img" aria-label="Four dedicated liquidity pools, SOL, USDC, Base and BNB Chain, each with a 0.175% fee and an MM volume bot">
      <Defs ids={ids} />
      <defs>
        {poolHues.map((p, i) => (
          <linearGradient key={p.name} id={`${ids.h}p${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.a} stopOpacity="0.95" />
            <stop offset="1" stopColor={p.b} stopOpacity="0.35" />
          </linearGradient>
        ))}
      </defs>
      <rect width="480" height="400" fill={ids.url(ids.grid)} />
      {poolHues.map((p, i) => {
        const x = 24 + (i % 2) * 222;
        const y = 20 + Math.floor(i / 2) * 146;
        const cx = x + 168;
        const Logo = chainLogos[p.name as keyof typeof chainLogos];
        return (
          <g key={p.name}>
            <rect x={x} y={y} width="210" height="134" rx="18" fill="#0d0e15" stroke="rgba(255,255,255,0.09)" />
            {p.name === "SOL" && <circle cx={x + 32} cy={y + 32} r="14" fill="#000" />}
            <Logo x={p.name === "SOL" ? x + 23 : x + 18} y={p.name === "SOL" ? y + 23 : y + 18} size={p.name === "SOL" ? 18 : 28} />
            <text x={x + 54} y={y + 30} fill="#fff" fontSize="15" fontWeight="700" fontFamily={sans}>{p.name}</text>
            <text x={x + 54} y={y + 45} fill="rgba(255,255,255,0.5)" fontSize="10.5" fontFamily={sans}>dedicated pool</text>
            <text x={x + 18} y={y + 92} fill="#fff" fontSize="24" fontWeight="700" fontFamily={mono}>0.175%</text>
            <text x={x + 18} y={y + 114} fill="rgba(255,255,255,0.5)" fontSize="10.5" fontFamily={sans}>swap fee · MM volume bot</text>
            {/* cylinder */}
            <ellipse cx={cx} cy={y + 112} rx="30" ry="6" fill={p.a} opacity="0.45" filter={ids.url(ids.soft)} />
            <path d={`M${cx - 26} ${y + 46} V${y + 98} A26 7 0 0 0 ${cx + 26} ${y + 98} V${y + 46}`} fill={`url(#${ids.h}p${i})`} />
            <ellipse cx={cx} cy={y + 46} rx="26" ry="7" fill={p.top} opacity="0.9" />
            <ellipse cx={cx} cy={y + 46} rx="26" ry="7" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="0.8" />
            <path d={`M${cx - 26} ${y + 70} A26 7 0 0 0 ${cx + 26} ${y + 70}`} fill="none" stroke="#fff" strokeOpacity="0.25" />
          </g>
        );
      })}

      <text x="24" y="334" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>Typical launchpad fee</text>
      <text x="456" y="334" textAnchor="end" fill="#ff5d6c" fontSize="12" fontFamily={mono}>1.00%+</text>
      <rect x="24" y="344" width="432" height="10" rx="5" fill="rgba(255,93,108,0.3)" />
      <text x="24" y="382" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>LSOS</text>
      <rect x="66" y="374" width="76" height="10" rx="5" fill={ids.url(ids.h)} filter={ids.url(ids.glow)} />
      <text x="154" y="383" fill="#7af9ff" fontSize="12" fontFamily={mono}>0.175%</text>
    </svg>
  );
}

/* ─────────────────────────── 3. Locks ─────────────────────────── */
export function SceneLocks() {
  const ids = useIds();
  const R = 62;
  const C = 2 * Math.PI * R;
  return (
    <svg {...frame} role="img" aria-label="Raised liquidity: 70% locked forever, 30% team allocation released on linear Streamflow vesting. Protocol fee tokens locked for one year.">
      <Defs ids={ids} />
      <rect width="480" height="400" fill={ids.url(ids.grid)} />

      {/* Donut */}
      <text x="24" y="34" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>Raised liquidity</text>
      <circle cx="106" cy="132" r="78" fill={ids.url(ids.v)} opacity="0.25" filter={ids.url(ids.soft)} />
      <circle cx="106" cy="132" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="20" />
      <circle
        cx="106"
        cy="132"
        r={R}
        fill="none"
        stroke={ids.url(ids.d)}
        strokeWidth="20"
        strokeDasharray={`${C * 0.7 - 3} ${C}`}
        transform="rotate(-90 106 132)"
      />
      <text x="106" y="136" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800" fontFamily={sans}>70%</text>
      <text x="106" y="154" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10" fontFamily={sans}>locked forever</text>

      <g fontFamily={sans}>
        <rect x="200" y="70" width="12" height="12" rx="3" fill={ids.url(ids.d)} />
        <text x="222" y="80" fill="#fff" fontSize="13" fontWeight="700">70% LP locked forever</text>
        <text x="222" y="97" fill="rgba(255,255,255,0.55)" fontSize="11">at pool creation, by contract</text>
        <rect x="200" y="124" width="12" height="12" rx="3" fill="rgba(255,255,255,0.25)" />
        <text x="222" y="134" fill="#fff" fontSize="13" fontWeight="700">30% team allocation</text>
        <text x="222" y="151" fill="rgba(255,255,255,0.55)" fontSize="11">linear vesting on Streamflow</text>
      </g>

      {/* Vesting area */}
      <text x="24" y="238" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>Team unlock over time</text>
      <path d="M24 312 L456 246 V312 Z" fill={ids.url(ids.area)} />
      <path d="M24 312 L456 246" stroke={ids.url(ids.h)} strokeWidth="2.5" fill="none" filter={ids.url(ids.glow)} />
      {[0.25, 0.5, 0.75].map((t) => (
        <line key={t} x1={24 + 432 * t} y1={312 - 66 * t} x2={24 + 432 * t} y2="312" stroke="rgba(255,255,255,0.12)" strokeDasharray="2 3" />
      ))}
      <line x1="24" y1="312" x2="456" y2="312" stroke="rgba(255,255,255,0.15)" />
      <circle cx="456" cy="246" r="4" fill="#fff" />

      {/* Fee lock */}
      <rect x="24" y="330" width="432" height="54" rx="14" fill="rgba(62,232,166,0.07)" stroke="rgba(62,232,166,0.4)" />
      <path d="M46 354v-5a6 6 0 0 1 12 0v5" stroke="#3ee8a6" strokeWidth="2" fill="none" />
      <rect x="42" y="353" width="20" height="15" rx="3" fill="#3ee8a6" />
      <text x="78" y="353" fill="#fff" fontSize="13" fontWeight="700" fontFamily={sans}>LSOS fee tokens: locked 1 full year</text>
      <text x="78" y="371" fill="rgba(255,255,255,0.6)" fontSize="11" fontFamily={sans}>1.5% fair launch / 7% presale, on Streamflow</text>
    </svg>
  );
}

/* ─────────────────────────── 4. Softcap ─────────────────────────── */
export function SceneSoftcap() {
  const ids = useIds();
  const W = 432;
  const day = (d: number) => 24 + (d / 60) * W;
  const d7 = day(7);
  return (
    <svg {...frame} role="img" aria-label="Presale timeline: softcap is checked on day 7. If it is not reached, the presale fails and refunds unlock immediately. Every presale runs for up to 60 days.">
      <Defs ids={ids} />
      <rect width="480" height="400" fill={ids.url(ids.grid)} />
      <text x="24" y="34" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>Presale length</text>

      <rect x="24" y="52" width={W} height="44" rx="14" fill={ids.url(ids.h)} opacity="0.9" />
      <text x="116" y="79" fill="#050507" fontSize="13" fontWeight="700" fontFamily={sans}>Every project: up to 60 days</text>
      {[0, 30, 60].map((d) => (
        <g key={d}>
          <line x1={day(d)} y1="104" x2={day(d)} y2="112" stroke="rgba(255,255,255,0.35)" />
          <text
            x={day(d)}
            y="128"
            textAnchor={d === 0 ? "start" : d === 60 ? "end" : "middle"}
            fill="rgba(255,255,255,0.45)"
            fontSize="10"
            fontFamily={mono}
          >
            {d === 0 ? "start" : `day ${d}`}
          </text>
        </g>
      ))}

      {/* Day 7 gate */}
      <line x1={d7} y1="44" x2={d7} y2="160" stroke="#fff" strokeWidth="2" filter={ids.url(ids.glow)} />
      <rect x={d7 - 30} y="160" width="60" height="26" rx="13" fill="#fff" />
      <text x={d7} y="178" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700" fontFamily={mono}>DAY 7</text>
      <text x={d7 + 40} y="178" fill="rgba(255,255,255,0.75)" fontSize="12" fontFamily={sans}>Softcap check, every presale</text>

      {/* Branches */}
      <path d={`M${d7} 186 C ${d7} 210, 128 200, 128 226`} fill="none" stroke="#3ee8a6" strokeWidth="1.8" />
      <path d={`M${d7} 186 C ${d7} 214, 352 196, 352 226`} fill="none" stroke="#ff5d6c" strokeWidth="1.8" />

      <rect x="24" y="226" width="208" height="150" rx="18" fill="rgba(62,232,166,0.07)" stroke="rgba(62,232,166,0.45)" />
      <circle cx="56" cy="262" r="14" fill="rgba(62,232,166,0.15)" />
      <path d="M49 262 l5 5 l9 -10" stroke="#3ee8a6" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="80" y="267" fill="#3ee8a6" fontSize="11.5" fontWeight="700" fontFamily={mono}>SOFTCAP MET</text>
      <text x="44" y="310" fill="#fff" fontSize="15" fontWeight="700" fontFamily={sans}>Presale continues</text>
      <text x="44" y="332" fill="rgba(255,255,255,0.6)" fontSize="11.5" fontFamily={sans}>to its set end date</text>

      <rect x="248" y="226" width="208" height="150" rx="18" fill="rgba(255,93,108,0.07)" stroke="rgba(255,93,108,0.45)" />
      <circle cx="280" cy="262" r="14" fill="rgba(255,93,108,0.15)" />
      <path d="M274 256 l12 12 M286 256 l-12 12" stroke="#ff5d6c" strokeWidth="2.2" strokeLinecap="round" />
      <text x="304" y="267" fill="#ff5d6c" fontSize="11.5" fontWeight="700" fontFamily={mono}>SOFTCAP MISSED</text>
      <text x="268" y="310" fill="#fff" fontSize="15" fontWeight="700" fontFamily={sans}>Presale fails</text>
      <text x="268" y="332" fill="rgba(255,255,255,0.6)" fontSize="11.5" fontFamily={sans}>refund button unlocks</text>
      <text x="268" y="350" fill="rgba(255,255,255,0.6)" fontSize="11.5" fontFamily={sans}>immediately, non-custodial</text>
    </svg>
  );
}

/* ─────────────────────────── 5. Ticker ─────────────────────────── */
export function SceneTicker() {
  const ids = useIds();
  return (
    <svg {...frame} role="img" aria-label="Ticker registry: the first verified registration is locked, a later clone with the same ticker is rejected with ERR_DUPLICATE_TICKER_COLLISION.">
      <Defs ids={ids} />
      <rect width="480" height="400" fill={ids.url(ids.grid)} />

      {/* Registry vault */}
      <circle cx="240" cy="132" r="110" fill={ids.url(ids.v)} opacity="0.22" filter={ids.url(ids.soft)} />
      <rect x="40" y="34" width="400" height="168" rx="22" fill="#0c0d14" stroke={ids.url(ids.d)} strokeWidth="1.5" />
      <text x="64" y="66" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>PDA namespace registry</text>
      <g transform="translate(384 48)">
        <path d="M16 0 L30 6 V16 C30 25 24 31 16 34 C8 31 2 25 2 16 V6 Z" fill={ids.url(ids.d)} />
        <path d="M10 17 l4 4 l8 -9" stroke="#050507" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x="64" y="96" width="352" height="82" rx="16" fill="rgba(62,232,166,0.08)" stroke="rgba(62,232,166,0.45)" />
      <text x="86" y="134" fill="#fff" fontSize="26" fontWeight="800" fontFamily={mono}>$GEM</text>
      <text x="86" y="160" fill="rgba(255,255,255,0.6)" fontSize="11" fontFamily={sans}>Registered first · verified community</text>
      <rect x="326" y="124" width="72" height="24" rx="12" fill="rgba(62,232,166,0.18)" />
      <text x="362" y="140" textAnchor="middle" fill="#3ee8a6" fontSize="11" fontWeight="700" fontFamily={mono}>LOCKED</text>

      {/* Copycat bouncing off */}
      <path d="M240 290 C 240 250, 240 236, 240 214" stroke="#ff5d6c" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <circle cx="240" cy="210" r="8" fill="#1a0f14" stroke="#ff5d6c" />
      <path d="M236.5 206.5 l7 7 M243.5 206.5 l-7 7" stroke="#ff5d6c" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="64" y="236" width="352" height="64" rx="16" fill="rgba(255,93,108,0.07)" stroke="rgba(255,93,108,0.45)" strokeDasharray="5 4" />
      <text x="86" y="266" fill="rgba(255,255,255,0.4)" fontSize="22" fontWeight="800" fontFamily={mono} textDecoration="line-through">$GEM</text>
      <text x="86" y="287" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily={sans}>Copycat deploy attempt</text>
      <text x="398" y="273" textAnchor="end" fill="#ff5d6c" fontSize="11" fontWeight="700" fontFamily={mono}>REJECTED</text>

      {/* Terminal output */}
      <rect x="40" y="318" width="400" height="48" rx="12" fill="#07080c" stroke="rgba(255,255,255,0.08)" />
      <circle cx="58" cy="342" r="3" fill="#ff5d6c" />
      <text x="70" y="346" fill="#7af9ff" fontSize="12" fontFamily={mono}>ERR_DUPLICATE_TICKER_COLLISION</text>
      <text x="440" y="388" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily={sans}>Example ticker for illustration</text>
    </svg>
  );
}
