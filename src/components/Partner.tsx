"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/i18n/context";

export default function Partner() {
  const { d } = useI18n();
  return (
    <section id="partners" className="relative overflow-hidden border-t border-white/[0.08] py-24 md:py-32" aria-labelledby="partner-title">
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <a
          href="https://gemraiders.com"
          target="_blank"
          rel="noopener noreferrer"
          data-reveal="fade"
          className="group sol-frame relative grid gap-10 overflow-hidden rounded-[28px] bg-ink-900 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14"
        >
          <div
            aria-hidden="true"
            className="absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full opacity-60 blur-[90px] transition-opacity duration-700 group-hover:opacity-90"
            style={{ background: "radial-gradient(closest-side, rgba(168,60,255,0.75), rgba(89,34,246,0.35) 60%, transparent)" }}
          />

          {/* Lockup */}
          <div className="relative flex items-center justify-center gap-5 sm:gap-8 lg:order-2 lg:col-span-5">
            <span className="grid h-24 w-24 place-items-center rounded-[26px] border border-white/10 bg-ink-950/80 sm:h-32 sm:w-32">
              <Image src="/lsos-svg-icon-acc.svg" alt="LSOS" width={64} height={64} className="h-12 w-12 sm:h-16 sm:w-16" />
            </span>
            <span aria-hidden="true" className="flex items-center gap-2 text-white/30">
              <span className="h-px w-6 sol-fill sm:w-10" />
              <span className="text-[20px] font-light">×</span>
              <span className="h-px w-6 sol-fill sm:w-10" />
            </span>
            <span className="grid h-24 w-24 place-items-center rounded-[26px] border border-white/10 bg-ink-950/80 transition-transform duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-105 sm:h-32 sm:w-32">
              <Image src="/gemraiders-logo.png" alt="GemRaiders" width={112} height={112} className="h-16 w-16 sm:h-24 sm:w-24" />
            </span>
          </div>

          {/* Copy */}
          <div className="relative lg:order-1 lg:col-span-7">
            <h2 id="partner-title" className="display text-[length:calc(clamp(2.2rem,4.6vw,3.8rem)*var(--ds))] text-white">
              {d.partner.title}
            </h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-white/60">
              {d.partner.text}
            </p>
            <span className="btn-primary mt-8 inline-flex">
              {d.partner.cta}
              <ArrowUpRight className="flip-rtl h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
