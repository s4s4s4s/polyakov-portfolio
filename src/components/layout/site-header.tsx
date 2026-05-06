import * as React from "react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { TelegramButton } from "@/components/cta/telegram-button";
import { siteConfig } from "@/lib/site-config";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";

type SiteHeaderProps = {
  dictionary: Dictionary;
  locale: Locale;
};

export function SiteHeader({ dictionary, locale }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container className="flex h-14 items-center justify-between gap-4">
        <Link
          href={localizedHref("/", locale)}
          aria-label={`${siteConfig.name} — ${dictionary.nav.homeAria}`}
          className="flex items-center gap-2"
        >
          <span className="grid size-8 place-items-center rounded-md bg-primary font-mono text-sm font-semibold text-primary-foreground">
            {siteConfig.initials}
          </span>
          <span className="hidden text-sm font-medium sm:inline">
            {dictionary.nav.siteOwner}
          </span>
        </Link>

        <MainNav />

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LocaleSwitcher />
          <ThemeToggle />
          <div className="hidden sm:block">
            <TelegramButton size="sm" label="Telegram" />
          </div>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
