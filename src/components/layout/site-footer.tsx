import * as React from "react";
import Link from "next/link";
import { siGithub, siTelegram } from "simple-icons";

import { Container } from "@/components/layout/container";
import { SimpleIcon } from "@/components/icons/simple-icon";
import { siteConfig } from "@/lib/site-config";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";

type SiteFooterProps = {
  dictionary: Dictionary;
  locale: Locale;
};

export function SiteFooter({ dictionary, locale }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 py-10">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <Link
            href={localizedHref("/", locale)}
            className="flex items-center gap-2 text-sm font-medium"
          >
            <span className="grid size-7 place-items-center rounded-md bg-primary font-mono text-xs font-semibold text-primary-foreground">
              {siteConfig.initials}
            </span>
            {siteConfig.name}
          </Link>
          <p className="text-xs text-muted-foreground">
            {dictionary.footer.role} · {year}
          </p>
        </div>

        <nav
          aria-label={dictionary.footer.contactsAria}
          className="flex items-center gap-4 text-sm text-muted-foreground"
        >
          <a
            href={siteConfig.social.telegram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <SimpleIcon icon={siTelegram} className="size-4" />
            <span>{siteConfig.social.telegram.username}</span>
          </a>
          <a
            href={siteConfig.social.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <SimpleIcon icon={siGithub} className="size-4" />
            <span>{siteConfig.social.github.username}</span>
          </a>
        </nav>
      </Container>
    </footer>
  );
}
