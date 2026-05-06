import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { CaseCard } from "@/components/portfolio/case-card";
import { FadeIn } from "@/components/motion/fade-in";
import { getFeaturedCases } from "@/lib/mdx";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";

type SectionProps = {
  dictionary: Dictionary;
  locale: Locale;
};

export function PortfolioPreviewSection({ dictionary, locale }: SectionProps) {
  const cases = getFeaturedCases(3);
  if (cases.length === 0) return null;

  const t = dictionary.portfolioPreview;

  return (
    <section className="border-b border-border/60 py-20 sm:py-24" id="portfolio">
      <Container>
        <FadeIn className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex max-w-xl flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {t.eyebrow}
            </span>
            <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl">
              {t.title}
            </h2>
          </div>
          <Link
            href={localizedHref("/portfolio", locale)}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
          >
            {t.allCases}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </FadeIn>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => (
            <FadeIn key={c.slug} delay={i * 0.05}>
              <CaseCard caseMeta={c} dictionary={dictionary} locale={locale} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
