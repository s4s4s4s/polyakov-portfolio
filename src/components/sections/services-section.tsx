import * as React from "react";
import { Bot, Database, MessageSquareMore, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";

type Service = {
  title: string;
  price: string;
  description: string;
  examples: readonly string[];
  Icon: LucideIcon;
};

const services: readonly Service[] = [
  {
    title: "Telegram-боты",
    price: "от 15 000 ₽",
    description:
      "Боты-магазины, запись клиентов, рассылки, поддержка первой линии.",
    examples: [
      "Запись на услуги через бота",
      "Каталог товаров с оплатой",
      "Сегментированные рассылки",
    ],
    Icon: Bot,
  },
  {
    title: "Чат-виджеты для сайтов",
    price: "от 20 000 ₽",
    description:
      "Виджет на сайте + дублирование в Telegram владельцу. Ответ в момент интереса.",
    examples: [
      "Встраивание одним <script>",
      "Зеркало диалога в Telegram",
      "Быстрые ответы и переменные",
    ],
    Icon: MessageSquareMore,
  },
  {
    title: "Парсеры и сборщики данных",
    price: "от 10 000 ₽",
    description:
      "Маркетплейсы, сайты, CSV. История цен, остатков, конкурентов в одном месте.",
    examples: [
      "Парсер Wildberries / Ozon",
      "Мониторинг цен с алёртами",
      "Сбор контактов из открытых источников",
    ],
    Icon: Database,
  },
  {
    title: "Интеграции и автоматизации",
    price: "от 15 000 ₽",
    description:
      "CRM, Google Sheets, оплаты, уведомления. Связываем то, что не дружит между собой.",
    examples: [
      "AmoCRM / Bitrix24 ↔ боты",
      "Google Sheets как минималистичная CRM",
      "Робот для рутинных задач",
    ],
    Icon: Workflow,
  },
];

export function ServicesSection() {
  return (
    <section className="border-b border-border/60 py-20 sm:py-24" id="services">
      <Container>
        <FadeIn className="flex max-w-2xl flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Услуги
          </span>
          <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl">
            Что я делаю
          </h2>
          <p className="text-pretty text-muted-foreground">
            Четыре направления. Цены ориентировочные, точную стоимость считаем
            под задачу — обсуждаем 20 минут в Telegram.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {services.map((service, i) => (
            <FadeIn key={service.title} delay={i * 0.05}>
              <Card className="h-full border-border bg-card transition-colors hover:border-primary/40">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                      <service.Icon className="size-5" aria-hidden />
                    </div>
                    <span className="font-mono text-sm text-muted-foreground">
                      {service.price}
                    </span>
                  </div>
                  <CardTitle className="pt-4 text-xl font-medium">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <p className="text-sm leading-6 text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="flex flex-col gap-1.5 text-sm text-foreground/80">
                    {service.examples.map((ex) => (
                      <li
                        key={ex}
                        className="flex items-start gap-2 before:mt-2.5 before:size-1 before:shrink-0 before:rounded-full before:bg-muted-foreground"
                      >
                        {ex}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
