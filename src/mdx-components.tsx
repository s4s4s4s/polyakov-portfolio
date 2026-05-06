import * as React from "react";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";

import { cn } from "@/lib/utils";

const proseHeading =
  "scroll-mt-20 font-medium tracking-tight text-foreground";

export function getMdxComponents(
  components: MDXComponents = {},
): MDXComponents {
  return buildComponents(components);
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return buildComponents(components);
}

function buildComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ className, ...props }) => (
      <h1
        className={cn(proseHeading, "mt-12 text-3xl sm:text-4xl", className)}
        {...props}
      />
    ),
    h2: ({ className, ...props }) => (
      <h2
        className={cn(proseHeading, "mt-12 text-2xl sm:text-3xl", className)}
        {...props}
      />
    ),
    h3: ({ className, ...props }) => (
      <h3
        className={cn(proseHeading, "mt-8 text-xl sm:text-2xl", className)}
        {...props}
      />
    ),
    h4: ({ className, ...props }) => (
      <h4
        className={cn(proseHeading, "mt-6 text-lg sm:text-xl", className)}
        {...props}
      />
    ),
    p: ({ className, ...props }) => (
      <p
        className={cn(
          "mt-5 text-base leading-7 text-foreground/90",
          className,
        )}
        {...props}
      />
    ),
    ul: ({ className, ...props }) => (
      <ul
        className={cn(
          "mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-foreground/90 marker:text-muted-foreground",
          className,
        )}
        {...props}
      />
    ),
    ol: ({ className, ...props }) => (
      <ol
        className={cn(
          "mt-5 list-decimal space-y-2 pl-5 text-base leading-7 text-foreground/90 marker:text-muted-foreground",
          className,
        )}
        {...props}
      />
    ),
    li: ({ className, ...props }) => (
      <li className={cn("pl-1", className)} {...props} />
    ),
    blockquote: ({ className, ...props }) => (
      <blockquote
        className={cn(
          "mt-6 border-l-2 border-primary/60 pl-4 text-foreground/80 italic",
          className,
        )}
        {...props}
      />
    ),
    a: ({ href, className, children, ...props }) => {
      const url = href ?? "#";
      const isExternal = /^https?:\/\//.test(url);
      if (isExternal) {
        return (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "font-medium text-primary underline-offset-4 hover:underline",
              className,
            )}
            {...props}
          >
            {children}
          </a>
        );
      }
      return (
        <Link
          href={url}
          className={cn(
            "font-medium text-primary underline-offset-4 hover:underline",
            className,
          )}
        >
          {children}
        </Link>
      );
    },
    code: ({ className, ...props }) => (
      <code
        className={cn(
          "rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm",
          className,
        )}
        {...props}
      />
    ),
    pre: ({ className, ...props }) => (
      <pre
        className={cn(
          "mt-6 overflow-x-auto rounded-lg border border-border bg-muted p-4 font-mono text-sm",
          className,
        )}
        {...props}
      />
    ),
    hr: ({ className, ...props }) => (
      <hr className={cn("my-10 border-border", className)} {...props} />
    ),
    strong: ({ className, ...props }) => (
      <strong className={cn("font-semibold", className)} {...props} />
    ),
    ...components,
  };
}
