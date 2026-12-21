"use client";

import React from "react";
import { ArrowRight, Check, Lock } from "lucide-react";
import Lines from "./Lines";

interface GenesisOfferProps {
  onOpenModal: () => void;
}

const suite = [
  {
    name: "Custom web interface & staking dashboard",
    detail: "Branded responsive site, Anchor staking contract, live APY and TVL. Delivered within 7 days of confirmation.",
    value: 2500,
  },
  {
    name: "2 on-chain play-to-earn mini-games",
    detail: "Provably fair mechanics, token burns and community prize pools, playable in mobile browsers.",
    value: 2000,
  },
  {
    name: "Standalone Android app",
    detail: "Dedicated APK with price tracking, holder push notifications and Solana dApp Store compliance.",
    value: 1800,
  },
  {
    name: "48h GemRaiders banner + 24h trending on the LSOS DEX",
    detail: "Featured banner on GemRaiders and a guaranteed 24-hour trending spot. 0 SOL manual audit fee.",
    value: 1200,
  },
];

export default function GenesisOffer({ onOpenModal }: GenesisOfferProps) {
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
              className="display-md text-[clamp(1.9rem,3.6vw,3rem)] text-white"
              lines={["Free for our first", "10 projects:"]}
            />
            <p
              className="display mt-4 text-[clamp(4.4rem,11vw,9rem)] text-white"
              aria-label="7,500 US dollars"
            >
              <span data-count="7500" data-prefix="$">$7,500</span>
            </p>
            <p className="mt-2 text-[15px] text-white/55">Genesis SaaS utility suite, per project</p>

            <p className="lede mt-8 max-w-md">
              Most launchpads drop your token on a chart and leave. Genesis partners get a working ecosystem
              for their community from day one, at no cost.
            </p>

            {/* Slots */}
            <div className="mt-10" data-reveal="fade">
              <div className="flex items-baseline justify-between text-[14px]">
                <span className="text-white">Genesis slots shortlisted</span>
                <span className="figure text-white">0 / 10</span>
              </div>
              <div className="mt-3 grid grid-cols-10 gap-1.5" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span key={i} className="h-9 rounded-md border border-dashed border-solana-cyan/40 bg-[linear-gradient(180deg,rgba(0,244,253,0.06),rgba(89,34,246,0.08))]" />
                ))}
              </div>
              <p className="mt-3 text-[13px] text-white/45">All 10 slots are open. Each partner gets direct founder integration support.</p>
            </div>

            <ul className="mt-10 space-y-4 border-t border-white/[0.08] pt-8 text-[15px]" data-reveal="fade">
              <li className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-solana-cyan" />
                <span className="text-white/70">
                  <strong className="font-semibold text-white">Sister tokens of established projects only.</strong>{" "}
                  You need an existing, active community on X, Telegram or Discord. Cold-start projects are not eligible.
                </span>
              </li>
              <li className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-solana-cyan" />
                <span className="text-white/70">
                  <strong className="font-semibold text-white">Presale of up to 60 days.</strong> Presales
                  are capped at 60 days on the non-custodial Anchor PDA, with the day-7 softcap check.
                </span>
              </li>
            </ul>

            <button onClick={onOpenModal} className="btn-primary mt-10">
              Apply for a Genesis slot
              <ArrowRight className="btn-arrow h-4 w-4" />
            </button>
          </div>

          {/* Ledger */}
          <div className="lg:col-span-7">
            <div className="sol-frame panel overflow-hidden !border-transparent shadow-[0_50px_140px_-60px_rgba(89,34,246,0.8)]" data-reveal="fade">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4 text-[13px] text-white/50 sm:px-8">
                <span>What each Genesis partner receives</span>
                <span>Value</span>
              </div>
              <ul>
                {suite.map((item) => (
                  <li
                    key={item.name}
                    className="group grid grid-cols-[1fr_auto] gap-6 border-b border-white/[0.08] px-6 py-6 transition-colors hover:bg-white/[0.02] sm:px-8"
                  >
                    <div>
                      <p className="text-[17px] font-semibold text-white">{item.name}</p>
                      <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-white/55">{item.detail}</p>
                    </div>
                    <p className="figure text-[17px] text-white">${item.value.toLocaleString("en-US")}</p>
                  </li>
                ))}
                <li className="grid grid-cols-[1fr_auto] gap-6 border-b border-white/[0.08] px-6 py-5 sm:px-8">
                  <div>
                    <p className="text-[17px] font-semibold text-white">0 SOL upfront platform cost</p>
                    <p className="mt-1.5 text-[14px] text-white/55">Pay only standard Solana gas to initialise contracts.</p>
                  </div>
                  <p className="text-[15px] text-safe">Included</p>
                </li>
                <li className="grid grid-cols-[1fr_auto] gap-6 border-b border-white/[0.08] px-6 py-5 sm:px-8">
                  <div>
                    <p className="text-[17px] font-semibold text-white">Mass airdrops &amp; deflationary burns</p>
                    <p className="mt-1.5 text-[14px] text-white/55">Run from your dashboard with no platform fee, only native Solana gas.</p>
                  </div>
                  <p className="text-[15px] text-safe">Included</p>
                </li>
              </ul>
              <div className="flex items-end justify-between bg-[linear-gradient(100deg,#04609a_0%,#1d3fd0_35%,#4b1fd8_65%,#8a14b8_100%)] px-6 py-6 text-white sm:px-8">
                <span className="text-[15px] font-semibold">Total value, free</span>
                <span className="display-md text-[34px]">$7,500</span>
              </div>
            </div>

            <div className="mt-4 flex gap-4 rounded-[20px] border border-safe/30 bg-safe/[0.05] p-6" data-reveal="fade">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-safe" />
              <p className="text-[15px] leading-relaxed text-white/70">
                <strong className="font-semibold text-white">Project token fee: 1.5% fair launch / 7% presale.</strong>{" "}
                These tokens are automatically locked for 1 full year on Streamflow, so LSOS can never dump on
                the chart.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
