import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { CaseCard } from "@/components/portfolio/case-card";
import { CategoryFilter } from "@/components/portfolio/category-filter";
import { FadeIn } from "@/components/motion/fade-in";
import { getAllCases } from "@/lib/mdx";
import {
  CASE_CATEGORIES,
  type CaseCategory,
  isCaseCategory,
} from "@/types/case";
import { isLocale, locales, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { siteConfig } from "@/lib/site-config";

type PortfolioPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  const languages = Object.fromEntries(
    locales.map((loc) => [
      localeMeta[loc].htmlLang,
      `${siteConfig.url}/${loc}/portfolio`,
    ]),
  );

  return {
    title: dict.portfolio.metaTitle,
    description: dict.portfolio.metaDescription,
    alternates: {
      canonical: `/${locale}/portfolio`,
      languages,
    },
    openGraph: {
      title: `${dict.portfolio.metaTitle} — ${siteConfig.name}`,
      description: dict.portfolio.metaDescription,
      url: `/${locale}/portfolio`,
      type: "website",
    },
  };
}

export default async function PortfolioPage({
  params,
  searchParams,
}: PortfolioPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);
  const { category } = await searchParams;
  const allCases = getAllCases();

  const counts = CASE_CATEGORIES.reduce<Record<CaseCategory, number>>(
    (acc, cat) => {
      acc[cat] = allCases.filter((c) => c.category === cat).length;
      return acc;
    },
    { "telegram-bot": 0, "chat-widget": 0, parser: 0, automation: 0 },
  );

  const activeCategory =
    typeof category === "string" && isCaseCategory(category) ? category : null;

  const visible = activeCategory
    ? allCases.filter((c) => c.category === activeCategory)
    : allCases;

  return (
    <Container className="py-16 sm:py-20">
      <FadeIn className="flex max-w-2xl flex-col gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {dictionary.portfolio.eyebrow}
        </span>
        <h1 className="text-balance text-4xl font-medium tracking-tight sm:text-5xl">
          {dictionary.portfolio.title}
        </h1>
        <p className="text-pretty text-muted-foreground">
          {dictionary.portfolio.subtitle}
        </p>
      </FadeIn>

      <div className="mt-10">
        <CategoryFilter counts={counts} total={allCases.length} />
      </div>

      {visible.length === 0 ? (
        <p className="mt-12 text-sm text-muted-foreground">
          {dictionary.portfolio.emptyState}
        </p>
      ) : (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c, i) => (
            <FadeIn key={c.slug} delay={i * 0.04}>
              <CaseCard caseMeta={c} dictionary={dictionary} locale={locale} />
            </FadeIn>
          ))}
        </div>
      )}
    </Container>
  );
}
