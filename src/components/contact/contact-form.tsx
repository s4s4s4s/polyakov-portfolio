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
  makeContactSchema,
  type ContactInput,
} from "@/lib/validation/contact";
import { useDictionary, useLocale } from "@/lib/i18n/dictionary-context";
import { cn } from "@/lib/utils";

type ApiResponse = {
  ok: boolean;
  message?: string;
  errors?: Partial<Record<keyof ContactInput, string[]>>;
};

export function ContactForm() {
  const dictionary = useDictionary();
  const locale = useLocale();
  const t = dictionary.contact.form;

  const schema = React.useMemo(
    () => makeContactSchema(t.validation),
    [t.validation],
  );

  const [submitting, setSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(schema),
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
        headers: {
          "content-type": "application/json",
          "x-locale": locale,
        },
        body: JSON.stringify(values),
      });

      const json = (await response
        .json()
        .catch(() => null)) as ApiResponse | null;

      if (!response.ok || !json?.ok) {
        toast.error(json?.message ?? t.toast.validationError);
        return;
      }

      toast.success(json.message ?? t.toast.success);
      reset();
    } catch {
      toast.error(t.toast.networkError);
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
      <Field id="contact-name" label={t.name.label} error={errors.name?.message}>
        <Input
          id="contact-name"
          autoComplete="name"
          placeholder={t.name.placeholder}
          aria-invalid={errors.name ? true : undefined}
          {...register("name")}
        />
      </Field>

      <Field
        id="contact-contact"
        label={t.contact.label}
        hint={t.contact.hint}
        error={errors.contact?.message}
      >
        <Input
          id="contact-contact"
          autoComplete="off"
          placeholder={t.contact.placeholder}
          aria-invalid={errors.contact ? true : undefined}
          {...register("contact")}
        />
      </Field>

      <Field
        id="contact-message"
        label={t.message.label}
        hint={t.message.hint}
        error={errors.message?.message}
      >
        <Textarea
          id="contact-message"
          rows={6}
          placeholder={t.message.placeholder}
          aria-invalid={errors.message ? true : undefined}
          {...register("message")}
        />
      </Field>

      <div
        className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        aria-hidden
      >
        <Label htmlFor="contact-website">{t.honeypotLabel}</Label>
        <Input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          {...register(HONEYPOT_FIELD)}
        />
      </div>

      <Button type="submit" size="lg" disabled={submitting} className="self-start">
        <Send className="size-4" aria-hidden />
        {submitting ? t.submitting : t.submit}
      </Button>

      <p className="text-xs text-muted-foreground">{t.privacy}</p>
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
