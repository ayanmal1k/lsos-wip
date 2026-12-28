"use client";

import React, { useState } from "react";
import { ArrowUpRight, Mail, Plus } from "lucide-react";
import Lines from "./Lines";
import { rich, useI18n } from "@/i18n/context";

export default function FAQ() {
  const { d } = useI18n();
  const faqs = d.faq.items;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden border-t border-white/[0.08] py-24 md:py-36" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[140px]">
            <Lines
              id="faq-title"
              className="display text-[length:calc(clamp(2.4rem,4vw,3.4rem)*var(--ds))] text-white"
              lines={d.faq.title}
            />
            <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-white/60" data-reveal="fade">
              {d.faq.lede}
            </p>

            <div className="sol-frame relative mt-10 overflow-hidden rounded-[22px] bg-ink-900 p-6" data-reveal="fade">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-60 blur-[50px]"
                style={{ background: "radial-gradient(closest-side, rgba(89,34,246,0.8), rgba(0,244,253,0.2) 70%, transparent)" }}
              />
              <p className="relative text-[17px] font-semibold text-white">{d.faq.deciding}</p>
              <p className="relative mt-2 text-[14px] leading-relaxed text-white/60">
                {d.faq.decidingText}
              </p>
              <a href="mailto:Contact@launchsafeonsolana.com" className="btn-primary relative mt-5 w-full">
                <Mail className="h-4 w-4" />
                {d.faq.email}
              </a>
              <a
                href="https://t.me/lsoscommunity"
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-4 inline-flex items-center gap-1.5 text-[13px] text-white/55 hover:text-white"
              >
                {d.faq.telegram}
                <ArrowUpRight className="flip-rtl h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-2 lg:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                data-reveal="fade"
                className={`relative rounded-[20px] border transition-[background-color,border-color] duration-500 ${
                  isOpen
                    ? "border-white/[0.12] bg-[linear-gradient(135deg,rgba(89,34,246,0.16),rgba(0,244,253,0.04)_60%,transparent)]"
                    : "border-transparent hover:bg-white/[0.025]"
                }`}
              >
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-btn-${i}`}
                    className="group flex w-full items-start justify-between gap-6 rounded-[20px] px-5 py-6 text-start sm:px-7"
                  >
                    <span className="display-md min-w-0 flex-1 [text-wrap:pretty] text-[length:calc(clamp(1.1rem,1.9vw,1.4rem)*var(--ds))] text-white">{f.q}</span>
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background,border-color] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? "sol-fill rotate-45 text-white" : "border border-white/20 text-white group-hover:border-white/50"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  inert={!isOpen}
                  className="grid transition-[grid-template-rows] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="max-w-[44rem] space-y-3 px-5 pb-7 text-[16px] leading-[1.7] text-white/65 sm:px-7 [&_strong]:font-semibold [&_strong]:text-white">
                      {f.list ? (
                        <ul className="space-y-2">
                          {f.a.map((a) => (
                            <li key={a}>{rich(a)}</li>
                          ))}
                        </ul>
                      ) : (
                        f.a.map((a) => <p key={a}>{rich(a)}</p>)
                      )}
                    </div>
                  </div>
                </div>
                {!isOpen && i < faqs.length - 1 && open !== i + 1 && (
                  <span aria-hidden="true" className="absolute inset-x-5 -bottom-[5px] h-px bg-white/[0.08] sm:inset-x-7" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
