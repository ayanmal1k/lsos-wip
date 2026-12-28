"use client";

import React, { useLayoutEffect, useRef } from "react";
import { useI18n } from "@/i18n/context";

type TextProps = Omit<React.SVGProps<SVGTextElement>, "ref"> & {
  x: number | string;
  y: number | string;
  /** Widest the text may get, in viewBox units; it shrinks to fit. */
  max?: number;
};

const swap = { start: "end", end: "start", middle: "middle" } as const;

/** Flips a diagram horizontally for right-to-left languages. */
export function Mirror({ w, children }: { w: number; children: React.ReactNode }) {
  const { rtl } = useI18n();
  return <g transform={rtl ? `translate(${w} 0) scale(-1 1)` : undefined}>{children}</g>;
}

/** Keeps marks that have a fixed handedness (ticks, logos) upright inside <Mirror>. */
export function Upright({ cx, children }: { cx: number; children: React.ReactNode }) {
  const { rtl } = useI18n();
  return <g transform={rtl ? `translate(${2 * cx} 0) scale(-1 1)` : undefined}>{children}</g>;
}

/** SVG text that stays readable inside <Mirror> and never outgrows its box. */
export function T({ x, y, max, textAnchor = "start", letterSpacing, children, ...rest }: TextProps) {
  const { rtl, locale } = useI18n();
  const ref = useRef<SVGTextElement>(null);
  const size = Number(rest.fontSize);
  const text = React.Children.toArray(children).join("");
  const arabic = /[\u0600-\u06FF]/.test(text);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !max) return;
    const fit = () => {
      el.style.fontSize = "";
      const w = el.getComputedTextLength();
      if (w > max) el.style.fontSize = `${(size * max) / w}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [max, size, text]);

  const shared = {
    ...rest,
    ref,
    // Mono is a Latin voice: Chinese and Arabic labels read better in the text face
    fontFamily: /[\u0600-\u06FF\u4E00-\u9FFF]/.test(text) ? "var(--font-sans)" : rest.fontFamily,
    letterSpacing: locale === "en" || locale === "es" ? letterSpacing : undefined,
    children: arabic ? `\u2067${text}\u2069` : text,
  };
  if (!rtl) return <text x={x} y={y} textAnchor={textAnchor} {...shared} />;
  return (
    <text
      x={0}
      y={0}
      transform={`translate(${x} ${y}) scale(-1 1)`}
      textAnchor={swap[textAnchor as keyof typeof swap]}
      {...shared}
    />
  );
}
