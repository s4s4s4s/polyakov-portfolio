import * as React from "react";
import { Bot, Database, MessageSquareMore, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";

type SectionProps = {
  dictionary: Dictionary;
};

type ServiceKey = keyof Dictionary["services"]["items"];

const SERVICE_ORDER: readonly ServiceKey[] = [
  "bot",
  "widget",
  "parser",
  "automation",
];

const SERVICE_ICONS: Record<ServiceKey, LucideIcon> = {
  bot: Bot,
  widget: MessageSquareMore,
  parser: Database,
  automation: Workflow,
};

export function ServicesSection({ dictionary }: SectionProps) {
  const t = dictionary.services;
  return (
    <section className="border-b border-border/60 py-20 sm:py-24" id="services">
      <Container>
        <FadeIn className="flex max-w-2xl flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {t.eyebrow}
          </span>
          <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl">
            {t.title}
          </h2>
          <p className="text-pretty text-muted-foreground">{t.subtitle}</p>
        </FadeIn>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {SERVICE_ORDER.map((key, i) => {
            const service = t.items[key];
            const Icon = SERVICE_ICONS[key];
            return (
              <FadeIn key={key} delay={i * 0.05}>
                <Card className="h-full border-border bg-card transition-colors hover:border-primary/40">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden />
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
            );
          })}
        </div>
      </Container>
    </section>
  );
}
