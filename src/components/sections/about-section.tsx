import * as React from "react";
import { CheckCircle2 } from "lucide-react";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";

const principles: readonly { title: string; body: string }[] = [
  {
    title: "Фикс-цена и фикс-сроки",
    body: "На первой встрече фиксируем сумму и дату сдачи. Если по ходу работы появляется новая хотелка — делаем её отдельной итерацией, а не размываем основной бюджет.",
  },
  {
    title: "Только нужное",
    body: "Не делаю фич «на всякий случай». Минимальная рабочая версия — за 1–2 недели в проде. Дальше — только то, что подтвердилось деньгами или временем.",
  },
  {
    title: "Поддержка после сдачи",
    body: "Бот / парсер / виджет — это не «сдал и забыл», особенно с маркетплейсами и API мессенджеров. Месяц поддержки в стоимости проекта.",
  },
  {
    title: "Без посредников и менеджеров",
    body: "Со мной общаетесь напрямую. Все обсуждения — в Telegram. Без отдельной CRM-комнаты и недельных синков ради синков.",
  },
];

export function AboutSection() {
  return (
    <section className="border-b border-border/60 py-20 sm:py-24" id="about">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <FadeIn className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Обо мне
            </span>
            <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl">
              Делаю то, что окупается за месяц-два, а не «впечатляет».
            </h2>
          </FadeIn>

          <FadeIn className="flex flex-col gap-8" delay={0.05}>
            <p className="text-pretty text-base leading-7 text-foreground/90">
              Пишу на Python с 2018 года, последние три — почти исключительно
              про Telegram-ботов, чат-виджеты и автоматизацию рутины для малого
              бизнеса. Прошёл через достаточно проектов, чтобы знать, какие
              интеграции «дёшево и стабильно», а какие требуют костылей и
              регулярного присмотра.
            </p>
            <ul className="flex flex-col gap-5">
              {principles.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-1 size-5 shrink-0 text-primary"
                    aria-hidden
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-foreground">
                      {item.title}
                    </span>
                    <span className="text-sm leading-6 text-muted-foreground">
                      {item.body}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
