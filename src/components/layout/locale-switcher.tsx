"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Languages, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  isLocale,
  locales,
  localeMeta,
  type Locale,
} from "@/lib/i18n/config";
import { useDictionary, useLocale } from "@/lib/i18n/dictionary-context";
import { cn } from "@/lib/utils";

const COOKIE_NAME = "NEXT_LOCALE";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

function setLocaleCookie(locale: Locale) {
  if (typeof document === "undefined") return;
  document.cookie = `${COOKIE_NAME}=${locale}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
}

function replaceLocale(pathname: string, nextLocale: Locale): string {
  for (const loc of locales) {
    if (pathname === `/${loc}`) return `/${nextLocale}`;
    if (pathname.startsWith(`/${loc}/`)) {
      return `/${nextLocale}${pathname.slice(loc.length + 1)}`;
    }
  }
  return `/${nextLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const dict = useDictionary();

  function handleSelect(next: string) {
    if (!isLocale(next) || next === currentLocale) return;
    setLocaleCookie(next);
    const target = replaceLocale(pathname, next);
    router.replace(target);
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={dict.localeSwitcher.triggerAria}
            type="button"
          />
        }
      >
        <Languages className="size-4" aria-hidden />
        <span className="sr-only">{dict.localeSwitcher.label}</span>
        <span
          className="ml-1 hidden font-mono text-[11px] uppercase tracking-wider text-muted-foreground md:inline"
          aria-hidden
        >
          {currentLocale}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[160px]">
        {locales.map((loc) => {
          const meta = localeMeta[loc];
          const isActive = loc === currentLocale;
          return (
            <DropdownMenuItem
              key={loc}
              onClick={() => handleSelect(loc)}
              className={cn(
                "flex items-center justify-between gap-3",
                isActive && "text-foreground",
              )}
            >
              <span className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {meta.flag}
                </span>
                <span>{meta.native}</span>
              </span>
              {isActive ? (
                <Check className="size-3.5 text-primary" aria-hidden />
              ) : null}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
