"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";

import { localizedHref } from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/dictionary-context";

type LocaleLinkProps = Omit<LinkProps, "href"> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    children: React.ReactNode;
  };

export const LocaleLink = React.forwardRef<HTMLAnchorElement, LocaleLinkProps>(
  function LocaleLink({ href, children, ...props }, ref) {
    const locale = useLocale();
    const finalHref = localizedHref(href, locale);
    return (
      <Link href={finalHref} ref={ref} {...props}>
        {children}
      </Link>
    );
  },
);
