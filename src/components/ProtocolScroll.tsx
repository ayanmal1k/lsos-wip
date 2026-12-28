"use client";

import React, { useEffect, useRef, useState } from "react";
import Lines from "./Lines";
import { SceneJito, ScenePools, SceneLocks, SceneSoftcap, SceneTicker } from "./ProtocolScenes";
import { rich, useI18n } from "@/i18n/context";

type Tone = "safe" | "cyan" | undefined;

const scenes: { id: string; Scene: () => React.JSX.Element; tones: Tone[] }[] = [
  { id: "jito", Scene: SceneJito, tones: ["safe", undefined, undefined] },
  { id: "pools", Scene: ScenePools, tones: ["cyan", undefined, undefined] },
  { id: "locks", Scene: SceneLocks, tones: ["safe", "safe", "safe"] },
  { id: "softcap", Scene: SceneSoftcap, tones: ["cyan", undefined, "safe"] },
  { id: "ticker", Scene: SceneTicker, tones: [undefined, "safe", undefined] },
];

export default function ProtocolScroll() {
  const { d } = useI18n();
  const steps = scenes.map((s, i) => ({
    ...s,
    ...d.protocol.steps[i],
    facts: d.protocol.steps[i].facts.map(([k, v], j) => ({ k, v, tone: s.tones[j] })),
  }));
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="protocol" className="relative py-24 md:py-36" aria-labelledby="protocol-title">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <Lines
            id="protocol-title"
            className="display text-[length:calc(clamp(2.4rem,5.6vw,4.6rem)*var(--ds))] text-white lg:col-span-8"
            lines={d.protocol.title}
          />
          <p className="lede max-w-md self-end lg:col-span-4" data-reveal="fade">
            {d.protocol.lede}
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Steps */}
          <div className="min-w-0 lg:col-span-6">
            {steps.map((s, i) => (
              <div
                key={s.id}
                id={s.id === "softcap" ? "softcap" : undefined}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-index={i}
                className={`border-t border-white/[0.08] py-12 transition-opacity duration-500 lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center lg:py-16 ${
                  active === i ? "lg:opacity-100" : "lg:opacity-35"
                }`}
              >
                <p className="text-[14px] font-medium text-solana-cyan">{s.name}</p>
                <h3 className="display-md mt-3 text-[length:calc(clamp(1.7rem,3vw,2.5rem)*var(--ds))] text-white">{s.title}</h3>
                <p className="mt-5 max-w-[36rem] text-[16px] leading-[1.7] text-white/65">{rich(s.body)}</p>
                <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
                  {s.facts.map((f) => (
                    <div key={f.k} className="bg-ink-950 p-4">
                      <dt className="text-[12px] text-white/45">{f.k}</dt>
                      <dd
                        className={`mt-1 text-[15px] font-semibold ${
                          f.tone === "safe" ? "text-safe" : f.tone === "cyan" ? "text-solana-cyan" : "text-white"
                        }`}
                      >
                        {f.v}
                      </dd>
                    </div>
                  ))}
                </dl>
                {/* Mobile scene */}
                <div className="mt-8 lg:hidden">
                  <div className="sol-frame overflow-x-auto overscroll-x-contain rounded-[20px] bg-ink-900 p-3">
                    <div className="min-w-[420px]">
                      <s.Scene />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky scene stage */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-[140px] isolate">
              <div aria-hidden="true" className="pointer-events-none absolute -inset-10 -z-10 rounded-full opacity-60 blur-[90px]" style={{ background: "radial-gradient(closest-side, rgba(89,34,246,0.55), rgba(0,244,253,0.15) 60%, transparent)" }} />
              <div className="sol-frame sol-frame-spin relative aspect-[480/400] overflow-hidden rounded-[24px] bg-ink-900 p-4 shadow-[0_40px_120px_-50px_rgba(89,34,246,0.7)]">
                {steps.map((s, i) => (
                  <div
                    key={s.id}
                    aria-hidden={active !== i}
                    className="absolute inset-4 transition-[opacity,transform,filter] duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      opacity: active === i ? 1 : 0,
                      transform: active === i ? "none" : active > i ? "translateY(-24px) scale(0.98)" : "translateY(24px) scale(0.98)",
                      filter: active === i ? "none" : "blur(6px)",
                    }}
                  >
                    <s.Scene />
                  </div>
                ))}
              </div>
              {/* Progress rail */}
              <ol className="mt-6 grid grid-cols-5 gap-2" aria-label={d.protocol.rail}>
                {steps.map((s, i) => (
                  <li key={s.id}>
                    <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
                      <div
                        className="sol-fill h-full origin-left rtl:origin-right rounded-full transition-transform duration-700"
                        style={{ transform: `scaleX(${i <= active ? 1 : 0})` }}
                      />
                    </div>
                    <span className={`mt-2 block text-[12px] transition-colors ${i === active ? "text-white" : "text-white/40"}`}>
                      {s.name}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
