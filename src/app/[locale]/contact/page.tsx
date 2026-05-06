import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/contact/contact-form";
import { TelegramButton } from "@/components/cta/telegram-button";
import { FadeIn } from "@/components/motion/fade-in";
import { siteConfig } from "@/lib/site-config";
import {
  isLocale,
  localizedHref,
  locales,
  localeMeta,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  const languages = Object.fromEntries(
    locales.map((loc) => [
      localeMeta[loc].htmlLang,
      `${siteConfig.url}/${loc}/contact`,
    ]),
  );

  return {
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    alternates: { canonical: `/${locale}/contact`, languages },
  };
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);
  const t = dictionary.contact;

  return (
    <Container size="narrow" className="py-16 sm:py-20">
      <FadeIn className="flex flex-col gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {t.eyebrow}
        </span>
        <h1 className="text-balance text-4xl font-medium tracking-tight sm:text-5xl">
          {t.title}
        </h1>
        <p className="text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
          {t.subtitle}
        </p>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col gap-1">
            <span className="text-base font-medium text-foreground">
              {siteConfig.social.telegram.username}
            </span>
            <span className="text-sm text-muted-foreground">
              {t.tgCardSubtitle}
            </span>
          </div>
          <TelegramButton size="lg" label={dictionary.hero.primaryCta} />
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="mt-12 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {t.divider}
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>
      </FadeIn>

      <FadeIn delay={0.15}>
        <div className="mt-10">
          <ContactForm />
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="mt-16 flex items-center justify-between gap-4 rounded-xl border border-dashed border-border p-5 text-sm text-muted-foreground">
          <span>{t.seePortfolio}</span>
          <Link
            href={localizedHref("/portfolio", locale)}
            className="group inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary"
          >
            {t.portfolioLink}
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
