import { Archivo, Geist, Geist_Mono } from "next/font/google";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-display", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--f-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });

export const latin = `${archivo.variable} ${geist.variable} ${geistMono.variable}`;
