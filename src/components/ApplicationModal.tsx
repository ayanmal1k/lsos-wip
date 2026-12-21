"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EMAIL = "Contact@launchsafeonsolana.com";

export default function ApplicationModal({ isOpen, onClose }: ApplicationModalProps) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    lastFocus.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    const first = dialogRef.current?.querySelector<HTMLElement>("button, a");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll<HTMLElement>("button, a");
        const a = items[0];
        const b = items[items.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          b.focus();
        } else if (!e.shiftKey && document.activeElement === b) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setCopyFailed(false);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyFailed(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-black/80 motion-safe:animate-[fadeIn_0.3s_ease-out]" onClick={onClose} />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-title"
        className="relative max-h-[calc(100dvh-1rem)] w-full max-w-[560px] overflow-y-auto overscroll-contain rounded-t-[28px] border border-white/10 bg-ink-900 p-6 pb-[max(1.75rem,env(safe-area-inset-bottom,0px))] motion-safe:animate-[dialogIn_0.5s_cubic-bezier(0.16,1,0.3,1)] sm:rounded-[28px] sm:p-10"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:right-6 sm:top-6"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 id="apply-title" className="display-md pr-14 text-[30px] text-white sm:text-[36px]">
          Apply for a Genesis slot
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-white/60">
          Applications go straight to the founding team by email, so we can review each project quickly and keep
          out unvetted submissions.
        </p>

        <ul className="mt-7 space-y-3.5 text-[15px] leading-relaxed text-white/70">
          {[
            [
              "Sister token, established community.",
              "Official sister tokens or utility expansions of projects with an active community. Cold-start projects are not eligible.",
            ],
            ["Presale of up to 60 days.", "Every presale on LSOS is capped at 60 days, with the softcap checked on day 7."],
            [
              "Free $7,500 utility suite.",
              "Staking portal, 2 P2E mini-games, Android app and 24h DEX trending, at 0 SOL upfront.",
            ],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-3">
              <Check className="mt-1 h-4 w-4 shrink-0 text-solana-cyan" strokeWidth={3} />
              <span>
                <strong className="font-semibold text-white">{t}</strong> {d}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 space-y-2.5">
          <a
            href={`mailto:${EMAIL}?subject=LSOS%20Genesis%20Partner%20Application%20-%20Sister%20Token`}
            className="btn-primary w-full !justify-between !rounded-2xl !px-5 !py-4"
          >
            <span className="flex items-center gap-3">
              <Mail className="h-5 w-5" />
              <span className="text-left">
                <span className="block font-semibold">Email your application</span>
                <span className="block text-[13px] font-normal text-black/55">{EMAIL}</span>
              </span>
            </span>
            <ArrowUpRight className="btn-arrow h-5 w-5" />
          </a>
          <button
            onClick={copy}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 py-3.5 text-[14px] text-white/75 transition-colors hover:bg-white/[0.05] hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-safe" /> <span className="text-safe">Email address copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copy email address
              </>
            )}
          </button>
          {copyFailed && (
            <p className="text-center text-[13px] text-risk" role="alert">
              Couldn&apos;t copy automatically. Select the address above and copy it.
            </p>
          )}
        </div>

        <div className="mt-7 rounded-2xl bg-white/[0.04] p-5 text-[14px] leading-relaxed text-white/60">
          <p className="font-semibold text-white">Please include</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>Main project name and community links (X / Telegram / Discord)</li>
            <li>Sister token concept and ticker</li>
            <li>Planned presale target and length (60 days or less)</li>
            <li>Estimated launch date</li>
          </ol>
        </div>

        <p className="mt-6 text-center text-[13px] text-white/45">
          0 of 10 slots shortlisted · reviewed by the founders. The Telegram channel is announcements only, so please
          apply by email.
        </p>
      </div>
    </div>
  );
}
