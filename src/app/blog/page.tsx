import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { TelegramButton } from "@/components/cta/telegram-button";
import { FadeIn } from "@/components/motion/fade-in";

export const metadata: Metadata = {
  title: "Блог",
  description:
    "Заметки про разработку Telegram-ботов, чат-виджетов, парсеров и автоматизаций. Скоро.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <Container size="narrow" className="py-20 sm:py-28">
      <FadeIn className="flex flex-col gap-6">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Блог
        </span>
        <h1 className="text-balance text-4xl font-medium tracking-tight sm:text-5xl">
          Скоро здесь будут заметки
        </h1>
        <p className="text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
          Планирую писать про разработку и эксплуатацию Telegram-ботов,
          граблями маркетплейс-API, прикладные кейсы автоматизации и
          небольшими разборами производственных задач — без воды, на ~3–5 минут
          чтения.
        </p>
        <p className="text-sm text-muted-foreground">
          Если хотите получить уведомление, когда выйдет первая заметка — напишите
          в Telegram, добавлю в короткий список.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <TelegramButton size="default" label="Написать" />
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Пока — в кейсы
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
