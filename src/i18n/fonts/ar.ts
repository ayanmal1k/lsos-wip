import { Alexandria, Archivo, Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";

// adjustFontFallback is off here: the generated fallback is Arial, which has
// Arabic glyphs of its own and would win over the Arabic families below.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-display", display: "swap", adjustFontFallback: false });
const geist = Geist({ subsets: ["latin"], variable: "--f-sans", display: "swap", adjustFontFallback: false });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap", adjustFontFallback: false });
const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--f-script", display: "swap", adjustFontFallback: false });
const alexandria = Alexandria({ subsets: ["arabic"], variable: "--f-script-display", display: "swap", adjustFontFallback: false });

export const arFonts = [archivo, geist, geistMono, plex, alexandria].map((f) => f.variable).join(" ");
