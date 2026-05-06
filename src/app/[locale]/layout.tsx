import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { DictionaryProvider } from "@/lib/i18n/dictionary-context";
import { isLocale, locales, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { siteConfig } from "@/lib/site-config";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const title = `${siteConfig.name} — ${dict.meta.siteRole}`;
  const description = dict.meta.siteDescription;
  const localeUrl = `${siteConfig.url}/${locale}`;

  const languages = Object.fromEntries(
    locales.map((loc) => [localeMeta[loc].htmlLang, `${siteConfig.url}/${loc}`]),
  );

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: `%s — ${siteConfig.name}` },
    description,
    keywords: [...dict.meta.keywords],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    alternates: {
      canonical: `/${locale}`,
      languages,
    },
    openGraph: {
      type: "website",
      locale: localeMeta[locale].htmlLang,
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => localeMeta[l].htmlLang),
      url: localeUrl,
      title,
      description,
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);

  return (
    <DictionaryProvider locale={locale} dictionary={dictionary}>
      <div className="relative flex min-h-svh flex-col">
        <SiteHeader dictionary={dictionary} locale={locale} />
        <main className="flex-1">{children}</main>
        <SiteFooter dictionary={dictionary} locale={locale} />
      </div>
    </DictionaryProvider>
  );
}
