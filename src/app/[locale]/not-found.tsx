"use client";

import * as React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { TelegramButton } from "@/components/cta/telegram-button";
import { localizedHref } from "@/lib/i18n/config";
import { useDictionary, useLocale } from "@/lib/i18n/dictionary-context";

export default function LocaleNotFound() {
  const dictionary = useDictionary();
  const locale = useLocale();
  const t = dictionary.notFound;

  return (
    <Container className="grid min-h-[60svh] place-items-center py-20">
      <div className="flex max-w-xl flex-col items-start gap-5">
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          {t.eyebrow}
        </span>
        <h1 className="text-balance text-4xl font-medium tracking-tight sm:text-5xl">
          {t.title}
        </h1>
        <p className="text-pretty text-base leading-7 text-muted-foreground">
          {t.body}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button render={<Link href={localizedHref("/", locale)} />}>
            {t.primaryCta}
          </Button>
          <TelegramButton variant="outline" label={dictionary.hero.primaryCta} />
        </div>
      </div>
    </Container>
  );
}
