"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { cn } from "@/lib/utils";
import { useDictionary } from "@/lib/i18n/dictionary-context";
import {
  CASE_CATEGORIES,
  type CaseCategory,
} from "@/types/case";

type FilterValue = "all" | CaseCategory;

type CategoryFilterProps = {
  counts: Readonly<Record<CaseCategory, number>>;
  total: number;
};

export function CategoryFilter({ counts, total }: CategoryFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dictionary = useDictionary();
  const [, startTransition] = React.useTransition();

  const current = searchParams.get("category") ?? "all";

  const setCategory = React.useCallback(
    (value: FilterValue) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === "all") {
        params.delete("category");
      } else {
        params.set("category", value);
      }
      const query = params.toString();
      const url = query ? `${pathname}?${query}` : pathname;
      startTransition(() => {
        router.replace(url, { scroll: false });
      });
    },
    [pathname, router, searchParams],
  );

  return (
    <div
      role="tablist"
      aria-label={dictionary.portfolio.filterAriaLabel}
      className="flex flex-wrap gap-2"
    >
      <FilterChip
        active={current === "all"}
        onClick={() => setCategory("all")}
        label={dictionary.portfolio.allFilter}
        count={total}
      />
      {CASE_CATEGORIES.map((cat) => {
        const count = counts[cat];
        if (!count) return null;
        return (
          <FilterChip
            key={cat}
            active={current === cat}
            onClick={() => setCategory(cat)}
            label={dictionary.caseCategories[cat]}
            count={count}
          />
        );
      })}
    </div>
  );
}

type FilterChipProps = {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
};

function FilterChip({ active, onClick, label, count }: FilterChipProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        active
          ? "border-primary/40 bg-primary/10 text-foreground"
          : "border-border bg-transparent text-muted-foreground hover:border-border/80 hover:text-foreground",
      )}
    >
      <span>{label}</span>
      <span
        className={cn(
          "font-mono text-[11px]",
          active ? "text-primary" : "text-muted-foreground",
        )}
      >
        {count}
      </span>
    </button>
  );
}
