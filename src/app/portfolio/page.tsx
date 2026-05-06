import * as React from "react";
import type { Metadata } from "next";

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
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Портфолио",
  description: `Кейсы ${siteConfig.name}: Telegram-боты, чат-виджеты, парсеры и автоматизации для малого бизнеса.`,
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: `Портфолио — ${siteConfig.name}`,
    description: `Кейсы Telegram-ботов, чат-виджетов, парсеров и автоматизаций.`,
    url: "/portfolio",
    type: "website",
  },
};

type PortfolioPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function PortfolioPage({
  searchParams,
}: PortfolioPageProps) {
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
          Портфолио
        </span>
        <h1 className="text-balance text-4xl font-medium tracking-tight sm:text-5xl">
          Кейсы из реальных проектов
        </h1>
        <p className="text-pretty text-muted-foreground">
          Малый и средний бизнес. Каждый кейс — про конкретную боль клиента и
          измеримый результат, а не про красивые технологии.
        </p>
      </FadeIn>

      <div className="mt-10">
        <CategoryFilter counts={counts} total={allCases.length} />
      </div>

      {visible.length === 0 ? (
        <p className="mt-12 text-sm text-muted-foreground">
          В этой категории пока нет опубликованных кейсов.
        </p>
      ) : (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c, i) => (
            <FadeIn key={c.slug} delay={i * 0.04}>
              <CaseCard caseMeta={c} />
            </FadeIn>
          ))}
        </div>
      )}
    </Container>
  );
}
