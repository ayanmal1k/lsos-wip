import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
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

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://launchsafeonsolana.com"),
  applicationName: "Launch Safe on Solana",
  title: "Launch Safe on Solana (LSOS) | LaunchSafeOnSolana",
  description:
    "Launch Safe on Solana (LaunchSafeOnSolana / LSOS) — Anti-MEV Solana launchpad with 0.175% pools, Jito bundles & Streamflow locks. Mainnet Q3 / Q4 2027.",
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
      "Official coming soon portal for Launch Safe on Solana (launchsafeonsolana.com). Sovereign Anti-MEV Launchpad with Standalone Liquidity Pools & Programmatic Streamflow Locks. Launching Q3 / Q4 2027.",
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
      "Sovereign anti-MEV Solana launchpad with standalone 0.175% pools, private Jito bundles, and programmatic Streamflow locks. Mainnet Q3 / Q4 2027.",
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
        "Official coming soon site for Launch Safe on Solana (LSOS) — sovereign anti-MEV Solana launchpad launching on mainnet in Q3 / Q4 2027.",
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
            text: "Launch Safe on Solana (LSOS, available at launchsafeonsolana.com) is a sovereign anti-MEV Solana launchpad launching on mainnet in Q3 / Q4 2027. It provides standalone 0.175% liquidity pools, private Jito validator bundles, programmatic Streamflow locks, and on-chain Anti-Clone Ticker Protection.",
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
            text: "LSOS launches 4 dedicated liquidity pools with MM volume bots (SOL, USDC, Base and BNB Chain), each with a flat 0.175% transaction fee, leaving 99.825% of trading volume inside the project's pool.",
          },
        },
        {
          "@type": "Question",
          name: "How do Streamflow locks and private Jito bundles protect investors?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Private Jito validator bundles: deployments bypass the public Solana mempool, so frontrunning and sandwich bots never see them in block 0. Streamflow locks: 70% of raised liquidity is locked forever when the pool is created, team tokens are locked for 1 full year, and every other tokenomics allocation vests on Streamflow. LSOS's own 1.5% fair launch / 7% presale fee tokens are locked for 1 full year on Streamflow, so LSOS can never dump on the chart.",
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
      suppressHydrationWarning
      className={`${lsosTech.variable} ${archivo.variable} ${geist.variable} ${geistMono.variable} dark`}
    >
      <body className="grain min-h-screen bg-background font-sans text-foreground antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion');setTimeout(function(){document.documentElement.classList.remove('js-motion')},4000)}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
      </body>
    </html>
  );
}
