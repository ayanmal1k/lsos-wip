"use client";

import React, { useId } from "react";
import { chainLogos } from "./ChainLogos";
import { useI18n } from "@/i18n/context";
import { Mirror, T, Upright } from "./SvgText";

/** One SVG scene per protection, drawn in the same 480x400 frame. */

const frame = { viewBox: "0 0 480 400", className: "h-auto w-full", style: { direction: "ltr" as const } };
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
  const { d } = useI18n();
  const s = d.scenes.jito;
  return (
    <svg {...frame} role="img" aria-label={s.aria}>
      <Defs ids={ids} />
      <rect width="480" height="400" fill={ids.url(ids.grid)} />
      <Mirror w={480}>

      {/* Typical launch */}
      <T x="24" y="34" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>{d.common.typical}</T>
      <rect x="24" y="46" width="432" height="128" rx="18" fill="rgba(255,93,108,0.06)" stroke="rgba(255,93,108,0.3)" />
      <rect x="44" y="110" width="74" height="36" rx="10" fill="#fff" />
      <T max={66} x="81" y="133" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700" fontFamily={sans}>{s.launch}</T>
      <line x1="118" y1="128" x2="436" y2="128" stroke="rgba(255,255,255,0.28)" strokeDasharray="3 5" />
      {[170, 250, 330].map((x) => (
        <g key={x}>
          <rect x={x} y="64" width="58" height="28" rx="8" fill="#1e1117" stroke="#ff5d6c" strokeOpacity="0.7" />
          <T max={50} x={x + 29} y="82" textAnchor="middle" fill="#ff5d6c" fontSize="10" fontWeight="700" fontFamily={mono}>{s.bot}</T>
          <path d={`M${x + 29} 92 V120`} stroke="#ff5d6c" strokeWidth="1.5" />
          <path d={`M${x + 24} 114 L${x + 29} 121 L${x + 34} 114`} fill="none" stroke="#ff5d6c" strokeWidth="1.5" />
          <circle cx={x + 29} cy="128" r="4" fill="#ff5d6c" filter={ids.url(ids.glow)} />
        </g>
      ))}
      <T max={400} x="44" y="162" fill="#ff5d6c" fontSize="11" fontFamily={mono}>{s.bad}</T>

      {/* LSOS */}
      <T x="24" y="210" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>{s.on}</T>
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
      <T max={66} x="81" y="307" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700" fontFamily={sans}>{s.launch}</T>
      <rect x="146" y="276" width="176" height="52" rx="26" fill="#0b0d16" />
      <rect x="146" y="276" width="176" height="52" rx="26" fill="rgba(89,34,246,0.22)" stroke={ids.url(ids.h)} strokeWidth="1.5" />
      <T max={150} x="234" y="300" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="600" fontFamily={sans}>{d.route.bundle}</T>
      <T max={150} x="234" y="316" textAnchor="middle" fill="#7af9ff" fontSize="10" fontFamily={mono}>{d.route.direct}</T>
      <g filter={ids.url(ids.glow)}>
        <path d="M396 270 L424 286 L396 302 L368 286 Z" fill="#00f4fd" />
        <path d="M368 286 L396 302 L396 336 L368 320 Z" fill="#3b2bd6" />
        <path d="M396 302 L424 286 L424 320 L396 336 Z" fill="#b018d6" />
      </g>
      <T x="396" y="290" textAnchor="middle" fill="#000" fontSize="11" fontWeight="800" fontFamily={mono}>0</T>
      <T max={400} x="44" y="356" fill="#3ee8a6" fontSize="11" fontFamily={mono}>{s.good}</T>
      </Mirror>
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
  const { d } = useI18n();
  const s = d.scenes.pools;
  return (
    <svg {...frame} role="img" aria-label={s.aria}>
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
      <Mirror w={480}>
      {poolHues.map((p, i) => {
        const x = 24 + (i % 2) * 222;
        const y = 20 + Math.floor(i / 2) * 146;
        const cx = x + 168;
        const Logo = chainLogos[p.name as keyof typeof chainLogos];
        return (
          <g key={p.name}>
            <rect x={x} y={y} width="210" height="134" rx="18" fill="#0d0e15" stroke="rgba(255,255,255,0.09)" />
            {p.name === "SOL" && <circle cx={x + 32} cy={y + 32} r="14" fill="#000" />}
            <Upright cx={x + 32}>
              <Logo x={p.name === "SOL" ? x + 23 : x + 18} y={p.name === "SOL" ? y + 23 : y + 18} size={p.name === "SOL" ? 18 : 28} />
            </Upright>
            <T x={x + 54} y={y + 30} fill="#fff" fontSize="15" fontWeight="700" fontFamily={sans}>{p.name}</T>
            <T max={80} x={x + 54} y={y + 45} fill="rgba(255,255,255,0.5)" fontSize="10.5" fontFamily={sans}>{s.dedicated}</T>
            <T x={x + 18} y={y + 92} fill="#fff" fontSize="24" fontWeight="700" fontFamily={mono}>0.175%</T>
            <T max={118} x={x + 18} y={y + 114} fill="rgba(255,255,255,0.5)" fontSize="10.5" fontFamily={sans}>{d.route.poolSub}</T>
            {/* cylinder */}
            <ellipse cx={cx} cy={y + 112} rx="30" ry="6" fill={p.a} opacity="0.45" filter={ids.url(ids.soft)} />
            <path d={`M${cx - 26} ${y + 46} V${y + 98} A26 7 0 0 0 ${cx + 26} ${y + 98} V${y + 46}`} fill={`url(#${ids.h}p${i})`} />
            <ellipse cx={cx} cy={y + 46} rx="26" ry="7" fill={p.top} opacity="0.9" />
            <ellipse cx={cx} cy={y + 46} rx="26" ry="7" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="0.8" />
            <path d={`M${cx - 26} ${y + 70} A26 7 0 0 0 ${cx + 26} ${y + 70}`} fill="none" stroke="#fff" strokeOpacity="0.25" />
          </g>
        );
      })}

      <T x="24" y="334" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>{s.typicalFee}</T>
      <T x="456" y="334" textAnchor="end" fill="#ff5d6c" fontSize="12" fontFamily={mono}>1.00%+</T>
      <rect x="24" y="344" width="432" height="10" rx="5" fill="rgba(255,93,108,0.3)" />
      <T x="24" y="382" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>LSOS</T>
      <rect x="66" y="374" width="76" height="10" rx="5" fill={ids.url(ids.h)} filter={ids.url(ids.glow)} />
      <T x="154" y="383" fill="#7af9ff" fontSize="12" fontFamily={mono}>0.175%</T>
      </Mirror>
    </svg>
  );
}

/* ─────────────────────────── 3. Locks ─────────────────────────── */
export function SceneLocks() {
  const ids = useIds();
  const { d } = useI18n();
  const s = d.scenes.locks;
  const R = 62;
  const C = 2 * Math.PI * R;
  return (
    <svg {...frame} role="img" aria-label={s.aria}>
      <Defs ids={ids} />
      <rect width="480" height="400" fill={ids.url(ids.grid)} />
      <Mirror w={480}>

      {/* Donut */}
      <T x="24" y="34" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>{s.raised}</T>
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
      <T x="106" y="136" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800" fontFamily={sans}>70%</T>
      <T max={96} x="106" y="154" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10" fontFamily={sans}>{s.forever}</T>

      <g fontFamily={sans}>
        <rect x="200" y="70" width="12" height="12" rx="3" fill={ids.url(ids.d)} />
        <T max={240} x="222" y="80" fill="#fff" fontSize="13" fontWeight="700">{s.lp}</T>
        <T max={240} x="222" y="97" fill="rgba(255,255,255,0.55)" fontSize="11">{s.lpSub}</T>
        <rect x="200" y="124" width="12" height="12" rx="3" fill="rgba(255,255,255,0.25)" />
        <T max={240} x="222" y="134" fill="#fff" fontSize="13" fontWeight="700">{s.team}</T>
        <T max={240} x="222" y="151" fill="rgba(255,255,255,0.55)" fontSize="11">{s.teamSub}</T>
      </g>

      {/* Vesting area */}
      <T x="24" y="238" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>{s.vesting}</T>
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
      <T max={366} x="78" y="353" fill="#fff" fontSize="13" fontWeight="700" fontFamily={sans}>{s.fee}</T>
      <T max={366} x="78" y="371" fill="rgba(255,255,255,0.6)" fontSize="11" fontFamily={sans}>{s.feeSub}</T>
      </Mirror>
    </svg>
  );
}

/* ─────────────────────────── 4. Softcap ─────────────────────────── */
export function SceneSoftcap() {
  const ids = useIds();
  const { d } = useI18n();
  const s = d.scenes.softcap;
  const W = 432;
  const day = (d: number) => 24 + (d / 60) * W;
  const d7 = day(7);
  return (
    <svg {...frame} role="img" aria-label={s.aria}>
      <Defs ids={ids} />
      <rect width="480" height="400" fill={ids.url(ids.grid)} />
      <Mirror w={480}>
      <T x="24" y="34" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>{s.length}</T>

      <rect x="24" y="52" width={W} height="44" rx="14" fill={ids.url(ids.h)} opacity="0.9" />
      <T max={330} x="116" y="79" fill="#050507" fontSize="13" fontWeight="700" fontFamily={sans}>{s.every}</T>
      {[0, 30, 60].map((n, i) => (
        <g key={n}>
          <line x1={day(n)} y1="104" x2={day(n)} y2="112" stroke="rgba(255,255,255,0.35)" />
          <T
            x={day(n)}
            y="128"
            textAnchor={n === 0 ? "start" : n === 60 ? "end" : "middle"}
            fill="rgba(255,255,255,0.45)"
            fontSize="10"
            fontFamily={mono}
          >
            {s.ticks[i]}
          </T>
        </g>
      ))}

      {/* Day 7 gate */}
      <line x1={d7} y1="44" x2={d7} y2="160" stroke="#fff" strokeWidth="2" filter={ids.url(ids.glow)} />
      <rect x={d7 - 30} y="160" width="60" height="26" rx="13" fill="#fff" />
      <T max={50} x={d7} y="178" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700" fontFamily={mono}>{s.day7}</T>
      <T max={330} x={d7 + 40} y="178" fill="rgba(255,255,255,0.75)" fontSize="12" fontFamily={sans}>{s.check}</T>

      {/* Branches */}
      <path d={`M${d7} 186 C ${d7} 210, 128 200, 128 226`} fill="none" stroke="#3ee8a6" strokeWidth="1.8" />
      <path d={`M${d7} 186 C ${d7} 214, 352 196, 352 226`} fill="none" stroke="#ff5d6c" strokeWidth="1.8" />

      <rect x="24" y="226" width="208" height="150" rx="18" fill="rgba(62,232,166,0.07)" stroke="rgba(62,232,166,0.45)" />
      <circle cx="56" cy="262" r="14" fill="rgba(62,232,166,0.15)" />
      <Upright cx={56}>
        <path d="M49 262 l5 5 l9 -10" stroke="#3ee8a6" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Upright>
      <T max={142} x="80" y="267" fill="#3ee8a6" fontSize="11.5" fontWeight="700" fontFamily={mono}>{s.met}</T>
      <T max={172} x="44" y="310" fill="#fff" fontSize="15" fontWeight="700" fontFamily={sans}>{s.continues}</T>
      <T max={172} x="44" y="332" fill="rgba(255,255,255,0.6)" fontSize="11.5" fontFamily={sans}>{s.toEnd}</T>

      <rect x="248" y="226" width="208" height="150" rx="18" fill="rgba(255,93,108,0.07)" stroke="rgba(255,93,108,0.45)" />
      <circle cx="280" cy="262" r="14" fill="rgba(255,93,108,0.15)" />
      <path d="M274 256 l12 12 M286 256 l-12 12" stroke="#ff5d6c" strokeWidth="2.2" strokeLinecap="round" />
      <T max={142} x="304" y="267" fill="#ff5d6c" fontSize="11.5" fontWeight="700" fontFamily={mono}>{s.missed}</T>
      <T max={172} x="268" y="310" fill="#fff" fontSize="15" fontWeight="700" fontFamily={sans}>{s.fails}</T>
      <T max={172} x="268" y="332" fill="rgba(255,255,255,0.6)" fontSize="11.5" fontFamily={sans}>{s.refund[0]}</T>
      <T max={172} x="268" y="350" fill="rgba(255,255,255,0.6)" fontSize="11.5" fontFamily={sans}>{s.refund[1]}</T>
      </Mirror>
    </svg>
  );
}

/* ─────────────────────────── 5. Ticker ─────────────────────────── */
export function SceneTicker() {
  const ids = useIds();
  const { d } = useI18n();
  const s = d.scenes.ticker;
  return (
    <svg {...frame} role="img" aria-label={s.aria}>
      <Defs ids={ids} />
      <rect width="480" height="400" fill={ids.url(ids.grid)} />
      <Mirror w={480}>

      {/* Registry vault */}
      <circle cx="240" cy="132" r="110" fill={ids.url(ids.v)} opacity="0.22" filter={ids.url(ids.soft)} />
      <rect x="40" y="34" width="400" height="168" rx="22" fill="#0c0d14" stroke={ids.url(ids.d)} strokeWidth="1.5" />
      <T x="64" y="66" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily={sans}>{s.registry}</T>
      <g transform="translate(384 48)">
        <path d="M16 0 L30 6 V16 C30 25 24 31 16 34 C8 31 2 25 2 16 V6 Z" fill={ids.url(ids.d)} />
        <Upright cx={16}>
          <path d="M10 17 l4 4 l8 -9" stroke="#050507" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Upright>
      </g>
      <rect x="64" y="96" width="352" height="82" rx="16" fill="rgba(62,232,166,0.08)" stroke="rgba(62,232,166,0.45)" />
      <T x="86" y="134" fill="#fff" fontSize="26" fontWeight="800" fontFamily={mono}>$GEM</T>
      <T max={226} x="86" y="160" fill="rgba(255,255,255,0.6)" fontSize="11" fontFamily={sans}>{s.first}</T>
      <rect x="326" y="124" width="72" height="24" rx="12" fill="rgba(62,232,166,0.18)" />
      <T max={60} x="362" y="140" textAnchor="middle" fill="#3ee8a6" fontSize="11" fontWeight="700" fontFamily={mono}>{s.locked}</T>

      {/* Copycat bouncing off */}
      <path d="M240 290 C 240 250, 240 236, 240 214" stroke="#ff5d6c" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <circle cx="240" cy="210" r="8" fill="#1a0f14" stroke="#ff5d6c" />
      <path d="M236.5 206.5 l7 7 M243.5 206.5 l-7 7" stroke="#ff5d6c" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="64" y="236" width="352" height="64" rx="16" fill="rgba(255,93,108,0.07)" stroke="rgba(255,93,108,0.45)" strokeDasharray="5 4" />
      <T x="86" y="266" fill="rgba(255,255,255,0.4)" fontSize="22" fontWeight="800" fontFamily={mono} textDecoration="line-through">$GEM</T>
      <T max={210} x="86" y="287" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily={sans}>{s.copy}</T>
      <T max={90} x="398" y="273" textAnchor="end" fill="#ff5d6c" fontSize="11" fontWeight="700" fontFamily={mono}>{s.rejected}</T>

      {/* Terminal output */}
      <rect x="40" y="318" width="400" height="48" rx="12" fill="#07080c" stroke="rgba(255,255,255,0.08)" />
      <circle cx="58" cy="342" r="3" fill="#ff5d6c" />
      <T x="70" y="346" fill="#7af9ff" fontSize="12" fontFamily={mono}>ERR_DUPLICATE_TICKER_COLLISION</T>
      <T x="440" y="388" textAnchor="end" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily={sans}>{s.example}</T>
      </Mirror>
    </svg>
  );
}
