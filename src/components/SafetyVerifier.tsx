"use client";

import React, { useId, useState } from "react";
import { Check, X } from "lucide-react";
import Lines from "./Lines";
import { useI18n } from "@/i18n/context";

const R = 128;
const C = 2 * Math.PI * R;
const GAP = 10; // px of circumference between segments
const SEG = C / 6 - GAP;

export default function SafetyVerifier() {
  const { d, locale } = useI18n();
  const checks = d.safety.checks;
  const [mode, setMode] = useState<"lsos" | "legacy">("lsos");
  const [hover, setHover] = useState<number | null>(null);
  const isLsos = mode === "lsos";
  const gid = useId().replace(/:/g, "") + "dial";

  return (
    <section id="safety" className="relative overflow-hidden border-t border-white/[0.08] py-24 md:py-36" aria-labelledby="safety-title">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Lines
            id="safety-title"
            className="display text-[length:calc(clamp(2.4rem,5.6vw,4.6rem)*var(--ds))] text-white lg:col-span-7"
            lines={d.safety.title}
          />
          <p className="lede lg:col-span-5" data-reveal="fade">
            {d.safety.lede}
          </p>
        </div>

        <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* Dial */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[140px]" data-reveal="fade">
              <div className="relative mx-auto aspect-square w-full max-w-[400px]">
                {/* glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-[8%] rounded-full blur-[60px] transition-[background] duration-700"
                  style={{
                    background: isLsos
                      ? "radial-gradient(closest-side, rgba(89,34,246,0.55), rgba(0,244,253,0.18) 70%, transparent)"
                      : "radial-gradient(closest-side, rgba(255,93,108,0.45), transparent 75%)",
                  }}
                />
                {/* scan sweep */}
                <div
                  aria-hidden="true"
                  className="dial-sweep absolute inset-[14%] rounded-full"
                  style={{
                    background: `conic-gradient(from 0deg, transparent 0deg 290deg, ${
                      isLsos ? "rgba(0,244,253,0.28)" : "rgba(255,93,108,0.3)"
                    } 360deg)`,
                  }}
                />
                <svg viewBox="0 0 320 320" className="relative h-full w-full" role="img" aria-label={isLsos ? d.safety.ariaProtected : d.safety.ariaExposed}>
                  <defs>
                    <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="40" y1="40" x2="280" y2="280">
                      <stop offset="0" stopColor="#00f4fd" />
                      <stop offset="0.45" stopColor="#0569ff" />
                      <stop offset="0.75" stopColor="#5922f6" />
                      <stop offset="1" stopColor="#db15f2" />
                    </linearGradient>
                  </defs>
                  <circle cx="160" cy="160" r={R + 22} fill="none" stroke="rgba(255,255,255,0.06)" />
                  <circle cx="160" cy="160" r={R - 22} fill="none" stroke="rgba(255,255,255,0.06)" />
                  {checks.map((c, i) => {
                    const active = hover === null || hover === i;
                    return (
                      <circle
                        key={c.label}
                        cx="160"
                        cy="160"
                        r={R}
                        fill="none"
                        stroke={isLsos ? `url(#${gid})` : "#ff5d6c"}
                        strokeWidth={hover === i ? 26 : 18}
                        strokeLinecap="round"
                        strokeDasharray={`${SEG - 18} ${C}`}
                        transform={`rotate(${-90 + (i * 360) / checks.length + (GAP + 18) / 2 / (C / 360)} 160 160)`}
                        style={{
                          opacity: active ? 1 : 0.28,
                          transition: "opacity .4s, stroke-width .4s cubic-bezier(.16,1,.3,1), stroke .6s",
                        }}
                      />
                    );
                  })}
                  <text x="160" y="160" textAnchor="middle" fill="#fff" fontSize="68" fontWeight="800" style={{ fontFamily: "var(--font-display)", fontStretch: "125%" }}>
                    {hover === null ? "6/6" : `${hover + 1}/6`}
                  </text>
                  <text
                    x="160"
                    y="192"
                    textAnchor="middle"
                    fill={isLsos ? "#3ee8a6" : "#ff5d6c"}
                    fontSize={locale === "en" || locale === "es" ? 13 : 16}
                    fontWeight="600"
                    letterSpacing={locale === "en" || locale === "es" ? "0.08em" : undefined}
                    style={{ fontFamily: locale === "en" || locale === "es" ? "var(--font-mono)" : "var(--font-sans)" }}
                  >
                    {hover === null ? (isLsos ? d.safety.protected : d.safety.exposed) : checks[hover].label.toUpperCase()}
                  </text>
                </svg>
              </div>

              {/* Switch */}
              <div className="mt-10 flex flex-col items-center gap-4">
                <div role="tablist" aria-label={d.safety.type} className="relative grid w-full max-w-[360px] grid-cols-2 rounded-full border border-white/15 bg-ink-900 p-1.5">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-1.5 start-1.5 w-[calc(50%-6px)] rounded-full transition-[transform,background] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      transform: isLsos ? "none" : "translateX(calc(100% * var(--dir)))",
                      background: isLsos ? "linear-gradient(100deg,#00f4fd,#5922f6 60%,#db15f2)" : "#ff5d6c",
                    }}
                  />
                  {(["lsos", "legacy"] as const).map((m) => (
                    <button
                      key={m}
                      role="tab"
                      aria-selected={mode === m}
                      aria-controls="safety-panel"
                      onClick={() => setMode(m)}
                      className={`relative z-10 rounded-full px-5 py-3 text-[15px] font-semibold transition-colors duration-300 ${
                        mode === m ? (m === "lsos" ? "text-white" : "text-black") : "text-white/65 hover:text-white"
                      }`}
                    >
                      {m === "lsos" ? d.safety.lsos : d.common.typical}
                    </button>
                  ))}
                </div>
                <p className="text-center text-[13px] text-white/45">
                  {isLsos ? d.safety.noteLsos : d.safety.noteTypical}
                </p>
              </div>
            </div>
          </div>

          {/* Questions */}
          <ol id="safety-panel" role="tabpanel" className="border-t border-white/[0.08] lg:col-span-7" onMouseLeave={() => setHover(null)}>
            {checks.map((c, i) => (
              <li
                key={c.label}
                onMouseEnter={() => setHover(i)}
                className={`group grid grid-cols-[auto_1fr] gap-x-5 border-b border-white/[0.08] py-7 transition-opacity duration-300 sm:gap-x-7 ${
                  hover !== null && hover !== i ? "lg:opacity-45" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-2.5 w-8 rounded-full transition-[background,width] duration-500 group-hover:w-12"
                  style={{ background: isLsos ? "linear-gradient(var(--to-end),#00f4fd,#5922f6,#db15f2)" : "#ff5d6c" }}
                />
                <div>
                  <p className="text-[13px] text-white/45">{c.label}</p>
                  <h3 className="display-md mt-1.5 text-[length:calc(clamp(1.3rem,2.2vw,1.75rem)*var(--ds))] text-white">{c.q}</h3>
                  <div
                    key={mode}
                    className="mt-3 flex items-start gap-3 motion-safe:animate-[rowIn_0.5s_cubic-bezier(0.16,1,0.3,1)_both]"
                    style={{ animationDelay: `${i * 45}ms` }}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        isLsos ? "bg-safe/15 text-safe" : "bg-risk/15 text-risk"
                      }`}
                    >
                      {isLsos ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <X className="h-3.5 w-3.5" strokeWidth={3} />}
                    </span>
                    <p className="max-w-[40rem] text-[15px] leading-relaxed text-white/75">{isLsos ? c.lsos : c.typical}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
