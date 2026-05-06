export type SocialLink = {
  readonly title: string;
  readonly href: string;
  readonly username: string;
};

export type NavKey = "home" | "portfolio" | "blog" | "contact";

export type NavItem = {
  readonly key: NavKey;
  readonly href: string;
};

export const siteConfig = {
  name: "Александр Поляков",
  shortName: "Поляков",
  initials: "AP",
  url: "https://your-domain.com",
  ogImage: "/og.png",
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
    { key: "home", href: "/" },
    { key: "portfolio", href: "/portfolio" },
    { key: "blog", href: "/blog" },
    { key: "contact", href: "/contact" },
  ] as const satisfies readonly NavItem[],
} as const;

export type SiteConfig = typeof siteConfig;
