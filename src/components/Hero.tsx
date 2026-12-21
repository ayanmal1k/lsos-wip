"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import Lines from "./Lines";
import HeroDiagram from "./HeroDiagram";
import LaunchWindow from "./LaunchWindow";
import { SolanaLogo, UsdcLogo, BaseLogo, BnbLogo } from "./ChainLogos";

interface HeroProps {
  onOpenModal: () => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      {/* Solana aurora and perspective floor */}
      <div aria-hidden="true" className="aurora -top-40 left-[-10%] h-[900px] w-[120%]">
        <i />
        <i />
        <i />
      </div>
      <div aria-hidden="true" className="floor-grid floor-grid-move left-[-20%] top-[58%] h-[700px] w-[140%] opacity-60" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />

      <div className="relative mx-auto max-w-[1320px] px-5 pb-16 pt-14 sm:px-8 md:pt-20 lg:pb-24 lg:pt-20">
        <Lines
          as="h1"
          id="hero-title"
          mode="intro"
          className="display text-[clamp(2.9rem,7.6vw,6rem)] text-white"
          lines={[
            <>
              Launch
              <span
                aria-hidden="true"
                className="sol-frame sol-frame-spin relative mx-[0.18em] inline-flex h-[0.74em] w-[1.9em] translate-y-[-0.06em] items-center overflow-hidden rounded-full bg-ink-900 align-middle"
              >
                <span className="hero-pill-track absolute inset-y-0 left-0 flex w-full items-center">
                  <span className="hero-pill-dot ml-[0.16em] block h-[0.4em] w-[0.4em] rounded-full bg-white shadow-[0_0_18px_4px_rgba(0,244,253,0.8)]" />
                </span>
                <SolanaLogo size={0} className="absolute right-[0.2em] h-[0.36em] w-[0.36em]" />
              </span>
              safe
            </>,
            <span className="sm:pl-[0.9em] lg:pl-[2.2em]">on Solana.</span>,
          ]}
        />

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5 lg:pt-6">
            <p className="lede max-w-[32rem]" data-intro-fade>
              <strong className="font-semibold text-white">Launch Safe on Solana (LSOS)</strong> is a launchpad where
              the safety rules live in the contract. Your launch reaches the validator as a private Jito bundle, 70% of
              raised liquidity locks on Streamflow the moment the pool exists, and a presale that misses its softcap
              on day 7 refunds itself.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3" data-intro-fade>
              <button onClick={onOpenModal} className="btn-primary">
                Apply as a Genesis partner
                <ArrowRight className="btn-arrow h-4 w-4" />
              </button>
              <a href="#genesis-offer" className="btn-ghost">
                See the $7,500 offer
              </a>
            </div>
            <p className="mt-5 text-[13px] text-white/45" data-intro-fade>
              Ten Genesis slots for established communities launching a sister token. None taken yet.
            </p>

            <div className="mt-12 border-t border-white/[0.08] pt-6" data-intro-fade>
              <p className="text-[13px] text-white/50">Pools live at launch, each at a 0.175% fee</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-[14px] font-medium text-white">
                <li className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-black ring-1 ring-white/10">
                    <SolanaLogo size={14} />
                  </span>
                  SOL
                </li>
                <li className="flex items-center gap-2">
                  <UsdcLogo size={28} />
                  USDC
                </li>
                <li className="flex items-center gap-2">
                  <BaseLogo size={28} />
                  Base
                </li>
                <li className="flex items-center gap-2">
                  <BnbLogo size={28} />
                  BNB Chain
                </li>
              </ul>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7" data-intro-fade>
            <div className="lg:ml-auto lg:max-w-[640px]">
              <HeroDiagram />
            </div>
          </div>
        </div>
      </div>

      <LaunchWindow />
    </section>
  );
}
