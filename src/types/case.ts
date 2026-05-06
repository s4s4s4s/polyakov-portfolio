export const CASE_CATEGORIES = [
  "telegram-bot",
  "chat-widget",
  "parser",
  "automation",
] as const;

export type CaseCategory = (typeof CASE_CATEGORIES)[number];

export const CASE_CATEGORY_LABELS: Record<CaseCategory, string> = {
  "telegram-bot": "Telegram-бот",
  "chat-widget": "Чат-виджет",
  parser: "Парсер",
  automation: "Автоматизация",
};

export type CaseFrontmatter = {
  title: string;
  slug: string;
  summary: string;
  category: CaseCategory;
  client: string;
  period: string;
  stack: readonly string[];
  date: string;
  featured?: boolean;
  mock?: boolean;
  published?: boolean;
};

export type CaseMeta = CaseFrontmatter & {
  readingTimeMinutes: number;
};

export type CaseFull = CaseMeta & {
  content: string;
};

export function isCaseCategory(value: string): value is CaseCategory {
  return (CASE_CATEGORIES as readonly string[]).includes(value);
}
