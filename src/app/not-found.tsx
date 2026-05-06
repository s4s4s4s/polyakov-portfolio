import * as React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { defaultLocale } from "@/lib/i18n/config";

export default function GlobalNotFound() {
  return (
    <Container className="grid min-h-[60svh] place-items-center py-20">
      <div className="flex max-w-xl flex-col items-start gap-5">
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          404
        </span>
        <h1 className="text-balance text-4xl font-medium tracking-tight sm:text-5xl">
          Page not found
        </h1>
        <p className="text-pretty text-base leading-7 text-muted-foreground">
          The link might be outdated. Pick a language to continue.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button render={<Link href={`/${defaultLocale}`} />}>Русский</Button>
          <Button variant="outline" render={<Link href="/en" />}>
            English
          </Button>
          <Button variant="outline" render={<Link href="/de" />}>
            Deutsch
          </Button>
        </div>
      </div>
    </Container>
  );
}
