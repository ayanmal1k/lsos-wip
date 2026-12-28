"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { locales, localeInfo } from "@/i18n/config";
import { useI18n } from "@/i18n/context";

/** Id of the section being read, so switching language keeps your place. */
function currentSection() {
  if (window.scrollY < window.innerHeight * 0.6) return "";
  let id = "";
  document.querySelectorAll<HTMLElement>("main section[id]").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.5) id = el.id;
  });
  return id ? `#${id}` : "";
}

export default function LanguageSelector() {
  const { locale, d } = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(e) => e.relatedTarget && !root.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="language-menu"
        aria-label={`${d.nav.language}: ${localeInfo(locale).name}`}
        className={`inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors hover:bg-white/[0.06] hover:text-white lg:h-10 ${
          open ? "bg-white/[0.06] text-white" : "text-white/70"
        }`}
      >
        <Globe className="h-4 w-4" strokeWidth={1.8} />
        <span>{localeInfo(locale).short}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <ul
        id="language-menu"
        className={`absolute end-0 top-[calc(100%+10px)] z-50 w-60 rounded-[20px] border border-white/10 bg-ink-900 p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),0_20px_60px_-30px_rgba(89,34,246,0.8)] transition-[opacity,transform,visibility] duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        {locales.map((l) => {
          const on = l.code === locale;
          return (
            <li key={l.code}>
              <a
                href={l.path}
                hrefLang={l.hreflang}
                aria-current={on ? "true" : undefined}
                onClick={(e) => {
                  if (on) {
                    e.preventDefault();
                    setOpen(false);
                  } else e.currentTarget.href = l.path + currentSection();
                }}
                className={`flex items-center justify-between gap-3 rounded-[14px] px-3.5 py-2.5 transition-colors ${
                  on ? "bg-white/[0.07]" : "hover:bg-white/[0.05]"
                }`}
              >
                <span className="flex items-baseline gap-2.5">
                  <span lang={l.hreflang} dir={l.dir} className={`text-[15px] font-medium text-white [&:lang(ar)]:text-[17px]`}>
                    {l.name}
                  </span>
                  {l.code !== "en" && (
                    <span lang="en" dir="ltr" className="text-[12px] text-white/45">
                      {l.english}
                    </span>
                  )}
                </span>
                {on && <Check className="h-4 w-4 text-solana-cyan" strokeWidth={2.5} />}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
