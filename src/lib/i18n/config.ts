export const locales = ["ru", "en", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ru";

export const localeMeta: Record<
  Locale,
  { native: string; english: string; flag: string; htmlLang: string }
> = {
  ru: { native: "Русский", english: "Russian", flag: "RU", htmlLang: "ru-RU" },
  en: { native: "English", english: "English", flag: "EN", htmlLang: "en" },
  de: { native: "Deutsch", english: "German", flag: "DE", htmlLang: "de-DE" },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function detectLocaleFromAcceptLanguage(header: string | null): Locale | null {
  if (!header) return null;
  const tags = header
    .split(",")
    .map((t) => t.split(";")[0]?.trim().toLowerCase())
    .filter((t): t is string => Boolean(t));
  for (const tag of tags) {
    const primary = tag.split("-")[0];
    if (primary && isLocale(primary)) return primary;
  }
  return null;
}

export function withoutLocalePrefix(pathname: string): string {
  for (const loc of locales) {
    if (pathname === `/${loc}`) return "/";
    if (pathname.startsWith(`/${loc}/`)) return pathname.slice(loc.length + 1);
  }
  return pathname;
}

export function localizedHref(href: string, locale: Locale): string {
  if (/^https?:\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return href;
  }
  const normalized = href.startsWith("/") ? href : `/${href}`;
  if (normalized === "/") return `/${locale}`;
  return `/${locale}${normalized}`;
}
