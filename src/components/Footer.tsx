"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { XLogo, TelegramLogo } from "./BrandIcons";
import Lines from "./Lines";

interface FooterProps {
  onOpenModal: () => void;
}

const columns = [
  {
    title: "Protocol",
    links: [
      { label: "Private Jito bundles", href: "#protocol" },
      { label: "Streamflow locks", href: "#protocol" },
      { label: "The Softcap Guarantee", href: "#softcap" },
      { label: "Standalone pools (0.175%)", href: "#protocol" },
    ],
  },
  {
    title: "Genesis partners",
    links: [
      { label: "$7,500 utility suite", href: "#genesis-offer" },
      { label: "Safety check", href: "#safety" },
      { label: "Savings estimate", href: "#calculator" },
      { label: "Roadmap", href: "#roadmap" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

export default function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-ink-950">
      <div aria-hidden="true" className="aurora -top-60 left-[10%] h-[800px] w-[90%] !opacity-50">
        <i />
        <i />
        <i />
      </div>
      {/* Closing call */}
      <div className="relative mx-auto max-w-[1320px] px-5 pb-20 pt-24 sm:px-8 md:pt-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Lines
            className="display text-[clamp(2.6rem,6.4vw,5.4rem)] text-white lg:col-span-8"
            lines={["Launch with", "us in 2027."]}
          />
          <div className="lg:col-span-4" data-reveal="fade">
            <p className="text-[15px] leading-relaxed text-white/60">
              10 Genesis slots for established communities. Mainnet Q3 / Q4 2027. Applications by email.
            </p>
            <button onClick={onOpenModal} className="btn-primary mt-6">
              Apply for a Genesis slot
              <ArrowRight className="btn-arrow h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 border-t border-white/[0.08] py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Image src="/lsos-svg-icon-acc.svg" alt="" width={28} height={28} />
              <span className="font-lsos text-[18px] tracking-[0.14em] text-white">LSOS</span>
            </div>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-white/55">
              The sovereign anti-MEV launchpad on Solana, with standalone liquidity pools, private Jito validator
              bundles and programmatic Streamflow locks.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-[14px]">
              <a href="https://x.com/LSOS2026" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-white/75 hover:text-white">
                <XLogo className="h-4 w-4" /> <span className="link-line">x.com/LSOS2026</span>
              </a>
              <a href="https://t.me/lsos2026" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-white/75 hover:text-white">
                <TelegramLogo className="h-4 w-4" /> <span className="link-line">t.me/lsos2026 (announcements)</span>
              </a>
              <a href="mailto:Contact@launchsafeonsolana.com" className="inline-flex items-center gap-2.5 text-white/75 hover:text-white">
                <Mail className="h-4 w-4" /> <span className="link-line">Contact@launchsafeonsolana.com</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] text-white/40">{c.title}</p>
                <ul className="mt-4 space-y-3 text-[14px]">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="link-line text-white/75 hover:text-white">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-[13px] text-white/40">Launch</p>
              <ul className="mt-4 space-y-3 text-[14px] text-white/75">
                <li>Mainnet: Q3 / Q4 2027</li>
                <li>Solana mainnet</li>
                <li>
                  <a href="https://x.com/LSOS2026" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                    Updates on X <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <a
          href="https://gemraiders.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between gap-6 overflow-hidden border-t border-white/[0.08] py-7"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-1/2 h-40 w-80 -translate-y-1/2 rounded-full opacity-0 blur-[50px] transition-opacity duration-700 group-hover:opacity-100"
            style={{ background: "radial-gradient(closest-side, rgba(168,60,255,0.45), transparent)" }}
          />
          <span className="relative text-[13px] text-white/40">Official partner</span>
          <span aria-hidden="true" className="relative hidden h-px flex-1 bg-white/[0.08] transition-colors duration-500 group-hover:bg-[#a855f7]/40 sm:block" />
          <span className="relative flex items-center gap-3">
            <Image
              src="/gemraiders-logo.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 transition-transform duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-110"
            />
            <span className="display-md text-[20px] text-white">Gemraiders</span>
            <ArrowUpRight className="h-4 w-4 text-white/40 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
          </span>
        </a>

        <p className="border-t border-white/[0.08] py-8 text-[13px] leading-relaxed text-white/40">
          <strong className="font-semibold text-white/60">Development notice:</strong> LSOS is in active
          development. Mainnet deployment is targeted for Q3 / Q4 2027. All smart contract PDA modules are subject
          to multi-sig verification and audit standards before public launch. This site is a development preview
          for prospective project partners.
        </p>
      </div>

      {/* Wordmark: Solana spotlight follows the pointer */}
      <div className="select-none px-3" aria-hidden="true">
        <FooterWordmark />
      </div>

      <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-3 px-5 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-6 text-[12px] text-white/40 sm:flex-row sm:px-8">
        <span>© 2026–2027 Launch Safe on Solana (LaunchSafeOnSolana · LSOS), launchsafeonsolana.com</span>
      </div>
    </footer>
  );
}

function FooterWordmark() {
  const ref = useRef<SVGSVGElement>(null);
  const [spot, setSpot] = useState({ x: 500, y: 130, on: false });

  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = ref.current;
    if (!svg) return;
    const r = svg.getBoundingClientRect();
    setSpot({ x: ((e.clientX - r.left) / r.width) * 1000, y: ((e.clientY - r.top) / r.height) * 260, on: true });
  };

  const text = {
    x: 500,
    y: 222,
    textAnchor: "middle" as const,
    fontSize: 290,
    textLength: 980,
    lengthAdjust: "spacingAndGlyphs" as const,
    style: { fontFamily: "var(--font-lsos-tech), sans-serif" },
  };

  return (
    <svg
      ref={ref}
      viewBox="0 0 1000 260"
      className="block h-auto w-full"
      onPointerMove={move}
      onPointerLeave={() => setSpot((s) => ({ ...s, on: false }))}
    >
      <defs>
        <linearGradient id="fw-base" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#00f4fd" />
          <stop offset="0.35" stopColor="#0569ff" />
          <stop offset="0.68" stopColor="#5922f6" />
          <stop offset="1" stopColor="#db15f2" />
        </linearGradient>
        <radialGradient id="fw-spot" gradientUnits="userSpaceOnUse" cx={spot.x} cy={spot.y} r="260">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.16" stopColor="#00f4fd" />
          <stop offset="0.38" stopColor="#0569ff" />
          <stop offset="0.6" stopColor="#5922f6" />
          <stop offset="0.8" stopColor="#db15f2" />
          <stop offset="1" stopColor="#db15f2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <text {...text} fill="url(#fw-base)" opacity={spot.on ? 0.4 : 0.25} className="transition-opacity duration-500">
        LSOS
      </text>
      <text {...text} fill="url(#fw-spot)" opacity={spot.on ? 1 : 0} className="pointer-events-none transition-opacity duration-500">
        LSOS
      </text>
    </svg>
  );
}
