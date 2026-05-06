"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { localizedHref, withoutLocalePrefix } from "@/lib/i18n/config";
import { useDictionary, useLocale } from "@/lib/i18n/dictionary-context";

export function MobileNav() {
  const rawPathname = usePathname();
  const pathname = withoutLocalePrefix(rawPathname);
  const [open, setOpen] = React.useState(false);
  const dict = useDictionary();
  const locale = useLocale();

  React.useEffect(() => {
    setOpen(false);
  }, [rawPathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={dict.nav.openMenu}
            className="md:hidden"
          />
        }
      >
        <Menu className="size-5" aria-hidden />
      </SheetTrigger>
      <SheetContent side="right" className="w-72">
        <SheetHeader>
          <SheetTitle className="font-mono text-xs tracking-widest text-muted-foreground">
            {siteConfig.initials}
          </SheetTitle>
        </SheetHeader>
        <nav
          className="flex flex-col gap-1 px-4 pb-6"
          aria-label={dict.nav.openMenu}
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
                  "rounded-md px-3 py-2 text-base font-medium transition-colors",
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                {dict.nav[item.key]}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
