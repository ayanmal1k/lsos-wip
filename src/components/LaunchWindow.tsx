"use client";

import React from "react";
import { useI18n } from "@/i18n/context";

const quarters = ["Q1", "Q2", "Q3", "Q4", "Q1"];
const fills: Record<number, string> = {
  2: "linear-gradient(var(--to-end),#00f4fd,#0590ff)",
  3: "linear-gradient(var(--to-end),#0590ff,#0569ff)",
  4: "linear-gradient(var(--to-end),#5922f6,#db15f2)",
};

/** 2027 through Q1 2028: public testnet in Q3 / Q4, then mainnet. */
export default function LaunchWindow() {
  const { d } = useI18n();
  return (
    <div className="border-y border-white/[0.08]" data-reveal="fade">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-4">
          <p className="text-[14px] text-white/50">{d.window.label}</p>
          <p className="display-md mt-1 text-[34px] text-white sm:text-[40px]">{d.common.window}</p>
          <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-white/55">
            {d.window.text}
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="relative">
            {/* Now marker */}
            <div className="mb-3 flex items-center gap-2 text-[12px] text-white/55">
              <span className="h-1.5 w-1.5 rounded-full bg-solana-cyan" />
              {d.window.now}
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {quarters.map((q, i) => {
                const lit = i in fills;
                return (
                  <div key={i} className="relative">
                    <div className="relative h-14 overflow-hidden rounded-lg bg-white/[0.04] sm:h-16">
                      {lit && (
                        <div
                          data-fill
                          className="absolute inset-0 origin-left"
                          style={{
                            background: fills[i],
                          }}
                        />
                      )}
                      <span
                        className={`figure absolute start-3 top-1/2 -translate-y-1/2 text-[15px] font-semibold ${
                          lit ? "text-black" : "text-white/40"
                        }`}
                      >
                        {q}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-5 gap-1.5 text-[12px] leading-snug text-white/40">
              <span className="col-span-2">2027</span>
              <span className="col-span-2 pe-2 text-white/75">{d.window.testnet}</span>
              <span className="text-white">
                {d.window.mainnet} <bdi>2028</bdi>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
