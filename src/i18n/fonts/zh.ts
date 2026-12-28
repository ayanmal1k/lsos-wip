import { Noto_Sans_SC } from "next/font/google";
import { latin } from "./latin";

// Served in unicode-range slices, so the browser only fetches the characters on the page
const noto = Noto_Sans_SC({ weight: "variable", preload: false, variable: "--f-script", display: "swap" });

export const zhFonts = `${latin} ${noto.variable}`;
