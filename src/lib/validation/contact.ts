import { z } from "zod";

export const HONEYPOT_FIELD = "website" as const;

export type ContactValidationMessages = {
  nameMin: string;
  nameMax: string;
  contactMin: string;
  contactMax: string;
  messageMin: string;
  messageMax: string;
};

export function makeContactSchema(messages: ContactValidationMessages) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, messages.nameMin)
      .max(80, messages.nameMax),
    contact: z
      .string()
      .trim()
      .min(5, messages.contactMin)
      .max(120, messages.contactMax),
    message: z
      .string()
      .trim()
      .min(10, messages.messageMin)
      .max(2000, messages.messageMax),
    [HONEYPOT_FIELD]: z.string().optional(),
  });
}

export type ContactInput = z.infer<ReturnType<typeof makeContactSchema>>;

export const FALLBACK_VALIDATION_MESSAGES: ContactValidationMessages = {
  nameMin: "Минимум 2 символа",
  nameMax: "Максимум 80 символов",
  contactMin: "Укажите Telegram (@username) или email",
  contactMax: "Максимум 120 символов",
  messageMin: "Минимум 10 символов — опишите задачу хотя бы в двух фразах",
  messageMax: "Максимум 2000 символов",
};
