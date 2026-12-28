"use client";

import React from "react";
import { Check, Minus, X } from "lucide-react";
import Lines from "./Lines";
import { useI18n } from "@/i18n/context";

type Tone = "bad" | "meh" | "none";

/** Verdict per row for [Pump.fun, traditional]; the copy lives in the dictionaries. */
const tones: [Tone, Tone][] = [
  ["bad", "bad"],
  ["bad", "meh"],
  ["bad", "meh"],
  ["bad", "meh"],
  ["meh", "meh"],
  ["none", "none"],
  ["bad", "bad"],
  ["meh", "meh"],
];

function Mark({ tone }: { tone: Tone }) {
  const { d } = useI18n();
  if (tone === "bad") return <X className="mt-0.5 h-4 w-4 shrink-0 text-risk" strokeWidth={3} aria-label={d.compare.weak} />;
  if (tone === "meh") return <Minus className="mt-0.5 h-4 w-4 shrink-0 text-white/35" strokeWidth={3} aria-label={d.compare.partial} />;
  return <Minus className="mt-0.5 h-4 w-4 shrink-0 text-white/20" aria-hidden="true" />;
}

const cols = "lg:grid-cols-[1.05fr_1.35fr_1fr_1fr]";

export default function ComparisonMatrix() {
  const { d } = useI18n();
  const cell = (text: string, tone: Tone) => ({ text: tone === "none" ? d.compare.na : text, tone });
  const rows = d.compare.rows.map(([feature, lsos, pump, trad], i) => ({
    feature,
    lsos,
    pump: cell(pump, tones[i][0]),
    trad: cell(trad, tones[i][1]),
  }));
  return (
    <section className="relative overflow-hidden py-24 md:py-36" aria-labelledby="compare-title">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Lines
            id="compare-title"
            className="display text-[length:calc(clamp(2.4rem,5.6vw,4.6rem)*var(--ds))] text-white lg:col-span-8"
            lines={d.compare.title}
          />
          <p className="lede lg:col-span-4" data-reveal="fade">
            {d.compare.lede}
          </p>
        </div>

        {/* Desktop: grid table with a raised LSOS column */}
        <div
          role="table"
          aria-label={d.compare.aria}
          className={`relative mt-16 hidden lg:grid ${cols}`}
          data-reveal="fade"
        >
          <div
            aria-hidden="true"
            className="sol-frame pointer-events-none relative col-start-2 -my-4 rounded-[24px] bg-ink-900 shadow-[0_50px_140px_-50px_rgba(89,34,246,0.85)]"
            style={{ gridRow: `1 / span ${rows.length + 1}` }}
          >
            <div className="absolute inset-x-0 top-0 h-40 rounded-t-[24px] bg-[radial-gradient(120%_100%_at_50%_0%,rgba(89,34,246,0.35),transparent_70%)]" />
          </div>

          <div role="row" className="contents">
            <div role="columnheader" className="col-start-1 row-start-1 px-6 pb-6 pt-2 text-[13px] text-white/45">
              {d.compare.head}
            </div>
            <div role="columnheader" className="relative col-start-2 row-start-1 px-7 pb-6 pt-2">
              <span className="flex items-center gap-3">
                <span className="font-lsos text-[22px] tracking-[0.12em] text-white">LSOS</span>
                <span className="rounded-full bg-safe/15 px-2.5 py-0.5 text-[12px] font-semibold text-safe">{d.compare.score}</span>
              </span>
            </div>
            <div role="columnheader" className="col-start-3 row-start-1 px-6 pb-6 pt-2 text-[16px] font-semibold text-white/70">
              Pump.fun
            </div>
            <div role="columnheader" className="col-start-4 row-start-1 px-6 pb-6 pt-2 text-[16px] font-semibold text-white/70">
              {d.compare.trad}
            </div>
          </div>

          {rows.map((r, i) => {
            const rowStart = { gridRowStart: i + 2 };
            const line = "border-t border-white/[0.08]";
            return (
              <div role="row" className="contents" key={r.feature}>
                <div role="rowheader" style={rowStart} className={`col-start-1 ${line} px-6 py-6 text-[16px] font-semibold text-white`}>
                  {r.feature}
                </div>
                <div role="cell" style={rowStart} className="relative col-start-2 border-t border-white/[0.06] px-7 py-6 text-[16px] text-white">
                  <span className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-safe/15">
                      <Check className="h-3 w-3 text-safe" strokeWidth={3.5} />
                    </span>
                    {r.lsos}
                  </span>
                </div>
                {[r.pump, r.trad].map((c, j) => (
                  <div role="cell" key={j} style={rowStart} className={`${j === 0 ? "col-start-3" : "col-start-4"} ${line} px-6 py-6 text-[15px] text-white/55`}>
                    <span className="flex items-start gap-2.5">
                      <Mark tone={c.tone} />
                      {c.tone === "none" ? <span className="text-white/30">{c.text}</span> : c.text}
                    </span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Mobile and tablet: one card per feature */}
        <ul className="mt-12 space-y-3 lg:hidden">
          {rows.map((r) => (
            <li key={r.feature} className="rounded-[20px] border border-white/[0.08] bg-ink-900 p-5" data-reveal="fade">
              <p className="text-[13px] text-white/45">{r.feature}</p>
              <div className="sol-frame mt-3 rounded-2xl bg-[linear-gradient(135deg,rgba(89,34,246,0.22),rgba(0,244,253,0.06))] p-4">
                <p className="font-lsos text-[13px] tracking-[0.12em] text-white/70">LSOS</p>
                <p className="mt-1.5 flex items-start gap-2.5 text-[16px] font-medium text-white">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-safe" strokeWidth={3} />
                  {r.lsos}
                </p>
              </div>
              <dl className="mt-4 grid gap-3 text-[14px] sm:grid-cols-2">
                {(
                  [
                    ["Pump.fun", r.pump],
                    [d.compare.trad, r.trad],
                  ] as const
                ).map(([name, c]) => (
                  <div key={name}>
                    <dt className="text-[12px] text-white/40">{name}</dt>
                    <dd className="mt-1 flex items-start gap-2 text-white/60">
                      <Mark tone={c.tone} />
                      {c.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
