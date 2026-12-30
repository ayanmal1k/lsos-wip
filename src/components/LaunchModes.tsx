"use client";

import React from "react";
import Lines from "./Lines";
import PoolLogo, { pools } from "./PoolLogo";
import { useI18n } from "@/i18n/context";

interface ModeProps {
  mode: { name: string; text: string; steps: string[][]; facts: string[][] };
  framed?: boolean;
  children: React.ReactNode;
}

function Mode({ mode, framed, children }: ModeProps) {
  return (
    <article
      data-reveal="fade"
      className={`flex flex-col rounded-[28px] bg-ink-900 p-6 sm:p-9 ${framed ? "sol-frame relative" : "border border-white/[0.08]"}`}
    >
      <h3 className="display-md text-[length:calc(clamp(1.7rem,3vw,2.4rem)*var(--ds))] text-white">{mode.name}</h3>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/60 lg:min-h-[4.9em]">{mode.text}</p>

      <div className="mt-7 flex h-[104px] flex-col justify-center rounded-[20px] bg-white/[0.04] px-5">{children}</div>

      <ol className="mt-8 flex-1">
        {mode.steps.map(([title, text], i) => (
          <li key={title} className="relative flex gap-4 pb-7 last:pb-0">
            {i < mode.steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 start-[15px] top-8 w-px bg-white/10" />}
            <span className="figure relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-[13px] text-white">{i + 1}</span>
            <div className="pt-1">
              <p className="text-[16px] font-semibold text-white">{title}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-white/55">{text}</p>
            </div>
          </li>
        ))}
      </ol>

      <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-6">
        {mode.facts.map(([k, v]) => (
          <div key={k} className="flex flex-col justify-between gap-1.5">
            <dt className="text-[13px] leading-snug text-white/50">{k}</dt>
            <dd className="display-md text-[length:calc(clamp(1.2rem,2vw,1.6rem)*var(--ds))] text-white">{v}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

/** Presale and fair launch side by side, step by step. */
export default function LaunchModes() {
  const { d } = useI18n();
  const m = d.modes;
  return (
    <section id="launch-types" className="relative border-t border-white/[0.08] py-24 md:py-36" aria-labelledby="modes-title">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Lines
            id="modes-title"
            className="display text-[length:calc(clamp(2.4rem,5.6vw,4.6rem)*var(--ds))] text-white lg:col-span-7"
            lines={m.title}
          />
          <p className="lede lg:col-span-5" data-reveal="fade">
            {m.lede}
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <Mode mode={m.presale} framed>
            <div className="flex items-baseline justify-between gap-3 text-[13px]">
              <span className="text-solana-cyan">{m.presale.day7}</span>
              <span className="text-white/55">{m.presale.visual}</span>
            </div>
            {/* 60-day bar with the softcap check at day 7 */}
            <div className="relative mt-3.5 h-3 rounded-full bg-white/10" aria-hidden="true">
              <div className="absolute inset-0 rounded-full opacity-60 sol-fill" data-fill />
              <span className="absolute inset-y-[-5px] w-[3px] rounded-full bg-white shadow-[0_0_14px_3px_rgba(0,244,253,0.8)]" style={{ insetInlineStart: `${(7 / 60) * 100}%` }} />
            </div>
          </Mode>

          <Mode mode={m.fair}>
            <p className="text-[13px] text-white/55">{m.fair.visual}</p>
            <ul className="mt-3 flex items-center justify-between gap-2">
              {pools.map((pool) => (
                <li key={pool} className="flex items-center gap-2 text-[14px] font-medium text-white">
                  <PoolLogo pool={pool} size={28} />
                  <span className="sr-only sm:not-sr-only">{pool}</span>
                </li>
              ))}
            </ul>
          </Mode>
        </div>
        <p className="mt-6 text-[14px] text-white/50">{m.note}</p>
      </div>
    </section>
  );
}
