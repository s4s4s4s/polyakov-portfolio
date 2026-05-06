"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { localizedHref, withoutLocalePrefix } from "@/lib/i18n/config";
import { useDictionary, useLocale } from "@/lib/i18n/dictionary-context";

export function MainNav() {
  const rawPathname = usePathname();
  const pathname = withoutLocalePrefix(rawPathname);
  const dict = useDictionary();
  const locale = useLocale();

  return (
    <nav
      className="hidden items-center gap-6 md:flex"
      aria-label={dict.nav.home}
    >
      {siteConfig.nav.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={localizedHref(item.href, locale)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "text-sm font-medium transition-colors",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {dict.nav[item.key]}
          </Link>
        );
      })}
    </nav>
  );
}
