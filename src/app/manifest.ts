import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Launch Safe on Solana (LSOS)",
    short_name: "LSOS",
    description:
      "Launch Safe on Solana (LaunchSafeOnSolana / LSOS) — Sovereign Anti-MEV Solana Launchpad launching February 1, 2027.",
    start_url: "/",
    display: "standalone",
    background_color: "#040407",
    theme_color: "#040407",
    icons: [
      {
        src: "/lsos-svg-icon-acc.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/lsos-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
