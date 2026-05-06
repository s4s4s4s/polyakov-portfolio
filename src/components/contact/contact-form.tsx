"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  HONEYPOT_FIELD,
  contactSchema,
  type ContactInput,
} from "@/lib/validation/contact";
import { cn } from "@/lib/utils";

type ApiResponse = {
  ok: boolean;
  message?: string;
  errors?: Partial<Record<keyof ContactInput, string[]>>;
};

export function ContactForm() {
  const [submitting, setSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      contact: "",
      message: "",
      [HONEYPOT_FIELD]: "",
    },
  });

  async function onSubmit(values: ContactInput) {
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });

      const json = (await response.json().catch(() => null)) as ApiResponse | null;

      if (!response.ok || !json?.ok) {
        toast.error(
          json?.message ??
            "Не удалось отправить. Напишите в Telegram напрямую.",
        );
        return;
      }

      toast.success(json.message ?? "Сообщение отправлено.");
      reset();
    } catch {
      toast.error("Сетевая ошибка. Напишите в Telegram напрямую.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      noValidate
    >
      <Field
        id="contact-name"
        label="Имя"
        error={errors.name?.message}
      >
        <Input
          id="contact-name"
          autoComplete="name"
          placeholder="Иван Петров"
          aria-invalid={errors.name ? true : undefined}
          {...register("name")}
        />
      </Field>

      <Field
        id="contact-contact"
        label="Telegram или email"
        hint="Например, @ivan_petrov или ivan@company.ru"
        error={errors.contact?.message}
      >
        <Input
          id="contact-contact"
          autoComplete="off"
          placeholder="@your_username"
          aria-invalid={errors.contact ? true : undefined}
          {...register("contact")}
        />
      </Field>

      <Field
        id="contact-message"
        label="Что нужно сделать"
        hint="Что у вас есть сейчас, что хотите получить, какие сроки"
        error={errors.message?.message}
      >
        <Textarea
          id="contact-message"
          rows={6}
          placeholder="Бот для записи в косметологию, около 200 клиентов в месяц, интеграция с Yclients…"
          aria-invalid={errors.message ? true : undefined}
          {...register("message")}
        />
      </Field>

      <div
        className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        aria-hidden
      >
        <Label htmlFor="contact-website">Сайт (не заполнять)</Label>
        <Input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          {...register(HONEYPOT_FIELD)}
        />
      </div>

      <Button type="submit" size="lg" disabled={submitting} className="self-start">
        <Send className="size-4" aria-hidden />
        {submitting ? "Отправляю…" : "Отправить"}
      </Button>

      <p className="text-xs text-muted-foreground">
        Отправляя форму, вы соглашаетесь, что ваше сообщение поступит мне в
        Telegram. Никакого CRM, никаких рассылок.
      </p>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
};

function Field({ id, label, hint, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && !error ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
      {error ? (
        <p
          className={cn("text-xs text-destructive")}
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
