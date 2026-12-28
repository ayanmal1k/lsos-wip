import type { MetadataRoute } from "next";
import { locales, SITE } from "@/i18n/config";

const url = (path: string) => SITE + (path === "/" ? "" : path);

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l.hreflang, url(l.path)]));
  return locales.map((l) => ({
    url: url(l.path),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: l.code === "en" ? 1.0 : 0.8,
    alternates: { languages },
  }));
}
