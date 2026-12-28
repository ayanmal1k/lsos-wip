"use client";

import React from "react";
import { CalendarClock, Droplets, Equal, Flame, Gift, Lock, Timer } from "lucide-react";
import Lines from "./Lines";
import { useI18n } from "@/i18n/context";

const icons = [Droplets, Timer, Flame, Lock, CalendarClock, Equal, Gift];

export default function Protections() {
  const { d } = useI18n();
  return (
    <section id="protections" className="relative overflow-hidden border-t border-white/[0.08] py-24 md:py-36" aria-labelledby="protections-title">
      <div aria-hidden="true" className="aurora left-[-20%] top-[10%] h-[70%] w-[80%] !opacity-25">
        <i />
        <i />
        <i />
      </div>
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Lines
            id="protections-title"
            className="display text-[length:calc(clamp(2.4rem,5.6vw,4.6rem)*var(--ds))] text-white lg:col-span-8"
            lines={d.protections.title}
          />
          <p className="lede lg:col-span-4" data-reveal="fade">
            {d.protections.lede}
          </p>
        </div>

        <ol className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {d.protections.items.map((p, i) => {
            const Icon = icons[i];
            const lead = i === 0;
            return (
              <li
                key={p.title}
                data-reveal="fade"
                className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[24px] border p-6 transition-colors duration-500 sm:p-7 ${
                  lead
                    ? "sol-frame border-transparent bg-ink-900 sm:col-span-2 lg:col-span-6 lg:row-span-2"
                    : "border-white/[0.08] bg-ink-900/70 hover:border-white/20 lg:col-span-3"
                } ${i === 5 || i === 6 ? "lg:col-span-6" : ""}`}
              >
                {lead && (
                  <div
                    aria-hidden="true"
                    className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-70 blur-[70px]"
                    style={{ background: "radial-gradient(closest-side, rgba(89,34,246,0.8), rgba(0,244,253,0.25) 70%, transparent)" }}
                  />
                )}
                <div className="relative flex items-start justify-between gap-4">
                  <span
                    className={`grid shrink-0 place-items-center rounded-2xl ring-1 ring-white/10 ${
                      lead ? "h-14 w-14 sol-fill" : "h-11 w-11 bg-[linear-gradient(135deg,rgba(0,244,253,0.18),rgba(89,34,246,0.32))]"
                    }`}
                  >
                    <Icon className={lead ? "h-6 w-6 text-white" : "h-5 w-5 text-white"} strokeWidth={1.8} />
                  </span>
                  <span className="figure text-[13px] text-white/35">{String(i + 1).padStart(2, "0")}</span>
                </div>

                <h3
                  className={`relative mt-6 text-white ${
                    lead ? "display-md text-[length:calc(clamp(1.8rem,3vw,2.6rem)*var(--ds))]" : "text-[18px] font-semibold leading-snug"
                  }`}
                >
                  {p.title}
                </h3>
                <p className={`relative mt-3 leading-relaxed text-white/60 ${lead ? "max-w-md text-[16px]" : "text-[14px]"}`}>{p.text}</p>

                <div className="relative mt-auto flex flex-wrap items-center gap-2 pt-6">
                  <span className="rounded-full bg-safe/15 px-3 py-1 text-[12px] font-semibold text-safe">{p.tag}</span>
                  <span className="text-[12px] text-white/35">{i === 0 || i === 5 ? d.protections.both : d.protections.buyers}</span>
                </div>

                {lead && (
                  <div aria-hidden="true" className="relative mt-8 hidden items-center gap-3 text-[13px] text-white/55 sm:flex">
                    <span className="rounded-full border border-white/15 px-3 py-1.5">{d.protections.flow[0]}</span>
                    <span className="h-px flex-1 sol-fill" />
                    <span className="rounded-full border border-white/15 px-3 py-1.5">{d.protections.flow[1]}</span>
                    <span className="h-px flex-1 sol-fill" />
                    <span className="rounded-full bg-white px-3 py-1.5 font-semibold text-black">{d.protections.flow[2]}</span>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
