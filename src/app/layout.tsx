import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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

const lsosTech = localFont({
  src: [
    {
      path: "../../public/font/LSOS-Tech-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-lsos-tech",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://launchsafeonsolana.com"),
  applicationName: "Launch Safe on Solana",
  title:
    "Launch Safe on Solana (LSOS) — LaunchSafeOnSolana | Anti-MEV Solana Launchpad",
  description:
    "Official Launch Safe on Solana (LaunchSafeOnSolana / LSOS) coming soon portal at launchsafeonsolana.com. Sovereign anti-MEV Solana launchpad with standalone 0.175% pools, private Jito validator bundles, programmatic Streamflow locks, and the $7,500 Genesis Founder Utility Suite. Launching February 1, 2027.",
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
  alternates: {
    canonical: "https://launchsafeonsolana.com",
  },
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
      "Official coming soon portal for Launch Safe on Solana (launchsafeonsolana.com). Sovereign Anti-MEV Launchpad with Standalone Liquidity Pools & Programmatic Streamflow Locks. Launching February 1, 2027.",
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
      "Sovereign anti-MEV Solana launchpad with standalone 0.175% pools, private Jito bundles, and programmatic Streamflow locks. Mainnet live February 1, 2027.",
    site: "@LSOS2026",
    creator: "@LSOS2026",
    images: ["/lsos with icon-big.png"],
  },
};

const jsonLd = {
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
      sameAs: ["https://x.com/LSOS2026", "https://t.me/lsos2026"],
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
        "Official coming soon site for Launch Safe on Solana (LSOS) — sovereign anti-MEV Solana launchpad launching February 1, 2027.",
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
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Launch Safe on Solana (LaunchSafeOnSolana / LSOS)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Launch Safe on Solana (LSOS, available at launchsafeonsolana.com) is a sovereign anti-MEV Solana launchpad launching February 1, 2027. It provides standalone 0.175% liquidity pools, private Jito validator bundles, programmatic Streamflow locks, and on-chain Anti-Clone Ticker Protection.",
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
          name: "Who is eligible for the First 10 Genesis Partner slots?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The 10 Genesis slots are reserved exclusively for Sister Tokens or utility expansions of established projects with an existing, active community (verified on X, Telegram, or Discord), with presale duration capped at a maximum of 60 days.",
          },
        },
        {
          "@type": "Question",
          name: "How does the LSOS Anti-Clone Ticker Registry protect my project?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "When your token name and ticker are registered on LSOS, they are permanently written to an immutable Anchor Program Derived Address (PDA), automatically rejecting duplicate copycat deployments.",
          },
        },
        {
          "@type": "Question",
          name: "Why does LSOS use native Standalone Liquidity Pools with a 0.175% fee?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "LSOS provides independent, sovereign AMM liquidity pools with an ultra-competitive 0.175% flat swap fee, leaving 99.825% of trading volume directly inside project pools.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lsosTech.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-solana-cyan/20 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Subtle Ambient Background Grids & Glow */}
        <div className="bg-grid-pattern pointer-events-none fixed inset-0 z-0 opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-48 left-1/2 z-0 h-[600px] w-[950px] -translate-x-1/2 rounded-full bg-gradient-to-r from-solana-cyan/10 via-solana-violet/10 to-solana-magenta/10 blur-[120px]"
        />
        <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
      </body>
    </html>
  );
}
