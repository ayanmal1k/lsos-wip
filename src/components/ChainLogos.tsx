import React, { useId } from "react";

/**
 * Chain brand marks as inline SVG. Each accepts x/y/size so it can sit
 * inside another SVG (scenes) or stand alone in HTML (chips, marquee).
 */
type LogoProps = { size?: number; x?: number; y?: number; className?: string; title?: string };

function Frame({ size = 24, x, y, className, title, viewBox, children }: LogoProps & { viewBox: string; children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      x={x}
      y={y}
      viewBox={viewBox}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {children}
    </svg>
  );
}

export function SolanaLogo(props: LogoProps) {
  const id = useId().replace(/:/g, "") + "sol";
  return (
    <Frame {...props} viewBox="0 -43 397.7 397.7">
      <defs>
        <linearGradient id={id} x1="360.9" y1="-37.5" x2="141.2" y2="383.3" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00FFA3" />
          <stop offset="1" stopColor="#DC1FFF" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id})`}
        d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7z"
      />
      <path
        fill={`url(#${id})`}
        d="M64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z"
      />
      <path
        fill={`url(#${id})`}
        d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z"
      />
    </Frame>
  );
}

export function UsdcLogo(props: LogoProps) {
  return (
    <Frame {...props} viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="#2775CA" />
      <path d="M12.6 7.2A9.6 9.6 0 0 0 12.6 24.8" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M19.4 7.2A9.6 9.6 0 0 1 19.4 24.8" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M19 12.6c0-1.5-1.2-2.3-3-2.3s-3 .9-3 2.2c0 3.2 6 1.8 6 5.1 0 1.4-1.3 2.4-3 2.4s-3.1-.9-3.1-2.4M16 8.8v14.4"
        fill="none"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Frame>
  );
}

export function BaseLogo(props: LogoProps) {
  return (
    <Frame {...props} viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="#0052FF" />
      <path d="M15.97 27C22.06 27 27 22.08 27 16S22.06 5 15.97 5C10.2 5 5.47 9.43 5 15.06h14.58v1.88H5C5.47 22.57 10.2 27 15.97 27z" fill="#fff" />
    </Frame>
  );
}

export function BnbLogo(props: LogoProps) {
  return (
    <Frame {...props} viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="#F0B90B" />
      <g fill="#fff">
        <path d="M16 6.2l3.7 3.7-1.9 1.9L16 10l-1.8 1.8-1.9-1.9z" />
        <path d="M16 25.8l-3.7-3.7 1.9-1.9L16 22l1.8-1.8 1.9 1.9z" />
        <path d="M16 13.2l2.8 2.8-2.8 2.8-2.8-2.8z" />
        <path d="M9.9 14.1l1.9 1.9-1.9 1.9L8 16z" />
        <path d="M22.1 14.1L24 16l-1.9 1.9-1.9-1.9z" />
      </g>
    </Frame>
  );
}

export const chainLogos = {
  SOL: SolanaLogo,
  USDC: UsdcLogo,
  Base: BaseLogo,
  "BNB Chain": BnbLogo,
} as const;
