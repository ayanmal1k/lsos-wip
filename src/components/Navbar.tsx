"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { XLogo, TelegramLogo } from "./BrandIcons";
import { useI18n } from "@/i18n/context";
import LanguageSelector from "./LanguageSelector";

interface NavbarProps {
  onOpenModal: () => void;
}

const hrefs = ["#protocol", "#genesis-offer", "#safety", "#calculator", "#roadmap", "#faq"];

export default function Navbar({ onOpenModal }: NavbarProps) {
  const { d } = useI18n();
  const navLinks = hrefs.map((href, i) => ({ href, label: d.nav.links[i] }));
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Status strip */}
      <div className="border-b border-white/[0.06] bg-ink-950 pt-[env(safe-area-inset-top,0px)]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-2 text-[12px] sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-solana-cyan opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-solana-cyan" />
            </span>
            <span className="shrink-0 font-semibold text-white">{d.nav.devnet}</span>
            <span className="hidden truncate text-white/50 sm:inline">
              {d.nav.strip} <span className="text-white">{d.common.window}</span>
            </span>
            <span className="truncate text-white/50 sm:hidden">
              {d.nav.mainnet} <span className="text-white">{d.common.window}</span>
            </span>
          </div>
          <span className="figure hidden shrink-0 text-white/50 sm:inline">
            <bdi dir="ltr" className="text-white">0 / 10</bdi> {d.nav.slots}
          </span>
        </div>
      </div>

      <nav
        aria-label={d.nav.main}
        className={`border-b transition-[background-color,border-color] duration-300 ${
          scrolled || open
            ? "border-white/[0.08] bg-ink-950/90 backdrop-blur-xl"
            : "border-transparent bg-ink-950/40 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3"
            aria-label={d.nav.home}
          >
            <Image src="/lsos-svg-icon-acc.svg" alt="" width={30} height={30} priority />
            <span className="font-lsos text-[19px] tracking-[0.14em] text-white">LSOS</span>
          </Link>

          <div className="hidden items-center gap-4 lg:flex xl:gap-7">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="link-line text-[14px] text-white/70 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
          <LanguageSelector />
          <div className="hidden items-center gap-1 lg:flex">
            <a
              href="https://x.com/LSOS2026"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={d.nav.x}
              className="hidden xl:inline-flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <XLogo className="h-4 w-4" />
            </a>
            <a
              href="https://t.me/lsoscommunity"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={d.nav.telegram}
              className="hidden xl:inline-flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <TelegramLogo className="h-4 w-4" />
            </a>
            <button onClick={onOpenModal} className="btn-primary ms-2 !px-5 !py-2.5 !text-[14px]">
              {d.nav.apply}
              <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
            </button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 lg:hidden"
            aria-label={open ? d.nav.close : d.nav.open}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-white transition-transform duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-white transition-transform duration-300 ${
                  open ? "top-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[104px] z-40 flex flex-col justify-between bg-ink-950 px-5 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-6 transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col">
          {navLinks.map((l, i) => (
            <li
              key={l.href}
              className="border-b border-white/[0.08] transition-[transform,opacity] duration-500"
              style={{
                transitionDelay: open ? `${60 + i * 40}ms` : "0ms",
                transform: open ? "none" : "translateY(12px)",
                opacity: open ? 1 : 0,
              }}
            >
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="display-md flex items-center justify-between py-4 text-[26px] text-white"
              >
                {l.label}
                <ArrowUpRight className="flip-rtl h-5 w-5 text-white/40" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <a
              href="https://x.com/LSOS2026"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex-1"
            >
              <XLogo className="h-4 w-4" /> X
            </a>
            <a
              href="https://t.me/lsoscommunity"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex-1"
            >
              <TelegramLogo className="h-4 w-4" /> Telegram
            </a>
          </div>
          <button
            onClick={() => {
              setOpen(false);
              onOpenModal();
            }}
            className="btn-primary w-full"
          >
            {d.common.applyGenesis}
            <ArrowUpRight className="btn-arrow h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
