import * as React from "react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { TelegramButton } from "@/components/cta/telegram-button";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container className="flex h-14 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${siteConfig.name} — главная`}
          className="flex items-center gap-2"
        >
          <span className="grid size-8 place-items-center rounded-md bg-primary font-mono text-sm font-semibold text-primary-foreground">
            {siteConfig.initials}
          </span>
          <span className="hidden text-sm font-medium sm:inline">
            {siteConfig.shortName}
          </span>
        </Link>

        <MainNav />

        <div className="flex items-center gap-1.5 sm:gap-2">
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
