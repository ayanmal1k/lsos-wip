"use client";

import React, { useEffect, useRef, useState } from "react";
import Lines from "./Lines";
import { SceneJito, ScenePools, SceneLocks, SceneSoftcap, SceneTicker } from "./ProtocolScenes";

type Step = {
  id: string;
  name: string;
  title: string;
  body: React.ReactNode;
  facts: { k: string; v: string; tone?: "safe" | "cyan" }[];
  Scene: () => React.JSX.Element;
};

const steps: Step[] = [
  {
    id: "jito",
    name: "Private Jito bundles",
    title: "Your launch never touches the public mempool.",
    body: (
      <>
        Typical launchpads broadcast deployment transactions to the public mempool, where sniper bots buy
        ahead of real investors and distort the chart in the first block. LSOS sends every deployment
        straight to the validator as a private Jito bundle.
      </>
    ),
    facts: [
      { k: "Mempool", v: "100% bypassed", tone: "safe" },
      { k: "Frontrunner bots", v: "Blind" },
      { k: "MEV sandwich", v: "No way in" },
    ],
    Scene: SceneJito,
  },
  {
    id: "pools",
    name: "4 dedicated pools",
    title: "Four dedicated pools at a 0.175% fee.",
    body: (
      <>
        LSOS launches with dedicated liquidity pools and MM volume bots for SOL, USDC, Base and BNB Chain,
        each at a flat 0.175% transaction fee. 99.825% of trading volume stays inside the project&apos;s
        pool instead of feeding a shared bonding curve.
      </>
    ),
    facts: [
      { k: "Swap fee", v: "0.175% flat", tone: "cyan" },
      { k: "Pools", v: "SOL · USDC · Base · BNB" },
      { k: "Routing", v: "Direct, no bloat" },
    ],
    Scene: ScenePools,
  },
  {
    id: "locks",
    name: "Streamflow locks",
    title: "Liquidity, team and fee tokens are locked by code.",
    body: (
      <>
        70% of raised liquidity is locked forever the moment the pool is created. Team tokens are locked
        for 1 full year on Streamflow and every other allocation vests. LSOS&apos;s own project-token fee, 1.5% on fair launches
        and 7% on presales, is locked on Streamflow for one full year, so LSOS can never dump on the chart.
      </>
    ),
    facts: [
      { k: "Liquidity", v: "70% locked forever", tone: "safe" },
      { k: "Team tokens", v: "Locked 1 year", tone: "safe" },
      { k: "LSOS fee tokens", v: "Locked 1 year", tone: "safe" },
    ],
    Scene: SceneLocks,
  },
  {
    id: "softcap",
    name: "The Softcap Guarantee",
    title: "Stalled presales refund on day 7.",
    body: (
      <>
        Every presale on LSOS runs for up to 60 days, for the first 10 Genesis partners and every project
        after them. The softcap is checked on day 7: if it has not been reached, the presale fails for lack
        of interest and the non-custodial refund button unlocks immediately. Investors never wait out 60
        days on a stalled presale.
      </>
    ),
    facts: [
      { k: "Softcap check", v: "Day 7", tone: "cyan" },
      { k: "Max length", v: "60 days, every project" },
      { k: "Refund", v: "Instant, non-custodial", tone: "safe" },
    ],
    Scene: SceneSoftcap,
  },
  {
    id: "ticker",
    name: "Anti-clone registry",
    title: "Nobody can launch a copy of your ticker.",
    body: (
      <>
        When a verified project registers its token name and ticker, the Anchor PDA locks that namespace
        on-chain for good. Any later attempt to deploy the same name or ticker on LSOS is rejected by the
        contract with <code className="figure text-[0.9em] text-solana-cyan">ERR_DUPLICATE_TICKER_COLLISION</code>.
      </>
    ),
    facts: [
      { k: "Registry", v: "Immutable PDA" },
      { k: "Copycat deploys", v: "Auto-rejected", tone: "safe" },
      { k: "Impersonators", v: "Blocked at bytecode" },
    ],
    Scene: SceneTicker,
  },
];

export default function ProtocolScroll() {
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
            className="display text-[clamp(2.4rem,5.6vw,4.6rem)] text-white lg:col-span-8"
            lines={["How the locks", "actually work."]}
          />
          <p className="lede max-w-md self-end lg:col-span-4" data-reveal="fade">
            Typical launchpads leave buyers exposed to sniper bots and sudden exits. On LSOS each protection
            is written into the contract, not promised by a team.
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
                <h3 className="display-md mt-3 text-[clamp(1.7rem,3vw,2.5rem)] text-white">{s.title}</h3>
                <p className="mt-5 max-w-[36rem] text-[16px] leading-[1.7] text-white/65">{s.body}</p>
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
              <ol className="mt-6 grid grid-cols-5 gap-2" aria-label="Protections">
                {steps.map((s, i) => (
                  <li key={s.id}>
                    <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
                      <div
                        className="sol-fill h-full origin-left rounded-full transition-transform duration-700"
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
