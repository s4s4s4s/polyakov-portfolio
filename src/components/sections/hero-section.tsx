import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { TelegramButton } from "@/components/cta/telegram-button";
import { FadeIn } from "@/components/motion/fade-in";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";

type HeroSectionProps = {
  dictionary: Dictionary;
  locale: Locale;
};

export function HeroSection({ dictionary, locale }: HeroSectionProps) {
  const t = dictionary.hero;
  return (
    <section className="relative overflow-hidden border-b border-border/60 py-20 sm:py-28 lg:py-32">
      <div
        className="pointer-events-none absolute -top-1/3 left-1/2 -z-10 size-[680px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        aria-hidden
      />
      <Container>
        <FadeIn className="flex max-w-4xl flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {t.eyebrow}
          </span>
          <h1 className="text-balance text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {t.title}
          </h1>
          <p className="max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            {t.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <TelegramButton size="lg" label={t.primaryCta} />
            <Button
              variant="outline"
              size="lg"
              render={<Link href={localizedHref("/portfolio", locale)} />}
            >
              {t.secondaryCta}
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span
                className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_oklch(0.789_0.157_161.46)]"
                aria-hidden
              />
              {t.availability}
            </span>
            <span>{t.location}</span>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
