"use client";

import React, { useEffect, useState } from "react";

/**
 * Animated route diagram: a launch transaction travels a shielded private
 * Jito lane to block 0 and pours into its standalone pool, while sniper bots
 * on the public mempool are cut off at the shield.
 */
export default function HeroDiagram() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAnimate(!mq.matches);
    const on = () => setAnimate(!mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Packet path: launch -> Jito -> through Block 0 -> down into the pool
  const route = "M136 252 H440 V346";
  const mono = "var(--font-mono)";
  const sans = "var(--font-sans)";

  return (
    <figure className="relative w-full" aria-labelledby="route-caption">
      <div className="-mx-5 overflow-x-auto overscroll-x-contain px-5 sm:mx-0 sm:overflow-visible sm:px-0">
        <div className="sol-frame sol-frame-spin relative min-w-[480px] rounded-[26px] bg-ink-900 shadow-[0_40px_120px_-40px_rgba(89,34,246,0.55)] sm:min-w-0">
          <svg
            viewBox="0 0 560 520"
            className="relative h-auto w-full"
            role="img"
            aria-label="Diagram: the launch transaction is sent through a shielded private Jito lane straight to block 0 and into its standalone pool. Sniper bots on the public mempool are cut off at the shield."
          >
            <defs>
              <linearGradient id="hd-sol" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#00f4fd" />
                <stop offset="0.4" stopColor="#0569ff" />
                <stop offset="0.72" stopColor="#5922f6" />
                <stop offset="1" stopColor="#db15f2" />
              </linearGradient>
              <linearGradient id="hd-sol-d" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#00f4fd" />
                <stop offset="0.5" stopColor="#5922f6" />
                <stop offset="1" stopColor="#db15f2" />
              </linearGradient>
              <linearGradient id="hd-shield" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#00f4fd" stopOpacity="0.12" />
                <stop offset="0.55" stopColor="#5922f6" stopOpacity="0.08" />
                <stop offset="1" stopColor="#db15f2" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="hd-capsule" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#00f4fd" stopOpacity="0.22" />
                <stop offset="1" stopColor="#5922f6" stopOpacity="0.28" />
              </linearGradient>
              <linearGradient id="hd-cube-top" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7af9ff" />
                <stop offset="1" stopColor="#0569ff" />
              </linearGradient>
              <linearGradient id="hd-cube-left" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3b2bd6" />
                <stop offset="1" stopColor="#1a1060" />
              </linearGradient>
              <linearGradient id="hd-cube-right" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#b018d6" />
                <stop offset="1" stopColor="#4a0a5c" />
              </linearGradient>
              <linearGradient id="hd-liquid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#5922f6" stopOpacity="0.85" />
                <stop offset="1" stopColor="#db15f2" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="hd-liquid-top" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#00f4fd" />
                <stop offset="1" stopColor="#5922f6" />
              </linearGradient>
              <radialGradient id="hd-packet">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.3" stopColor="#00f4fd" />
                <stop offset="1" stopColor="#00f4fd" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hd-bg" cx="0.75" cy="0.55" r="0.7">
                <stop offset="0" stopColor="#5922f6" stopOpacity="0.28" />
                <stop offset="0.5" stopColor="#0569ff" stopOpacity="0.06" />
                <stop offset="1" stopColor="#0a0b0f" stopOpacity="0" />
              </radialGradient>
              <pattern id="hd-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.035)" />
              </pattern>
              <filter id="hd-glow" x="-20%" y="-50%" width="140%" height="200%">
                <feGaussianBlur stdDeviation="7" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="hd-soft" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="14" />
              </filter>
            </defs>

            <rect x="0" y="0" width="560" height="520" rx="26" fill="url(#hd-grid)" />
            <rect x="0" y="0" width="560" height="520" rx="26" fill="url(#hd-bg)" />

            {/* Public mempool lane */}
            <text x="32" y="50" fill="rgba(255,255,255,0.5)" fontSize="11" letterSpacing="0.08em" fontFamily={mono}>
              PUBLIC MEMPOOL
            </text>
            <path d="M32 74 H528" stroke="rgba(255,93,108,0.28)" strokeWidth="1.5" strokeDasharray="3 6" />
            {[150, 280, 410].map((x, i) => (
              <g key={x}>
                <line x1={x + 46} y1="74" x2={x + 46} y2="94" stroke="rgba(255,93,108,0.4)" strokeDasharray="2 4" />
                <rect x={x} y="94" width="92" height="46" rx="12" fill="#150f14" stroke="rgba(255,93,108,0.4)" />
                <circle cx={x + 17} cy="117" r="4" fill="#ff5d6c" className="bot-scan" style={{ animationDelay: `${i * 0.4}s` }} />
                <text x={x + 30} y="113" fill="rgba(255,255,255,0.8)" fontSize="11" fontFamily={sans}>
                  Sniper bot
                </text>
                <text x={x + 30} y="129" fill="rgba(255,93,108,0.9)" fontSize="10" fontFamily={mono}>
                  no signal
                </text>
                <line x1={x + 46} y1="140" x2={x + 46} y2="176" stroke="rgba(255,93,108,0.45)" strokeDasharray="2 4" />
                <circle cx={x + 46} cy="186" r="9" fill="#1a0f14" stroke="#ff5d6c" strokeOpacity="0.8" />
                <path
                  d={`M${x + 42.5} 182.5 l7 7 M${x + 49.5} 182.5 l-7 7`}
                  stroke="#ff5d6c"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Shielded private lane */}
            <rect x="16" y="196" width="528" height="246" rx="22" fill="url(#hd-shield)" />
            <rect
              x="16"
              y="196"
              width="528"
              height="246"
              rx="22"
              fill="none"
              stroke="url(#hd-sol-d)"
              strokeWidth="1.5"
              strokeDasharray="6 5"
              className={animate ? "lane-flow" : undefined}
            />
            <rect x="32" y="186" width="148" height="20" rx="10" fill="#0a0b0f" stroke="url(#hd-sol)" />
            <text x="106" y="200" textAnchor="middle" fill="#ffffff" fontSize="10" letterSpacing="0.06em" fontFamily={mono}>
              PRIVATE JITO LANE
            </text>

            {/* Beam */}
            <path d={route} fill="none" stroke="url(#hd-sol)" strokeWidth="14" strokeLinejoin="round" opacity="0.35" filter="url(#hd-soft)" />
            <path d={route} fill="none" stroke="url(#hd-sol)" strokeWidth="5" strokeLinejoin="round" opacity="0.35" />
            <path
              d={route}
              fill="none"
              stroke="url(#hd-sol)"
              strokeWidth="2"
              strokeLinejoin="round"
              className={animate ? "lane-flow" : undefined}
            />

            {/* Packets, drawn before Block 0 so they pass behind it */}
            {animate &&
              [0, 1.1, 2.2].map((delay) => (
                <g key={delay}>
                  <circle r="18" fill="url(#hd-packet)" opacity="0.7">
                    <animateMotion dur="3.3s" begin={`${delay}s`} repeatCount="indefinite" path={route} />
                  </circle>
                  <circle r="4" fill="#ffffff">
                    <animateMotion dur="3.3s" begin={`${delay}s`} repeatCount="indefinite" path={route} />
                  </circle>
                </g>
              ))}

            {/* Launch node */}
            <rect x="32" y="226" width="104" height="52" rx="14" fill="#ffffff" />
            <text x="84" y="249" textAnchor="middle" fill="#050507" fontSize="13" fontWeight="700" fontFamily={sans}>
              Your launch
            </text>
            <text x="84" y="266" textAnchor="middle" fill="rgba(5,5,7,0.6)" fontSize="10" fontFamily={mono}>
              signed tx
            </text>

            {/* Jito capsule */}
            <rect x="172" y="226" width="186" height="52" rx="26" fill="#0b0d16" />
            <rect x="172" y="226" width="186" height="52" rx="26" fill="url(#hd-capsule)" stroke="url(#hd-sol)" strokeWidth="1.5" />
            <g transform="translate(192 240)">
              <path d="M12 0 L23 6 V18 L12 24 L1 18 V6 Z" fill="none" stroke="url(#hd-sol)" strokeWidth="1.6" />
              <path d="M12 7 L17 10 V15 L12 18 L7 15 V10 Z" fill="url(#hd-sol)" />
            </g>
            <text x="226" y="249" fill="#ffffff" fontSize="13" fontWeight="600" fontFamily={sans}>
              Private Jito bundle
            </text>
            <text x="226" y="266" fill="#7af9ff" fontSize="10" fontFamily={mono}>
              validator-direct
            </text>

            {/* Block 0 as an isometric cube */}
            <g filter="url(#hd-glow)">
              <path d="M440 214 L472 232 L440 250 L408 232 Z" fill="url(#hd-cube-top)" />
              <path d="M408 232 L440 250 L440 290 L408 272 Z" fill="url(#hd-cube-left)" />
              <path d="M440 250 L472 232 L472 272 L440 290 Z" fill="url(#hd-cube-right)" />
            </g>
            <path d="M440 214 L472 232 L440 250 L408 232 Z" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="0.8" />
            <text x="440" y="236" textAnchor="middle" fill="#050507" fontSize="12" fontWeight="800" fontFamily={mono}>
              0
            </text>
            <text x="454" y="312" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily={sans}>
              Block 0
            </text>
            <text x="454" y="327" fill="rgba(255,255,255,0.55)" fontSize="10" fontFamily={mono}>
              lands first
            </text>

            {/* Standalone pool: liquid cylinder */}
            <ellipse cx="440" cy="420" rx="74" ry="10" fill="#5922f6" opacity="0.35" filter="url(#hd-soft)" />
            <path d="M378 352 V404 A62 15 0 0 0 502 404 V352" fill="url(#hd-liquid)" />
            <path d="M378 352 V404 A62 15 0 0 0 502 404 V352" fill="none" stroke="rgba(255,255,255,0.18)" />
            <ellipse cx="440" cy="352" rx="62" ry="15" fill="url(#hd-liquid-top)" opacity="0.9" />
            <ellipse cx="440" cy="352" rx="62" ry="15" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8" />
            {animate && (
              <ellipse cx="440" cy="352" rx="20" ry="5" fill="none" stroke="#ffffff" strokeOpacity="0.8">
                <animate attributeName="rx" values="6;58" dur="1.1s" repeatCount="indefinite" />
                <animate attributeName="ry" values="1.5;14" dur="1.1s" repeatCount="indefinite" />
                <animate attributeName="stroke-opacity" values="0.9;0" dur="1.1s" repeatCount="indefinite" />
              </ellipse>
            )}
            <text x="440" y="392" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily={mono}>
              0.175%
            </text>

            <text x="356" y="358" textAnchor="end" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily={sans}>
              Standalone pool
            </text>
            <text x="356" y="375" textAnchor="end" fill="rgba(255,255,255,0.55)" fontSize="10" fontFamily={mono}>
              swap fee · MM volume bot
            </text>
            <g transform="translate(262 386)">
              <rect width="94" height="18" rx="9" fill="rgba(62,232,166,0.12)" stroke="rgba(62,232,166,0.35)" />
              <path d="M9 9.5v-2a2.5 2.5 0 0 1 5 0v2" stroke="#3ee8a6" strokeWidth="1.3" fill="none" />
              <rect x="7.5" y="9" width="8" height="5.5" rx="1.2" fill="#3ee8a6" />
              <text x="21" y="12.8" fill="#3ee8a6" fontSize="9.5" fontFamily={mono}>
                70% LP locked
              </text>
            </g>

            {/* Readout */}
            <g fontFamily={sans}>
              <rect x="16" y="458" width="258" height="46" rx="14" fill="#0f1016" stroke="rgba(255,255,255,0.08)" />
              <text x="34" y="486" fill="rgba(255,255,255,0.55)" fontSize="11">Snipers filled</text>
              <text x="256" y="490" textAnchor="end" fill="url(#hd-sol)" fontSize="24" fontWeight="700" fontFamily={mono}>0</text>
              <rect x="286" y="458" width="258" height="46" rx="14" fill="#0f1016" stroke="rgba(255,255,255,0.08)" />
              <text x="304" y="486" fill="rgba(255,255,255,0.55)" fontSize="11">Mempool exposure</text>
              <text x="526" y="490" textAnchor="end" fill="#3ee8a6" fontSize="18" fontWeight="700" fontFamily={mono}>none</text>
            </g>
          </svg>
        </div>
      </div>
      <figcaption id="route-caption" className="mt-3 text-[13px] text-white/45">
        How a launch on LSOS reaches the chain. Diagram of the planned protocol route.
      </figcaption>
    </figure>
  );
}
