import * as React from "react";
import {
  siFastapi,
  siNextdotjs,
  siPostgresql,
  siPython,
  siTelegram,
} from "simple-icons";
import type { SimpleIcon as SimpleIconData } from "simple-icons";

import { Container } from "@/components/layout/container";
import { SimpleIcon } from "@/components/icons/simple-icon";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";

type SectionProps = {
  dictionary: Dictionary;
};

type TechItem =
  | { name: string; icon: SimpleIconData }
  | { name: string; icon: null };

const techStack: readonly TechItem[] = [
  { name: "Python", icon: siPython },
  { name: "aiogram", icon: null },
  { name: "FastAPI", icon: siFastapi },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "Next.js", icon: siNextdotjs },
  { name: "Telegram Bot API", icon: siTelegram },
  { name: "OpenAI", icon: null },
];

export function TechStripSection({ dictionary }: SectionProps) {
  return (
    <section
      className="border-b border-border/60 py-12"
      aria-label={dictionary.techStrip.eyebrow}
    >
      <Container>
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {dictionary.techStrip.eyebrow}
          </span>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {techStack.map((tech) => (
              <li
                key={tech.name}
                className="inline-flex items-center gap-2 text-muted-foreground"
              >
                {tech.icon ? (
                  <SimpleIcon icon={tech.icon} className="size-4 opacity-70" />
                ) : null}
                <span className="font-mono text-sm">{tech.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
