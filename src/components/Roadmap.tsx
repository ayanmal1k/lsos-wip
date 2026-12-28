"use client";

import React from "react";
import { Building2, Droplets, Flame, FlaskConical, Globe2, Lock, Network, ShieldCheck, Users, Wallet, Zap } from "lucide-react";
import { chainLogos } from "./ChainLogos";
import Lines from "./Lines";
import { useI18n } from "@/i18n/context";

const pools = ["SOL", "USDC", "Base", "BNB Chain"] as const;

const launchIcons = [Droplets, Flame, FlaskConical, Zap, Lock, Users, Building2];
const visionIcons = [Network, Wallet, Globe2];
const states = ["done", "next", "later"] as const;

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
        <div className="relative mt-16" data-reveal="fade">
          <div className="absolute left-0 right-0 top-[7px] h-px bg-white/10" aria-hidden="true" />
          <div className="absolute start-0 top-[7px] h-px w-[50%] sol-fill" data-fill aria-hidden="true" />
          <ol className="relative grid grid-cols-3 gap-4">
            {stops.map((s, i) => (
              <li key={s.when} className={i === 1 ? "text-center" : i === 2 ? "text-end" : ""}>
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

        {/* Phase 01 */}
        <article className="sol-frame relative mt-14 overflow-hidden rounded-[28px] bg-ink-900 p-6 sm:p-10 lg:p-12" data-reveal="fade">
          <div aria-hidden="true" className="aurora -right-[20%] -top-[40%] h-[140%] w-[90%] !opacity-35">
            <i />
            <i />
            <i />
          </div>
          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3 text-[14px]">
                <span className="font-semibold text-white">{r.p1}</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-solana-cyan" />
                  {r.active}
                </span>
              </div>
              <h3 className="display mt-6 text-[length:calc(clamp(2.6rem,5.4vw,4.4rem)*var(--ds))] text-white">{d.common.window}</h3>
              <p className="mt-3 text-[19px] font-semibold text-white">{r.p1Title}</p>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/60">
                {r.p1Text}
              </p>
              <ul className="mt-8 grid grid-cols-2 gap-2" aria-label={r.poolsAria}>
                {pools.map((pool) => {
                  const Logo = chainLogos[pool];
                  return (
                    <li key={pool} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-ink-950/60 p-3">
                      {pool === "SOL" ? (
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-black ring-1 ring-white/10">
                          <Logo size={16} />
                        </span>
                      ) : (
                        <Logo size={32} />
                      )}
                      <span className="min-w-0">
                        <span className="block text-[14px] font-semibold leading-tight text-white">{pool}</span>
                        <span className="figure block text-[12px] text-solana-cyan">0.175%</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <ul className="grid gap-px overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:col-span-7">
              {r.launch.map(([title, text], i) => {
                const Icon = launchIcons[i];
                return (
                <li key={title} className={`bg-ink-900/95 p-5 ${i === r.launch.length - 1 ? "sm:col-span-2" : ""}`}>
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,rgba(0,244,253,0.18),rgba(89,34,246,0.3))] ring-1 ring-white/10">
                    <Icon className="h-[18px] w-[18px] text-white" strokeWidth={1.8} />
                  </span>
                  <p className="mt-4 text-[15px] font-semibold text-white">{title}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/55">{text}</p>
                </li>
                );
              })}
            </ul>
          </div>
        </article>

        {/* Phase 02 */}
        <article className="mt-4 grid gap-8 rounded-[28px] border border-dashed border-white/15 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12" data-reveal="fade">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3 text-[14px]">
              <span className="font-semibold text-white/80">{r.p2}</span>
              <span className="rounded-full border border-white/15 px-3 py-1 text-[12px] text-white/55">{r.vision}</span>
            </div>
            <h3 className="display-md mt-6 text-[length:calc(clamp(1.8rem,3.4vw,2.6rem)*var(--ds))] text-white/85">{r.p2When}</h3>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/50">
              {r.p2Text}
            </p>
          </div>
          <ul className="space-y-3 lg:col-span-7">
            {r.visionItems.map((v, i) => {
              const Icon = visionIcons[i];
              return (
              <li key={v} className="flex items-start gap-4 rounded-2xl border border-white/[0.06] p-4 text-[15px] text-white/65">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-white/40" strokeWidth={1.8} />
                {v}
              </li>
              );
            })}
            <li className="flex items-center gap-2 pt-2 text-[13px] text-white/35">
              <ShieldCheck className="h-4 w-4" />
              {r.unscheduled}
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
