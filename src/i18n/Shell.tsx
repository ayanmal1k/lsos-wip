import localFont from "next/font/local";
import "@/app/globals.css";
import { localeInfo, type Locale } from "./config";
import type { Dict } from "./dict/en";
import { makeJsonLd } from "./seo";

const lsosTech = localFont({
  src: [{ path: "../../public/font/LSOS-Tech-Regular.ttf", weight: "400", style: "normal" }],
  variable: "--font-lsos-tech",
  display: "swap",
});

/** The <html> document shared by every language. */
export default function Shell({
  locale,
  dict,
  fonts,
  children,
}: {
  locale: Locale;
  dict: Dict;
  fonts: string;
  children: React.ReactNode;
}) {
  const info = localeInfo(locale);
  return (
    <html lang={info.hreflang} dir={info.dir} data-locale={locale} suppressHydrationWarning className={`${lsosTech.variable} ${fonts} dark`}>
      <body className="grain min-h-screen bg-background font-sans text-foreground antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion');setTimeout(function(){document.documentElement.classList.remove('js-motion')},4000)}",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(makeJsonLd(locale, dict)) }} />
        <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
      </body>
    </html>
  );
}
