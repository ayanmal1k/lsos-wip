"use client";

import React, { useState } from "react";
import { ArrowUpRight, Mail, Plus } from "lucide-react";
import Lines from "./Lines";

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "What is Launch Safe on Solana (LaunchSafeOnSolana / LSOS)?",
    a: (
      <>
        <p>
          <strong>Launch Safe on Solana (LaunchSafeOnSolana / LSOS)</strong> is an anti-MEV Solana token
          launchpad launching on mainnet in <strong>Q3 / Q4 2027</strong> at launchsafeonsolana.com.
        </p>
        <p>
          It combines private Jito validator bundles, programmatic Streamflow liquidity and team locks,
          standalone 0.175% pools and on-chain anti-clone ticker protection, so teams and communities can
          launch without sniper bots or rug-pull vectors.
        </p>
      </>
    ),
  },
  {
    q: "Can a fair launch or presale be created without agreeing to the terms and conditions?",
    a: (
      <>
        <p>
          <strong>No.</strong> Every project creator must tick the mandatory box accepting the LSOS Protocol
          Terms &amp; Conditions and Security Standards before a contract can be initialised.
        </p>
        <p>
          Without it, the Anchor PDA blocks launch creation at the contract level with{" "}
          <code className="figure text-solana-cyan">ERR_TERMS_NOT_ACCEPTED</code>.
        </p>
      </>
    ),
  },
  {
    q: "Who is eligible for the first 10 Genesis partner slots?",
    a: (
      <>
        <p>
          The 10 Genesis slots are reserved for <strong>sister tokens or utility expansions of established
          projects with an existing, active community</strong> on X, Telegram or Discord. Cold-start projects
          are not eligible.
        </p>
        <p>
          Presales run for a maximum of <strong>60 days</strong> on the non-custodial Anchor PDA, for Genesis
          partners and for every project that launches after them.
        </p>
      </>
    ),
  },
  {
    q: "What is included in the free $7,500 Genesis SaaS utility suite?",
    a: (
      <ul className="space-y-2">
        <li><strong>Custom web interface &amp; staking dashboard</strong> ($2,500 value)</li>
        <li><strong>2 on-chain P2E mini-games</strong> ($2,000 value)</li>
        <li><strong>Standalone Android Web3 app</strong> ($1,800 value)</li>
        <li><strong>48h GemRaiders banner + 24h trending on the LSOS DEX</strong> ($1,200 value)</li>
        <li><strong>0 SOL upfront platform cost</strong>, plus free mass airdrop and burn tools</li>
      </ul>
    ),
  },
  {
    q: "How does the LSOS anti-clone ticker registry protect my project?",
    a: (
      <>
        <p>
          When your token name and ticker are registered on LSOS, they are written permanently to an immutable
          Anchor Program Derived Address (PDA).
        </p>
        <p>
          Any later attempt to launch a copy with the same name or symbol on LSOS is rejected automatically (
          <code className="figure text-solana-cyan">ERR_DUPLICATE_TICKER_COLLISION</code>).
        </p>
      </>
    ),
  },
  {
    q: "Why does LSOS use standalone liquidity pools with a 0.175% fee?",
    a: (
      <>
        <p>
          Many Solana launchpads charge 1.00% to 2.00% per trade and pool liquidity into shared bonding curves.
        </p>
        <p>
          LSOS launches 4 dedicated pools with MM volume bots (SOL, USDC, Base and BNB Chain), each with a flat{" "}
          <strong>0.175% transaction fee</strong>, leaving 99.825% of trading volume inside the project&apos;s pool.
        </p>
      </>
    ),
  },
  {
    q: "How do Streamflow locks and private Jito bundles protect investors?",
    a: (
      <>
        <p>
          <strong>Private Jito validator bundles:</strong> deployments bypass the public Solana mempool, so
          frontrunning and sandwich bots never see them in block 0.
        </p>
        <p>
          <strong>Streamflow locks:</strong> 70% of raised liquidity is locked forever when the pool is created,
          team tokens are locked for 1 full year, and every other tokenomics allocation vests on Streamflow. LSOS&apos;s own 1.5% fair launch / 7% presale
          fee tokens are locked for 1 full year on Streamflow, so LSOS can never dump on the chart.
        </p>
      </>
    ),
  },
  {
    q: "What happens if a presale misses its softcap?",
    a: (
      <>
        <p>
          Every presale has its softcap checked on <strong>day 7</strong>. If the softcap has not been reached
          by then, the presale fails for lack of interest and the non-custodial refund button unlocks
          immediately, so investors can take back 100% of their SOL from the contract without the creator.
        </p>
        <p>
          This applies to every presale, all of which run for a maximum of 60 days. Investors never wait out
          the full 60 days on a stalled presale.
        </p>
      </>
    ),
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden border-t border-white/[0.08] py-24 md:py-36" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[140px]">
            <Lines
              id="faq-title"
              className="display text-[clamp(2.4rem,4vw,3.4rem)] text-white"
              lines={["Questions,", "answered."]}
            />
            <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-white/60" data-reveal="fade">
              Straight answers on fees, locks, refunds and the Genesis offer.
            </p>

            <div className="sol-frame relative mt-10 overflow-hidden rounded-[22px] bg-ink-900 p-6" data-reveal="fade">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-60 blur-[50px]"
                style={{ background: "radial-gradient(closest-side, rgba(89,34,246,0.8), rgba(0,244,253,0.2) 70%, transparent)" }}
              />
              <p className="relative text-[17px] font-semibold text-white">Still deciding?</p>
              <p className="relative mt-2 text-[14px] leading-relaxed text-white/60">
                The founding team answers every Genesis enquiry by email.
              </p>
              <a href="mailto:Contact@launchsafeonsolana.com" className="btn-primary relative mt-5 w-full">
                <Mail className="h-4 w-4" />
                Email the team
              </a>
              <a
                href="https://t.me/lsos2026"
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-4 inline-flex items-center gap-1.5 text-[13px] text-white/55 hover:text-white"
              >
                Telegram announcements
                <ArrowUpRight className="h-3.5 w-3.5" />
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
                    className="group flex w-full items-start justify-between gap-6 rounded-[20px] px-5 py-6 text-left sm:px-7"
                  >
                    <span className="display-md min-w-0 flex-1 [text-wrap:pretty] text-[clamp(1.1rem,1.9vw,1.4rem)] text-white">{f.q}</span>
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
                      {f.a}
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
