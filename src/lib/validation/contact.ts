import { z } from "zod";

export const HONEYPOT_FIELD = "website" as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Минимум 2 символа")
    .max(80, "Максимум 80 символов"),
  contact: z
    .string()
    .trim()
    .min(5, "Укажите Telegram (@username) или email")
    .max(120, "Максимум 120 символов"),
  message: z
    .string()
    .trim()
    .min(10, "Минимум 10 символов — опишите задачу хотя бы в двух фразах")
    .max(2000, "Максимум 2000 символов"),
  [HONEYPOT_FIELD]: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const contactClientSchema = contactSchema.omit({ [HONEYPOT_FIELD]: true });
export type ContactClientInput = z.infer<typeof contactClientSchema>;
