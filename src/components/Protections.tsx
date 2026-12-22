import React from "react";
import { CalendarClock, Droplets, Equal, Flame, Gift, Lock, Timer } from "lucide-react";
import Lines from "./Lines";

const protections = [
  {
    icon: Droplets,
    title: "Liquidity goes in automatically",
    text: "At launch, LP is created straight into the dedicated LSOS pool. Zero manual steps, nothing for the team to hold back.",
    figure: "0 manual steps",
    who: "Founders and buyers",
  },
  {
    icon: Timer,
    title: "Launch fires 24 hours after hardcap",
    text: "Once the hardcap is reached inside the presale window, the token launches automatically 24 hours later.",
    figure: "Hardcap + 24h",
    who: "Buyers",
  },
  {
    icon: Flame,
    title: "Unsold presale tokens are burned",
    text: "Any presale tokens that didn't sell are burned the moment the pool is created, so they can never reach the market.",
    figure: "Burned at pool creation",
    who: "Buyers",
  },
  {
    icon: Lock,
    title: "Team tokens locked for a full year",
    text: "Team tokens sit in a Streamflow lock for 12 months. The team can't sell into the launch.",
    figure: "1 year on Streamflow",
    who: "Buyers",
  },
  {
    icon: CalendarClock,
    title: "Every other allocation vests",
    text: "All other tokenomics allocations are placed on Streamflow vesting schedules instead of sitting unlocked.",
    figure: "Streamflow vesting",
    who: "Buyers",
  },
  {
    icon: Equal,
    title: "Presale price equals launch price",
    text: "Presale buyers pay the same price the token opens at, so nobody gets a built-in discount to dump on day one.",
    figure: "1 : 1",
    who: "Founders and buyers",
  },
  {
    icon: Gift,
    title: "20% presale bonus vests over 4 weeks",
    text: "Presale buyers earn 20% bonus tokens, released on a 4-week vesting schedule so they can't hit the chart at launch.",
    figure: "4-week vesting",
    who: "Buyers",
  },
];

export default function Protections() {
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
            className="display text-[clamp(2.4rem,5.6vw,4.6rem)] text-white lg:col-span-8"
            lines={["Seven protections,", "on by default."]}
          />
          <p className="lede lg:col-span-4" data-reveal="fade">
            Every launch on LSOS runs these rules automatically. Founders don&apos;t switch them on, and nobody can
            switch them off.
          </p>
        </div>

        <ol className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {protections.map((p, i) => {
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
                    <p.icon className={lead ? "h-6 w-6 text-white" : "h-5 w-5 text-white"} strokeWidth={1.8} />
                  </span>
                  <span className="figure text-[13px] text-white/35">{String(i + 1).padStart(2, "0")}</span>
                </div>

                <h3
                  className={`relative mt-6 text-white ${
                    lead ? "display-md text-[clamp(1.8rem,3vw,2.6rem)]" : "text-[18px] font-semibold leading-snug"
                  }`}
                >
                  {p.title}
                </h3>
                <p className={`relative mt-3 leading-relaxed text-white/60 ${lead ? "max-w-md text-[16px]" : "text-[14px]"}`}>{p.text}</p>

                <div className="relative mt-auto flex flex-wrap items-center gap-2 pt-6">
                  <span className="rounded-full bg-safe/15 px-3 py-1 text-[12px] font-semibold text-safe">{p.figure}</span>
                  <span className="text-[12px] text-white/35">{p.who}</span>
                </div>

                {lead && (
                  <div aria-hidden="true" className="relative mt-8 hidden items-center gap-3 text-[13px] text-white/55 sm:flex">
                    <span className="rounded-full border border-white/15 px-3 py-1.5">Presale closes</span>
                    <span className="h-px flex-1 sol-fill" />
                    <span className="rounded-full border border-white/15 px-3 py-1.5">LP created</span>
                    <span className="h-px flex-1 sol-fill" />
                    <span className="rounded-full bg-white px-3 py-1.5 font-semibold text-black">Pool live</span>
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
