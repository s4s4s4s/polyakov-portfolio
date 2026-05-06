# Полякoв · Портфолио

Личный сайт-портфолио Александра Полякова — Python-разработчика для малого
бизнеса (Telegram-боты, чат-виджеты, парсеры, автоматизации).

> Стек: Next.js 15 (App Router) · TypeScript strict · Tailwind v4 · shadcn/ui
> · MDX · next-mdx-remote · React Hook Form · Zod · Sonner · Framer Motion

---

## Содержание

- [Быстрый старт](#быстрый-старт)
- [Команды](#команды)
- [Структура](#структура)
- [Окружение `.env.local`](#окружение-envlocal)
- [Контент: добавить кейс](#контент-добавить-кейс)
- [Деплой на Vercel](#деплой-на-vercel)
- [Чек-лист перед публикацией](#чек-лист-перед-публикацией)
- [Что заложено на будущее](#что-заложено-на-будущее)

---

## Быстрый старт

```bash
# Зависимости
pnpm install

# Скопировать пример env и заполнить значения
cp .env.example .env.local
# (на Windows: copy .env.example .env.local)

# Dev-сервер на http://localhost:3000
pnpm dev
```

Требования: Node.js 22+, pnpm 10+ (через `corepack enable`).

## Команды

| Команда            | Что делает                                                |
| ------------------ | --------------------------------------------------------- |
| `pnpm dev`         | Dev-сервер с Turbopack на `http://localhost:3000`        |
| `pnpm build`       | Production-сборка (Turbopack)                             |
| `pnpm start`       | Запустить production-сборку                               |
| `pnpm lint`        | ESLint по всему проекту (строгий запрет `any`)            |
| `pnpm typecheck`   | TypeScript без эмита, проверка строгого режима            |

## Структура

```
src/
├── app/                            # App Router
│   ├── api/contact/route.ts        # POST → Telegram
│   ├── blog/                       # Заглушка + задел под /blog/[slug]
│   ├── contact/page.tsx            # Форма + прямой TG-CTA
│   ├── portfolio/                  # Список и [slug]-кейсы
│   ├── layout.tsx                  # Шрифты, темы, header/footer, Toaster
│   ├── page.tsx                    # Лендинг (собирает секции)
│   ├── not-found.tsx               # 404 в стиле сайта
│   ├── robots.ts / sitemap.ts      # Динамические robots.txt и sitemap.xml
│   └── globals.css                 # Tailwind v4 + zinc + #00D9A3
├── components/
│   ├── ui/                         # shadcn/ui (генерируется CLI)
│   ├── layout/                     # SiteHeader, SiteFooter, Container, Nav
│   ├── sections/                   # Секции лендинга (по файлу на секцию)
│   ├── portfolio/                  # CaseCard, CategoryFilter
│   ├── contact/                    # ContactForm
│   ├── motion/                     # FadeIn (framer-motion обёртка)
│   ├── icons/                      # SimpleIcon (svg из simple-icons)
│   └── cta/                        # TelegramButton
├── content/
│   ├── portfolio/*.mdx             # Кейсы (frontmatter + MDX)
│   └── blog/                       # Пусто пока — задел под блог
├── lib/
│   ├── mdx.ts                      # Чтение и парсинг MDX-кейсов
│   ├── telegram.ts                 # sendTelegramMessage (server-only)
│   ├── rate-limit.ts               # In-memory лимитер по IP
│   ├── validation/contact.ts       # Zod-схема (общая front + back)
│   ├── storage.ts                  # Задел под persistence (см. ниже)
│   ├── site-config.ts              # Имя, ник, ссылки, навигация
│   └── utils.ts                    # cn helper
├── types/case.ts                   # Типы и категории кейсов
└── mdx-components.tsx              # Кастомная типографика для MDX
```

## Окружение `.env.local`

```env
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Как получить значения

1. **`TELEGRAM_BOT_TOKEN`** — создать бота:
   - В Telegram написать [@BotFather](https://t.me/BotFather)
   - Команда `/newbot`, задать имя и username (например, `polyakov_site_bot`)
   - BotFather пришлёт строку вида `123456789:AA…xx` — это и есть токен
2. **`TELEGRAM_CHAT_ID`** — узнать свой chat_id:
   - Написать боту любое сообщение (чтобы он мог писать вам в ответ)
   - Открыть [@userinfobot](https://t.me/userinfobot) и нажать `/start`
   - Скопировать `Id` (число вида `123456789`)
3. **`NEXT_PUBLIC_SITE_URL`** — финальный домен (заменить перед деплоем).

`.env.local` в `.gitignore` и в репозиторий не попадёт.

## Контент: добавить кейс

1. Создать файл `src/content/portfolio/<slug>.mdx`:

```mdx
---
title: "Название кейса"
summary: "Одна-две строки про суть."
category: "telegram-bot" # или chat-widget | parser | automation
client: "Кто клиент (без имени, если NDA)"
period: "2 недели · 2026"
stack: ["Python", "aiogram", "FastAPI", "PostgreSQL"]
date: "2026-01-15"
featured: true   # покажется на лендинге в превью
published: true  # false → скрыть, не удаляя файл
---

## Задача

…

## Решение

…

## Стек

- Python 3.12 + aiogram 3.x
- …

## Результат

- …
- {/* MOCK: уточнить точную цифру */} там, где нужны конкретные числа
```

2. Кейс автоматически появится:
   - на `/portfolio` (с фильтром по `category`)
   - в `sitemap.xml`
   - в превью на лендинге (если `featured: true`, иначе по дате)

## Деплой на Vercel

1. Запушить репозиторий на GitHub.
2. На [vercel.com](https://vercel.com) → New Project → импорт из GitHub.
3. В разделе **Environment Variables** добавить:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
   - `NEXT_PUBLIC_SITE_URL` (финальный домен)
4. Deploy. Vercel сам подхватит `pnpm-lock.yaml` и Next.js 15.
5. После привязки домена — зайти в `siteConfig.url` (`src/lib/site-config.ts`)
   и заменить `https://your-domain.com` на финальный, либо убедиться что
   `NEXT_PUBLIC_SITE_URL` корректен (он используется в metadata, sitemap, robots).

## Чек-лист перед публикацией

- [ ] Все `// MOCK: уточнить` в `src/content/portfolio/*.mdx` заменены на реальные цифры
- [ ] `siteConfig.url` указывает на боевой домен
- [ ] `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` добавлены в Vercel
- [ ] `pnpm build` локально без ошибок
- [ ] `pnpm lint` и `pnpm typecheck` без ошибок
- [ ] Lighthouse в режиме Production (Vercel preview): Performance ≥ 95, Accessibility ≥ 95, SEO ≥ 95
- [ ] Контактная форма отправляет в нужный чат и не отправляет с заполненным `website` (honeypot)

## Что заложено на будущее

Архитектура подготовлена под точечное расширение, без сквозных правок:

- **Блог** — роуты `/blog` и `/blog/[slug]` уже есть. Достаточно положить
  `*.mdx` в `src/content/blog/` и расширить `lib/mdx.ts` парой парных функций
  для постов (по образцу `getAllCases`).
- **Калькулятор стоимости бота** — добавить страницу `/calculator`. Все нужные
  shadcn-компоненты (Input, Label, Button, Card) уже подключены.
- **Личный кабинет клиента / история заявок** — точка расширения в
  `src/lib/storage.ts`: интерфейс `Storage` и in-memory адаптер. Заменить
  адаптер на Postgres / KV — точечная правка в `getStorage()`.
- **Встроенный чат-виджет на сайт** — задел через `simple-icons` и
  модульность секций; добавить `<ChatWidget>` в `src/components/widget/`.
- **Партнёрская программа (рефералки)** — поверх `lib/storage.ts` и нового
  роута `/api/referrals/*`.

Главное — _не_ реализовывать это, пока не появится конкретный спрос. MVP
живёт сам по себе.

---

© Александр Поляков · Telegram [@Genn020](https://t.me/Genn020) ·
[GitHub s4s4s4s](https://github.com/s4s4s4s)
