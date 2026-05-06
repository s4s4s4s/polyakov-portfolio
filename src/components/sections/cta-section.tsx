import * as React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { TelegramButton } from "@/components/cta/telegram-button";
import { FadeIn } from "@/components/motion/fade-in";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";

type SectionProps = {
  dictionary: Dictionary;
  locale: Locale;
};

export function CtaSection({ dictionary, locale }: SectionProps) {
  const t = dictionary.cta;
  return (
    <section className="py-24 sm:py-32" id="cta">
      <Container>
        <FadeIn className="relative isolate overflow-hidden rounded-3xl border border-border bg-card px-8 py-16 sm:px-16 sm:py-20">
          <div
            className="pointer-events-none absolute -top-1/2 right-0 -z-10 size-[420px] rounded-full bg-primary/15 blur-3xl"
            aria-hidden
          />
          <div className="flex max-w-2xl flex-col gap-5">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {t.eyebrow}
            </span>
            <h2 className="text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {t.title}
            </h2>
            <p className="text-pretty text-muted-foreground">{t.body}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <TelegramButton size="lg" label={t.primaryCta} />
              <Button
                variant="ghost"
                size="lg"
                render={<Link href={localizedHref("/contact", locale)} />}
              >
                {t.secondaryCta}
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
