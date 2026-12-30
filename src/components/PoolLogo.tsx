import React from "react";
import { chainLogos } from "./ChainLogos";

export const pools = ["SOL", "USDC", "Base", "BNB Chain"] as const;

/** Chain logo at a shared size; Solana's mark needs its own dark disc. */
export default function PoolLogo({ pool, size = 32 }: { pool: (typeof pools)[number]; size?: number }) {
  const Logo = chainLogos[pool];
  if (pool !== "SOL") return <Logo size={size} />;
  return (
    <span className="grid shrink-0 place-items-center rounded-full bg-black ring-1 ring-white/10" style={{ width: size, height: size }}>
      <Logo size={size / 2} />
    </span>
  );
}
