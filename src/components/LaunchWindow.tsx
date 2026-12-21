import React from "react";

const quarters = ["Q1", "Q2", "Q3", "Q4"];

/** 2027 timeline with the Q3 / Q4 mainnet window lit. Replaces the old countdown. */
export default function LaunchWindow() {
  return (
    <div className="border-y border-white/[0.08]" data-reveal="fade">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-4">
          <p className="text-[14px] text-white/50">Mainnet launch window</p>
          <p className="display-md mt-1 text-[34px] text-white sm:text-[40px]">Q3 / Q4 2027</p>
          <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-white/55">
            All 4 pools, MM volume bots, free burn and airdrop tools, the complete testnet and the first
            10 Genesis partners go live together.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="relative">
            {/* Now marker */}
            <div className="mb-3 flex items-center gap-2 text-[12px] text-white/55">
              <span className="h-1.5 w-1.5 rounded-full bg-solana-cyan" />
              Now: devnet sandbox, Dec 2026
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {quarters.map((q, i) => {
                const lit = i >= 2;
                return (
                  <div key={q} className="relative">
                    <div className="relative h-14 overflow-hidden rounded-lg bg-white/[0.04] sm:h-16">
                      {lit && (
                        <div
                          data-fill
                          className="absolute inset-0 origin-left"
                          style={{
                            background:
                              i === 2
                                ? "linear-gradient(90deg,#00f4fd,#0569ff)"
                                : "linear-gradient(90deg,#5922f6,#db15f2)",
                          }}
                        />
                      )}
                      <span
                        className={`figure absolute left-3 top-1/2 -translate-y-1/2 text-[15px] font-semibold ${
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
            <div className="mt-3 grid grid-cols-4 gap-1.5 text-[12px] text-white/40">
              <span>Jan</span>
              <span>Apr</span>
              <span className="text-white/70">Jul · window opens</span>
              <span className="text-right">Dec 2027</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
