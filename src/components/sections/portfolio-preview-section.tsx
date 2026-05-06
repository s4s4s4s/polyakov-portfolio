import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { CaseCard } from "@/components/portfolio/case-card";
import { FadeIn } from "@/components/motion/fade-in";
import { getFeaturedCases } from "@/lib/mdx";

export function PortfolioPreviewSection() {
  const cases = getFeaturedCases(3);

  if (cases.length === 0) return null;

  return (
    <section className="border-b border-border/60 py-20 sm:py-24" id="portfolio">
      <Container>
        <FadeIn className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex max-w-xl flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Кейсы
            </span>
            <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl">
              Что уже работает в продакшене
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
          >
            Все кейсы
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </FadeIn>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => (
            <FadeIn key={c.slug} delay={i * 0.05}>
              <CaseCard caseMeta={c} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
