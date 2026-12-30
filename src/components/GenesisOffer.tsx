"use client";

import React from "react";
import { ArrowRight, Check, Lock } from "lucide-react";
import Lines from "./Lines";
import { rich, useI18n } from "@/i18n/context";

interface GenesisOfferProps {
  onOpenModal: () => void;
}

const values = [2500, 2000, 1800, 1200, null, null, null];

export default function GenesisOffer({ onOpenModal }: GenesisOfferProps) {
  const { d } = useI18n();
  return (
    <section id="genesis-offer" className="relative overflow-hidden py-24 md:py-36" aria-labelledby="genesis-title">
      <div aria-hidden="true" className="aurora -left-[20%] top-[10%] h-[900px] w-[90%] !opacity-40">
        <i />
        <i />
        <i />
      </div>
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Offer */}
          <div className="lg:col-span-5">
            <Lines
              id="genesis-title"
              className="display-md text-[length:calc(clamp(1.9rem,3.6vw,3rem)*var(--ds))] text-white"
              lines={d.genesis.title}
            />
            <p
              className="display mt-4 text-[length:calc(clamp(4.4rem,11vw,9rem)*var(--ds))] text-white"
              aria-label={d.genesis.amount}
            >
              <span data-count="7500" data-prefix="$">$7,500</span>
            </p>
            <p className="mt-2 text-[15px] text-white/55">{d.genesis.per}</p>

            <p className="lede mt-8 max-w-md">
              {d.genesis.lede}
            </p>

            {/* Slots */}
            <div className="mt-10" data-reveal="fade">
              <div className="flex items-baseline justify-between text-[14px]">
                <span className="text-white">{d.genesis.shortlisted}</span>
                <bdi dir="ltr" className="figure text-white">0 / 10</bdi>
              </div>
              <div className="mt-3 grid grid-cols-10 gap-1.5" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span key={i} className="h-9 rounded-md border border-dashed border-solana-cyan/40 bg-[linear-gradient(180deg,rgba(0,244,253,0.06),rgba(89,34,246,0.08))]" />
                ))}
              </div>
              <p className="mt-3 text-[13px] text-white/45">{d.genesis.open}</p>
            </div>

            <ul className="mt-10 space-y-4 border-t border-white/[0.08] pt-8 text-[15px]" data-reveal="fade">
              {d.genesis.rules.map((r) => (
                <li key={r} className="flex gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-solana-cyan" />
                  <span className="text-white/70">{rich(r)}</span>
                </li>
              ))}
            </ul>

            <button onClick={onOpenModal} className="btn-primary mt-10">
              {d.common.applyGenesis}
              <ArrowRight className="btn-arrow h-4 w-4" />
            </button>
          </div>

          {/* Ledger */}
          <div className="lg:col-span-7">
            <div className="sol-frame panel overflow-hidden !border-transparent shadow-[0_50px_140px_-60px_rgba(89,34,246,0.8)]" data-reveal="fade">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4 text-[13px] text-white/50 sm:px-8">
                <span>{d.genesis.receives}</span>
                <span>{d.genesis.value}</span>
              </div>
              <ul>
                {d.genesis.suite.map(([name, detail], i) => (
                  <li
                    key={name}
                    className="group grid grid-cols-[1fr_auto] gap-6 border-b border-white/[0.08] px-6 py-6 transition-colors hover:bg-white/[0.02] sm:px-8"
                  >
                    <div>
                      <p className="text-[17px] font-semibold text-white">{name}</p>
                      <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-white/55">{detail}</p>
                    </div>
                    {values[i] ? (
                      <p className="figure text-[17px] text-white">${values[i].toLocaleString("en-US")}</p>
                    ) : (
                      <p className="text-[15px] text-safe">{d.genesis.included}</p>
                    )}
                  </li>
                ))}
              </ul>
              <div className="flex items-end justify-between bg-[linear-gradient(100deg,#04609a_0%,#1d3fd0_35%,#4b1fd8_65%,#8a14b8_100%)] px-6 py-6 text-white sm:px-8">
                <span className="text-[15px] font-semibold">{d.genesis.total}</span>
                <span className="display-md text-[34px]">$7,500</span>
              </div>
            </div>

            <div className="mt-4 flex gap-4 rounded-[20px] border border-safe/30 bg-safe/[0.05] p-6" data-reveal="fade">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-safe" />
              <p className="text-[15px] leading-relaxed text-white/70">
                {rich(d.genesis.fee)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
