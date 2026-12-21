"use client";

import React, { useEffect, useRef, useState } from "react";
import Lines from "./Lines";

/** Number that eases toward its target instead of jumping. */
function useTweened(target: number) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(target);
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 450);
      const e = 1 - Math.pow(1 - p, 4);
      const v = a + (target - a) * e;
      setValue(v);
      from.current = v;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return Math.round(value);
}

export default function FeeCalculator() {
  const [raiseSol, setRaiseSol] = useState(250);
  const [volumeUsd, setVolumeUsd] = useState(500000);

  // Same model as before: platform & locker costs avoided, fee spread (1.00% vs 0.175%) and the Genesis suite.
  const upfrontSavings = 1000;
  const lockerSavings = 500;
  const feeSpreadSavings = Math.round(volumeUsd * 0.00825);
  const genesisBonus = 7500;
  const total = upfrontSavings + lockerSavings + feeSpreadSavings + genesisBonus;
  const shown = useTweened(total);

  const raisePct = ((raiseSol - 50) / (2000 - 50)) * 100;
  const volPct = ((volumeUsd - 100000) / (5000000 - 100000)) * 100;

  const rows = [
    { k: "Upfront platform cost", v: "0 SOL", note: "$1,000 avoided" },
    { k: "Liquidity locker", v: "Included", note: "$500 avoided" },
    { k: "Fee spread, 0.175% vs 1.00%", v: `$${feeSpreadSavings.toLocaleString("en-US")}`, note: "on 30-day volume" },
    { k: "Genesis utility suite", v: "$7,500", note: "Genesis partners" },
  ];

  return (
    <section id="calculator" className="relative border-t border-white/[0.08] py-24 md:py-36" aria-labelledby="calc-title">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Lines
          id="calc-title"
          className="display text-[clamp(2.4rem,5.6vw,4.6rem)] text-white"
          lines={["What you keep", "by launching here."]}
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-12" data-reveal="fade">
          <div className="panel p-6 sm:p-10 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="raise-slider" className="text-[15px] font-medium text-white">
                  Presale raise target
                </label>
                <span className="figure text-[20px] text-white">{raiseSol.toLocaleString("en-US")} SOL</span>
              </div>
              <input
                id="raise-slider"
                type="range"
                min="50"
                max="2000"
                step="25"
                value={raiseSol}
                onChange={(e) => setRaiseSol(Number(e.target.value))}
                className="range mt-5 w-full cursor-pointer touch-none"
                style={{ ["--fill" as string]: `${raisePct}%` }}
              />
              <div className="figure mt-2 flex justify-between text-[12px] text-white/40">
                <span>50 SOL</span>
                <span>2,000 SOL</span>
              </div>
            </div>

            <div className="mt-10">
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="volume-slider" className="text-[15px] font-medium text-white">
                  Expected 30-day trading volume
                </label>
                <span className="figure text-[20px] text-white">${volumeUsd.toLocaleString("en-US")}</span>
              </div>
              <input
                id="volume-slider"
                type="range"
                min="100000"
                max="5000000"
                step="100000"
                value={volumeUsd}
                onChange={(e) => setVolumeUsd(Number(e.target.value))}
                className="range mt-5 w-full cursor-pointer touch-none"
                style={{ ["--fill" as string]: `${volPct}%` }}
              />
              <div className="figure mt-2 flex justify-between text-[12px] text-white/40">
                <span>$100K</span>
                <span>$5.0M</span>
              </div>
            </div>

            <p className="mt-10 border-t border-white/[0.08] pt-6 text-[13px] leading-relaxed text-white/45">
              Estimate only. Compared with typical launch costs, third-party locker fees and a 1.00% trading fee.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-[20px] bg-white p-6 text-black sm:p-10 lg:col-span-6">
            <div>
              <p className="text-[15px] font-medium text-black/60">Estimated founder capital saved</p>
              <p className="display mt-3 text-[clamp(3.2rem,7vw,5.6rem)] tabular-nums" aria-live="polite">
                ${shown.toLocaleString("en-US")}
              </p>
            </div>
            <dl className="mt-10">
              {rows.map((r) => (
                <div key={r.k} className="flex items-baseline justify-between gap-4 border-t border-black/10 py-3.5">
                  <dt className="text-[14px] text-black/70">
                    {r.k}
                    <span className="ml-2 text-[12px] text-black/40">{r.note}</span>
                  </dt>
                  <dd className="figure text-[15px] font-semibold">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
