"use client";

import React, { createContext, useContext } from "react";
import type { Locale } from "./config";
import type { Dict } from "./dict/en";

const Ctx = createContext<{ locale: Locale; d: Dict; rtl: boolean } | null>(null);

export function I18nProvider({ locale, dict, children }: { locale: Locale; dict: Dict; children: React.ReactNode }) {
  return <Ctx.Provider value={{ locale, d: dict, rtl: locale === "ar" }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n must be used inside I18nProvider");
  return v;
}

/** Renders the two inline marks dictionaries may use: **strong** and `code`. */
export function rich(s: string): React.ReactNode {
  return s.split(/(\*\*.+?\*\*|`.+?`)/g).map((part, i) => {
    if (part.startsWith("**"))
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    if (part.startsWith("`"))
      return (
        <code key={i} dir="ltr" className="figure break-words text-[0.9em] text-solana-cyan">
          {part.slice(1, -1)}
        </code>
      );
    return part;
  });
}
