import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { TelegramButton } from "@/components/cta/telegram-button";
import { FadeIn } from "@/components/motion/fade-in";
import {
  isLocale,
  localizedHref,
  locales,
  localeMeta,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { siteConfig } from "@/lib/site-config";

type BlogPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const languages = Object.fromEntries(
    locales.map((loc) => [
      localeMeta[loc].htmlLang,
      `${siteConfig.url}/${loc}/blog`,
    ]),
  );
  return {
    title: dict.blog.metaTitle,
    description: dict.blog.metaDescription,
    alternates: { canonical: `/${locale}/blog`, languages },
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);
  const t = dictionary.blog;

  return (
    <Container size="narrow" className="py-20 sm:py-28">
      <FadeIn className="flex flex-col gap-6">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {t.eyebrow}
        </span>
        <h1 className="text-balance text-4xl font-medium tracking-tight sm:text-5xl">
          {t.title}
        </h1>
        <p className="text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
          {t.body}
        </p>
        <p className="text-sm text-muted-foreground">{t.note}</p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <TelegramButton size="default" label={t.primaryCta} />
          <Link
            href={localizedHref("/portfolio", locale)}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            {t.secondaryCta}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      </FadeIn>
    </Container>
  );
}
