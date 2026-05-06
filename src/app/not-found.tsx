import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { TelegramButton } from "@/components/cta/telegram-button";

export const metadata: Metadata = {
  title: "404 — страница не найдена",
};

export default function NotFound() {
  return (
    <Container className="grid min-h-[60svh] place-items-center py-20">
      <div className="flex max-w-xl flex-col items-start gap-5">
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          404
        </span>
        <h1 className="text-balance text-4xl font-medium tracking-tight sm:text-5xl">
          Такой страницы нет
        </h1>
        <p className="text-pretty text-base leading-7 text-muted-foreground">
          Возможно, ссылка устарела или адрес введён с опечаткой. Вернитесь на
          главную или напишите в Telegram — отвечу в течение дня.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button render={<Link href="/" />}>На главную</Button>
          <TelegramButton variant="outline" />
        </div>
      </div>
    </Container>
  );
}
