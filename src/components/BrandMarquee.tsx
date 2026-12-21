import React from "react";
import { SolanaLogo, UsdcLogo, BaseLogo, BnbLogo } from "./ChainLogos";

const items = [
  "0.175% standalone pools",
  "Private Jito validator bundles",
  "70% of LP locked forever",
  "Softcap checked on day 7",
  "Fee tokens locked 1 year",
  "Anti-clone ticker registry",
  "LOGOS",
];

export default function BrandMarquee() {
  return (
    <div className="relative overflow-hidden py-7 [touch-action:pan-y]" aria-label="Protocol summary">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="mq-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00f4fd" />
            <stop offset="1" stopColor="#db15f2" />
          </linearGradient>
        </defs>
      </svg>
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-10" aria-hidden={i >= items.length}>
            {item === "LOGOS" ? (
              <span className="flex items-center gap-4">
                <span className="flex -space-x-2">
                  <SolanaLogo size={40} className="rounded-full bg-black p-1.5 ring-2 ring-ink-950" />
                  <UsdcLogo size={40} className="rounded-full ring-2 ring-ink-950" />
                  <BaseLogo size={40} className="rounded-full ring-2 ring-ink-950" />
                  <BnbLogo size={40} className="rounded-full ring-2 ring-ink-950" />
                </span>
                <span className="display-md text-[clamp(1.6rem,3vw,2.4rem)] text-white/85">SOL · USDC · Base · BNB Chain</span>
              </span>
            ) : (
              <span className="display-md text-[clamp(1.6rem,3vw,2.4rem)] text-white/85">{item}</span>
            )}
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M7 0 8.6 5.4 14 7 8.6 8.6 7 14 5.4 8.6 0 7 5.4 5.4Z" fill="url(#mq-g)" />
            </svg>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
    </div>
  );
}
