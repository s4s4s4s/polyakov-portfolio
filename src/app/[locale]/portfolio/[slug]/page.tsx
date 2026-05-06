import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { compileMDX } from "next-mdx-remote/rsc";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { TelegramButton } from "@/components/cta/telegram-button";
import { getMdxComponents } from "@/mdx-components";
import { getAllCases, getCaseBySlug } from "@/lib/mdx";
import {
  defaultLocale,
  isLocale,
  locales,
  localeMeta,
  localizedHref,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllCases().map((c) => ({ locale, slug: c.slug })),
  );
}

type CasePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({
  params,
}: CasePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const caseFull = getCaseBySlug(slug);
  if (!caseFull) return {};

  const languages = Object.fromEntries(
    locales.map((loc) => [
      localeMeta[loc].htmlLang,
      `${siteConfig.url}/${loc}/portfolio/${slug}`,
    ]),
  );

  return {
    title: caseFull.title,
    description: caseFull.summary,
    alternates: {
      canonical: `/${locale}/portfolio/${caseFull.slug}`,
      languages,
    },
    openGraph: {
      title: caseFull.title,
      description: caseFull.summary,
      url: `/${locale}/portfolio/${caseFull.slug}`,
      type: "article",
      publishedTime: caseFull.date,
    },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);
  const caseFull = getCaseBySlug(slug);
  if (!caseFull) notFound();

  const { content } = await compileMDX({
    source: caseFull.content,
    components: getMdxComponents(),
    options: { parseFrontmatter: false },
  });

  const showRussianContentNotice =
    locale !== defaultLocale && dictionary.case.russianContentNotice.length > 0;

  return (
    <article className="pb-24">
      <Container size="narrow" className="pt-12 sm:pt-16">
        <Link
          href={localizedHref("/portfolio", locale)}
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft
            className="size-4 transition-transform group-hover:-translate-x-0.5"
            aria-hidden
          />
          {dictionary.case.backToList}
        </Link>

        <FadeIn className="mt-8 flex flex-col gap-5">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            {dictionary.caseCategories[caseFull.category]}
          </span>
          <h1 className="text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {caseFull.title}
          </h1>
          <p className="text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            {caseFull.summary}
          </p>
        </FadeIn>

        <dl className="mt-8 grid gap-4 border-y border-border/60 py-6 text-sm sm:grid-cols-3">
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {dictionary.case.client}
            </dt>
            <dd className="text-foreground">{caseFull.client}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {dictionary.case.period}
            </dt>
            <dd className="text-foreground">{caseFull.period}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {dictionary.case.stack}
            </dt>
            <dd className="font-mono text-xs leading-5 text-foreground">
              {caseFull.stack.join(" · ")}
            </dd>
          </div>
        </dl>

        {showRussianContentNotice ? (
          <p
            className="mt-6 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3 text-xs text-muted-foreground"
            role="note"
          >
            {dictionary.case.russianContentNotice}
          </p>
        ) : null}

        <div className="mt-2" lang={showRussianContentNotice ? "ru" : undefined}>
          {content}
        </div>

        <hr className="my-12 border-border" />

        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-base font-medium text-foreground">
              {dictionary.case.similarTask}
            </span>
            <span className="text-sm text-muted-foreground">
              {dictionary.case.similarTaskBody}
            </span>
          </div>
          <TelegramButton size="lg" label={dictionary.hero.primaryCta} />
        </div>

        <p className="mt-8 text-xs text-muted-foreground">
          {siteConfig.name} · {caseFull.period}
        </p>
      </Container>
    </article>
  );
}
