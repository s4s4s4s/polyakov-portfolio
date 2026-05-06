import * as React from "react";
import { CheckCircle2 } from "lucide-react";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";

type SectionProps = {
  dictionary: Dictionary;
};

export function AboutSection({ dictionary }: SectionProps) {
  const t = dictionary.about;
  return (
    <section className="border-b border-border/60 py-20 sm:py-24" id="about">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <FadeIn className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {t.eyebrow}
            </span>
            <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl">
              {t.title}
            </h2>
          </FadeIn>

          <FadeIn className="flex flex-col gap-8" delay={0.05}>
            <p className="text-pretty text-base leading-7 text-foreground/90">
              {t.bio}
            </p>
            <ul className="flex flex-col gap-5">
              {t.principles.map((item) => (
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
