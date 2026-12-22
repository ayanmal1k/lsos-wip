import React from "react";
import { Building2, Droplets, Flame, FlaskConical, Globe2, Lock, Network, ShieldCheck, Users, Wallet, Zap } from "lucide-react";
import { chainLogos } from "./ChainLogos";
import Lines from "./Lines";

const pools = ["SOL", "USDC", "Base", "BNB Chain"] as const;

const launch = [
  { icon: Droplets, title: "4 pools with MM volume bots", text: "SOL, USDC, Base and BNB Chain, each at a 0.175% transaction fee." },
  { icon: Flame, title: "Burn and airdrop tools", text: "Built in and free, run from the project dashboard." },
  { icon: FlaskConical, title: "Complete testnet", text: "Every contract and flow testable before real funds move." },
  { icon: Zap, title: "Private Jito bundling", text: "No mempool exposure for snipers at block 0." },
  { icon: Lock, title: "Automatic Streamflow locks", text: "70% of LP locked forever, team tokens locked 1 year, every other allocation vesting." },
  { icon: Users, title: "Genesis 10 cohort", text: "The first ten partners launch with the $7,500 suite." },
  { icon: Building2, title: "Dubai Freezone entity", text: "Corporate restructuring and incorporation before the global launch." },
];

const vision = [
  { icon: Network, text: "Dedicated LSOS Layer-1 network built for zero-fraud token launches" },
  { icon: Wallet, text: "Non-custodial iOS and Android security wallet with built-in Jito protection" },
  { icon: Globe2, text: "Decentralised cross-chain liquidity clearing standard" },
];

const stops = [
  { when: "Now", what: "Devnet sandbox", state: "done" },
  { when: "Q3 / Q4 2027", what: "Mainnet, Phase 01", state: "next" },
  { when: "After 2,500 projects", what: "Layer-1, Phase 02", state: "later" },
] as const;

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative overflow-hidden border-t border-white/[0.08] py-24 md:py-36" aria-labelledby="roadmap-title">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Lines
            id="roadmap-title"
            className="display text-[clamp(2.4rem,5.6vw,4.6rem)] text-white lg:col-span-8"
            lines={["The road to", "mainnet."]}
          />
          <p className="lede lg:col-span-4" data-reveal="fade">
            Everything in Phase 01 ships on the same day. Phase 02 only starts once LSOS has carried 2,500 launches.
          </p>
        </div>

        {/* Timeline track */}
        <div className="relative mt-16" data-reveal="fade">
          <div className="absolute left-0 right-0 top-[7px] h-px bg-white/10" aria-hidden="true" />
          <div className="absolute left-0 top-[7px] h-px w-[50%] origin-left sol-fill" data-fill aria-hidden="true" />
          <ol className="relative grid grid-cols-3 gap-4">
            {stops.map((s, i) => (
              <li key={s.when} className={i === 1 ? "text-center" : i === 2 ? "text-right" : ""}>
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
                <p className={`display-md mt-1 text-[clamp(1rem,2vw,1.5rem)] ${s.state === "later" ? "text-white/50" : "text-white"}`}>{s.when}</p>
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
                <span className="font-semibold text-white">Phase 01</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-solana-cyan" />
                  In active development
                </span>
              </div>
              <h3 className="display mt-6 text-[clamp(2.6rem,5.4vw,4.4rem)] text-white">Q3 / Q4 2027</h3>
              <p className="mt-3 text-[19px] font-semibold text-white">Solana mainnet launch with all 4 pools</p>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/60">
                The core LSOS Anchor PDA contracts go live with every pool and MM volume bot running from day one,
                Streamflow locks wired in, and the first 10 Genesis partners launching.
              </p>
              <ul className="mt-8 grid grid-cols-2 gap-2" aria-label="Launch pools">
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
              {launch.map((d, i) => (
                <li key={d.title} className={`bg-ink-900/95 p-5 ${i === launch.length - 1 ? "sm:col-span-2" : ""}`}>
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,rgba(0,244,253,0.18),rgba(89,34,246,0.3))] ring-1 ring-white/10">
                    <d.icon className="h-[18px] w-[18px] text-white" strokeWidth={1.8} />
                  </span>
                  <p className="mt-4 text-[15px] font-semibold text-white">{d.title}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/55">{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Phase 02 */}
        <article className="mt-4 grid gap-8 rounded-[28px] border border-dashed border-white/15 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12" data-reveal="fade">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3 text-[14px]">
              <span className="font-semibold text-white/80">Phase 02</span>
              <span className="rounded-full border border-white/15 px-3 py-1 text-[12px] text-white/55">Long-term vision</span>
            </div>
            <h3 className="display-md mt-6 text-[clamp(1.8rem,3.4vw,2.6rem)] text-white/85">After 2,500 projects</h3>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/50">
              A sovereign Layer-1 and a non-custodial security wallet, funded from the corporate multi-sig treasury once
              more than 2,500 projects have launched on LSOS.
            </p>
          </div>
          <ul className="space-y-3 lg:col-span-7">
            {vision.map((v) => (
              <li key={v.text} className="flex items-start gap-4 rounded-2xl border border-white/[0.06] p-4 text-[15px] text-white/65">
                <v.icon className="mt-0.5 h-5 w-5 shrink-0 text-white/40" strokeWidth={1.8} />
                {v.text}
              </li>
            ))}
            <li className="flex items-center gap-2 pt-2 text-[13px] text-white/35">
              <ShieldCheck className="h-4 w-4" />
              Not scheduled. Starts only after the 2,500-project milestone.
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
