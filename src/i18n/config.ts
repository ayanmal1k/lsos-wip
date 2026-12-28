export const locales = [
  { code: "en", path: "/", hreflang: "en", dir: "ltr", name: "English", english: "English", short: "EN", og: "en_US" },
  { code: "zh", path: "/zh", hreflang: "zh-Hans", dir: "ltr", name: "中文", english: "Chinese", short: "中文", og: "zh_CN" },
  { code: "ar", path: "/ar", hreflang: "ar", dir: "rtl", name: "العربية", english: "Arabic", short: "ع", og: "ar_SA" },
  { code: "es", path: "/es", hreflang: "es", dir: "ltr", name: "Español", english: "Spanish", short: "ES", og: "es_ES" },
] as const;

export type Locale = (typeof locales)[number]["code"];

export const localeInfo = (code: Locale) => locales.find((l) => l.code === code)!;

export const SITE = "https://launchsafeonsolana.com";
