import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";
import { type CaseMeta } from "@/types/case";

type CaseCardProps = {
  caseMeta: CaseMeta;
  dictionary: Dictionary;
  locale: Locale;
  className?: string;
  showStack?: boolean;
};

export function CaseCard({
  caseMeta,
  dictionary,
  locale,
  className,
  showStack = true,
}: CaseCardProps) {
  return (
    <Link
      href={localizedHref(`/portfolio/${caseMeta.slug}`, locale)}
      className={cn(
        "group relative flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {dictionary.caseCategories[caseMeta.category]}
        </span>
        <ArrowUpRight
          className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
          aria-hidden
        />
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <h3 className="text-balance text-lg font-medium leading-snug text-foreground sm:text-xl">
          {caseMeta.title}
        </h3>
        <p className="text-pretty text-sm leading-6 text-muted-foreground">
          {caseMeta.summary}
        </p>
      </div>

      <div className="flex flex-col gap-2 pt-2 text-xs text-muted-foreground">
        <span>{caseMeta.client}</span>
        {showStack ? (
          <span className="font-mono text-[11px] tracking-wide">
            {caseMeta.stack.slice(0, 4).join(" · ")}
            {caseMeta.stack.length > 4 ? " · …" : ""}
          </span>
        ) : null}
      </div>
    </Link>
  );
}
