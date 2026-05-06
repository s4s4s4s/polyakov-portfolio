import { NextResponse, type NextRequest } from "next/server";

import {
  defaultLocale,
  detectLocaleFromAcceptLanguage,
  isLocale,
  locales,
  type Locale,
} from "@/lib/i18n/config";

const LOCALE_COOKIE = "NEXT_LOCALE";
const SKIP_PREFIXES = ["/_next", "/api", "/static"];
const SKIP_EXACT = ["/sitemap.xml", "/robots.txt", "/favicon.ico"];

function pathnameHasLocale(pathname: string): Locale | null {
  for (const loc of locales) {
    if (pathname === `/${loc}` || pathname.startsWith(`/${loc}/`)) {
      return loc;
    }
  }
  return null;
}

function shouldSkip(pathname: string): boolean {
  if (SKIP_EXACT.includes(pathname)) return true;
  if (SKIP_PREFIXES.some((p) => pathname.startsWith(p))) return true;
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) return true;
  return false;
}

function pickLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(cookieLocale)) return cookieLocale;

  const detected = detectLocaleFromAcceptLanguage(
    request.headers.get("accept-language"),
  );
  return detected ?? defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (shouldSkip(pathname)) {
    return;
  }

  const locale = pathnameHasLocale(pathname);

  if (locale) {
    const headers = new Headers(request.headers);
    headers.set("x-locale", locale);
    const response = NextResponse.next({ request: { headers } });
    response.headers.set("x-locale", locale);
    return response;
  }

  const target = pickLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${target}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/|api/|.*\\.).*)"],
};
