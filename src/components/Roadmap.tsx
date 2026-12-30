"use client";

import React from "react";
import PoolLogo, { pools } from "./PoolLogo";
import Lines from "./Lines";
import { useI18n } from "@/i18n/context";

/** Index of the mainnet phase, the one that gets the framed card. */
const MAINNET = 3;
const states = ["done", "next", "next", "later"] as const;

/** Keeps ranges like "2029 – 2036" in order inside right-to-left text. */
function When({ children }: { children: string }) {
  return <bdi dir={/[\u0600-\u06FF]/.test(children) ? "rtl" : "ltr"}>{children}</bdi>;
}

function Points({ items, bright }: { items: string[]; bright?: boolean }) {
  return (
    <ul className={`max-w-2xl space-y-3 text-[15px] leading-relaxed ${bright ? "text-white/80" : "text-white/60"}`}>
      {items.map((p) => (
        <li key={p} className="flex gap-3.5">
          <span aria-hidden="true" className="mt-[0.72em] h-[2px] w-3 shrink-0 rounded-full sol-fill" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Roadmap() {
  const { d } = useI18n();
  const r = d.roadmap;
  const stops = r.stops.map(([what, when], i) => ({ what, when, state: states[i] }));
  return (
    <section id="roadmap" className="relative overflow-hidden border-t border-white/[0.08] py-24 md:py-36" aria-labelledby="roadmap-title">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Lines
            id="roadmap-title"
            className="display text-[length:calc(clamp(2.4rem,5.6vw,4.6rem)*var(--ds))] text-white lg:col-span-8"
            lines={r.title}
          />
          <p className="lede lg:col-span-4" data-reveal="fade">
            {r.lede}
          </p>
        </div>

        {/* Timeline track */}
        <div className="relative mt-16 hidden sm:block" data-reveal="fade">
          <div className="absolute left-0 right-0 top-[7px] h-px bg-white/10" aria-hidden="true" />
          <div className="absolute start-0 top-[7px] h-px w-[50%] sol-fill" data-fill aria-hidden="true" />
          <ol className="relative grid grid-cols-4 gap-4">
            {stops.map((s, i) => (
              <li key={s.when}>
                <span
                  aria-hidden="true"
                  className={`inline-block h-[15px] w-[15px] rounded-full ${
                    s.state === "done"
                      ? "bg-solana-cyan shadow-[0_0_16px_2px_rgba(0,244,253,0.7)]"
                      : s.state === "next"
                        ? "sol-fill shadow-[0_0_24px_4px_rgba(89,34,246,0.8)] ring-4 ring-ink-950"
                        : "border border-white/30 bg-ink-950"
                  }`}
                />
                <p className={`mt-4 text-[13px] ${s.state === "later" ? "text-white/40" : "text-white/60"}`}>{s.what}</p>
                <p className={`display-md mt-1 text-[length:calc(clamp(1rem,2vw,1.5rem)*var(--ds))] ${s.state === "later" ? "text-white/50" : "text-white"}`}>{s.when}</p>
              </li>
            ))}
          </ol>
        </div>

        <ol className="mt-16 sm:mt-20">
          {r.phases.map(([name, when, title, points], i) =>
            i === MAINNET ? (
              <li key={name} className="sol-frame relative my-4 overflow-hidden rounded-[28px] bg-ink-900 p-6 sm:p-10 lg:p-12" data-reveal="fade">
                <div aria-hidden="true" className="aurora -right-[20%] -top-[40%] h-[140%] w-[90%] !opacity-35">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-5">
                    <p className="text-[14px] font-semibold text-white">{name}</p>
                    <h3 className="display mt-5 text-[length:calc(clamp(2.8rem,5.8vw,4.8rem)*var(--ds))] text-white">
                      <When>{when}</When>
                    </h3>
                    <p className="mt-3 text-[19px] font-semibold text-white">{title}</p>
                  </div>
                  <div className="lg:col-span-7">
                    <Points items={points} bright />
                    <ul className="mt-8 grid grid-cols-2 gap-2 xl:grid-cols-4" aria-label={r.poolsAria}>
                      {pools.map((pool) => (
                        <li key={pool} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-ink-950/60 p-3">
                          <PoolLogo pool={pool} />
                          <span className="min-w-0">
                            <span className="block text-[14px] font-semibold leading-tight text-white">{pool}</span>
                            <span className="figure block text-[12px] text-solana-cyan">0.175%</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ) : (
              <li
                key={name}
                className={`grid gap-6 py-10 lg:grid-cols-12 lg:gap-12 lg:px-12 ${i > 0 && i !== MAINNET + 1 ? "border-t border-white/[0.08]" : ""}`}
                data-reveal="fade"
              >
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3 text-[14px]">
                    <span className="text-white/50">{name}</span>
                    {i === 0 && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-solana-cyan" />
                        {r.active}
                      </span>
                    )}
                  </div>
                  <h3 className={`display-md mt-3 text-[length:calc(clamp(1.7rem,3.2vw,2.5rem)*var(--ds))] ${i > MAINNET ? "text-white/75" : "text-white"}`}>
                    <When>{when}</When>
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-[19px] font-semibold text-white">{title}</p>
                  <div className="mt-4">
                    <Points items={points} />
                  </div>
                </div>
              </li>
            ),
          )}
        </ol>
        <p className="mt-4 border-t border-white/[0.08] pt-6 text-[14px] text-white/50 lg:px-12">{r.note}</p>
      </div>
    </section>
  );
}
