import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://launchsafeonsolana.com/sitemap.xml",
    host: "https://launchsafeonsolana.com",
  };
}
