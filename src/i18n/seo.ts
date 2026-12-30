import type { Metadata, Viewport } from "next";
import { locales, localeInfo, SITE, type Locale } from "./config";
import type { Dict } from "./dict/en";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#040407" },
    { media: "(prefers-color-scheme: dark)", color: "#040407" },
  ],
  colorScheme: "dark",
};

const languages = Object.fromEntries([
  ...locales.map((l) => [l.hreflang, SITE + (l.path === "/" ? "" : l.path)]),
  ["x-default", SITE],
]);

const base: Metadata = {
  metadataBase: new URL("https://launchsafeonsolana.com"),
  applicationName: "Launch Safe on Solana",
  title: "Launch Safe on Solana (LSOS) | LaunchSafeOnSolana",
  description:
    "Launch Safe on Solana (LaunchSafeOnSolana / LSOS) — Anti-MEV Solana launchpad with 0.175% pools, Jito bundles & Streamflow locks. Mainnet Q1 2028.",
  keywords: [
    "Launch Safe on Solana",
    "launchsafeonsolana",
    "launchsafeonsolana.com",
    "LSOS",
    "LSOS launchpad",
    "LSOS Solana",
    "Solana launchpad",
    "anti-MEV Solana launchpad",
    "Jito bundle launchpad",
    "Streamflow liquidity lock",
    "Solana presale launchpad",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/lsos-svg-icon-acc.svg",
    apple: "/lsos-icon.png",
  },
  openGraph: {
    title: "Launch Safe on Solana (LSOS) — LaunchSafeOnSolana",
    description:
      "Official coming soon portal for Launch Safe on Solana (launchsafeonsolana.com). Sovereign Anti-MEV Launchpad with Standalone Liquidity Pools & Programmatic Streamflow Locks. Launching Q1 2028.",
    url: "https://launchsafeonsolana.com",
    siteName: "Launch Safe on Solana (LaunchSafeOnSolana)",
    images: [
      {
        url: "/lsos with icon-big.png",
        width: 1500,
        height: 500,
        alt: "LSOS — Launch Safe on Solana",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Launch Safe on Solana (LSOS) — LaunchSafeOnSolana",
    description:
      "Sovereign anti-MEV Solana launchpad with standalone 0.175% pools, private Jito bundles, and programmatic Streamflow locks. Mainnet Q1 2028.",
    site: "@LSOS2026",
    creator: "@LSOS2026",
    images: ["/lsos with icon-big.png"],
  },
};

export function makeMetadata(locale: Locale, d: Dict): Metadata {
  const info = localeInfo(locale);
  const url = SITE + (info.path === "/" ? "" : info.path);
  const alternates = { canonical: url, languages };
  if (locale === "en") return { ...base, alternates };
  const { title, description } = { title: strip(d.meta.title), description: strip(d.meta.description) };
  return {
    ...base,
    title,
    description,
    alternates,
    openGraph: { ...base.openGraph, title, description, url, locale: info.og },
    twitter: { ...base.twitter, title, description },
  };
}

/** Plain text for search engines: no markup or bidi control characters. */
const strip = (s: string) => s.replace(/\*\*|`|[\u2066-\u2069]/g, "").replace(/\u00a0/g, " ");

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://launchsafeonsolana.com/#organization",
      name: "Launch Safe on Solana",
      alternateName: ["LaunchSafeOnSolana", "LSOS", "launchsafeonsolana.com"],
      url: "https://launchsafeonsolana.com",
      logo: {
        "@type": "ImageObject",
        url: "https://launchsafeonsolana.com/lsos-icon.png",
      },
      sameAs: ["https://x.com/LSOS2026", "https://t.me/lsoscommunity"],
      contactPoint: {
        "@type": "ContactPoint",
        email: "Contact@launchsafeonsolana.com",
        contactType: "customer support",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://launchsafeonsolana.com/#website",
      url: "https://launchsafeonsolana.com",
      name: "Launch Safe on Solana",
      alternateName: ["LaunchSafeOnSolana", "LSOS"],
      description:
        "Official coming soon site for Launch Safe on Solana (LSOS) — sovereign anti-MEV Solana launchpad launching on mainnet in Q1 2028.",
      publisher: {
        "@id": "https://launchsafeonsolana.com/#organization",
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "Launch Safe on Solana (LSOS)",
      alternateName: "LaunchSafeOnSolana",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web, Solana, Android",
      url: "https://launchsafeonsolana.com",
      description:
        "Anti-MEV Solana launchpad engineered with standalone 0.175% AMM liquidity pools, private Jito validator bundles, Streamflow locks, and on-chain Anti-Clone Ticker Protection.",
    },
  ],
};

const englishFaq = {
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Launch Safe on Solana (LaunchSafeOnSolana / LSOS)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Launch Safe on Solana (LSOS, available at launchsafeonsolana.com) is a sovereign anti-MEV Solana launchpad launching on mainnet in Q1 2028. It provides standalone 0.175% liquidity pools, private Jito validator bundles, programmatic Streamflow locks, and on-chain Anti-Clone Ticker Protection.",
      },
    },
    {
      "@type": "Question",
      name: "Can a fair launch or presale be created without agreeing to the terms and conditions?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Strictly No. Every project creator and deployer must explicitly check the mandatory confirmation box agreeing to the LSOS Protocol Terms & Conditions and Security Standards before contract initialization is allowed.",
      },
    },
    {
      "@type": "Question",
      name: "Who is eligible for the first 10 Genesis partner slots?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The 10 Genesis slots are reserved for sister tokens or utility expansions of established projects with an existing, active community on X, Telegram or Discord. Presales on LSOS run for a maximum of 60 days, for Genesis partners and every project after them.",
      },
    },
    {
      "@type": "Question",
      name: "How does the LSOS anti-clone ticker registry protect my project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "When your token name and ticker are registered on LSOS, they are permanently written to an immutable Anchor Program Derived Address (PDA), automatically rejecting duplicate copycat deployments.",
      },
    },
    {
      "@type": "Question",
      name: "Why does LSOS use standalone liquidity pools with a 0.175% fee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "LSOS launches 4 dedicated liquidity pools with an Automated Liquidity Engine (SOL, USDC, Base and BNB Chain), each with a flat 0.175% transaction fee, leaving 99.825% of trading volume inside the project's pool.",
      },
    },
    {
      "@type": "Question",
      name: "How do Streamflow locks and private Jito bundles protect investors?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Private Jito validator bundles: deployments bypass the public Solana mempool, so frontrunning and sandwich bots never see them in block 0. Streamflow locks: 70% of the presale funds go into the LP and 100% of the LP is locked forever. The other 30% vests to the team over 3 months. Team tokens are locked for 1 full year, and every other tokenomics allocation vests on Streamflow. LSOS's own 1.5% fair launch / 7% presale fee tokens are locked for 1 full year on Streamflow, so LSOS can never dump on the chart.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a presale and a fair launch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fair launch: you set the tokenomics, choose a launch time and a pool (SOL, USDC, Base or BNB Chain), then fund the pool with your tokens and at least $2,500 in that pool's currency. There is no presale round, and the LSOS token fee is 1.5%. Presale: buyers fund the launch first, with a softcap, a hardcap and a maximum of 60 days. 70% of the raise goes into the pool and 30% vests to the team over 3 months. The LSOS token fee is 7%. In both cases LSOS takes 0% of the funds, team tokens are locked for 1 year and every other allocation vests.",
      },
    },
    {
      "@type": "Question",
      name: "What happens if a presale misses its softcap?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every presale has its softcap checked on day 7. If the softcap has not been reached by then, the presale fails for lack of interest and the non-custodial refund button unlocks immediately, so investors can take back 100% of their SOL from the contract without the creator. This applies to every presale, all of which run for a maximum of 60 days.",
      },
    },
  ],
};

export function makeJsonLd(locale: Locale, d: Dict) {
  const faq =
    locale === "en"
      ? englishFaq
      : {
          "@type": "FAQPage",
          inLanguage: localeInfo(locale).hreflang,
          mainEntity: d.faq.items.map((f) => ({
            "@type": "Question",
            name: strip(f.q),
            acceptedAnswer: { "@type": "Answer", text: strip(f.a.join(" ")) },
          })),
        };
  return { ...graph, "@graph": [...graph["@graph"], faq] };
}
