export type NavItem = {
  readonly title: string;
  readonly href: string;
};

export type SocialLink = {
  readonly title: string;
  readonly href: string;
  readonly username: string;
};

export const siteConfig = {
  name: "Александр Поляков",
  shortName: "Поляков",
  initials: "AP",
  role: "Python-разработчик",
  description:
    "Telegram-боты, чат-виджеты, парсеры и автоматизации на Python для малого бизнеса. Запуск за 1–2 недели, поддержка после сдачи.",
  url: "https://your-domain.com",
  ogImage: "/og.png",
  locale: "ru_RU",
  language: "ru",
  keywords: [
    "Telegram-бот",
    "разработка ботов",
    "чат-виджет",
    "парсер сайтов",
    "автоматизация",
    "Python разработчик",
    "интеграции",
    "малый бизнес",
  ],
  social: {
    telegram: {
      title: "Telegram",
      href: "https://t.me/Genn020",
      username: "@Genn020",
    },
    github: {
      title: "GitHub",
      href: "https://github.com/s4s4s4s",
      username: "s4s4s4s",
    },
  } satisfies Record<string, SocialLink>,
  nav: [
    { title: "Главная", href: "/" },
    { title: "Портфолио", href: "/portfolio" },
    { title: "Блог", href: "/blog" },
    { title: "Контакт", href: "/contact" },
  ] as const satisfies readonly NavItem[],
} as const;

export type SiteConfig = typeof siteConfig;
