import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/contact/contact-form";
import { TelegramButton } from "@/components/cta/telegram-button";
import { FadeIn } from "@/components/motion/fade-in";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Контакт",
  description:
    "Напишите в Telegram или через форму — отвечу в течение дня и пришлю прикидку по срокам и стоимости.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container size="narrow" className="py-16 sm:py-20">
      <FadeIn className="flex flex-col gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Контакт
        </span>
        <h1 className="text-balance text-4xl font-medium tracking-tight sm:text-5xl">
          Лучше всего — в Telegram
        </h1>
        <p className="text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
          Так отвечаю быстрее всего и не теряю переписку. Если Telegram неудобен —
          форма ниже отправит сообщение в тот же чат.
        </p>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col gap-1">
            <span className="text-base font-medium text-foreground">
              {siteConfig.social.telegram.username}
            </span>
            <span className="text-sm text-muted-foreground">
              Открыть чат и написать напрямую
            </span>
          </div>
          <TelegramButton size="lg" />
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="mt-12 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Или через форму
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
          <span>Сначала хотите посмотреть, что я делаю?</span>
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary"
          >
            Кейсы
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
