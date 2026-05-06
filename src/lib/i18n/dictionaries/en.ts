import type { Dictionary } from "./ru";

export const en: Dictionary = {
  meta: {
    siteRole: "Python developer",
    siteDescription:
      "Telegram bots, chat widgets, scrapers and automations in Python for small businesses. Live in 1–2 weeks, post-launch support included.",
    keywords: [
      "Telegram bot",
      "bot development",
      "chat widget",
      "web scraper",
      "automation",
      "Python developer",
      "integrations",
      "small business",
    ],
  },
  nav: {
    home: "Home",
    portfolio: "Portfolio",
    blog: "Blog",
    contact: "Contact",
    openMenu: "Open menu",
    homeAria: "Go to home",
    siteOwner: "Polyakov",
  },
  hero: {
    eyebrow: "Python · Telegram · Automation",
    title: "Small businesses lose leads between messengers and the website.",
    subtitle:
      "Bots, scrapers and automations in Python — catch the customer the moment they show interest. Live in 1–2 weeks, fixed price, post-launch support.",
    primaryCta: "Message on Telegram",
    secondaryCta: "View case studies",
    availability: "Currently taking 1–2 projects per week",
    location: "Moscow / remote",
  },
  services: {
    eyebrow: "Services",
    title: "What I do",
    subtitle:
      "Four directions. Prices are starting points — exact quote depends on the brief, 20 minutes on Telegram is enough to scope it.",
    items: {
      bot: {
        title: "Telegram bots",
        price: "from €170",
        description:
          "Storefront bots, customer booking, broadcasts, first-line support.",
        examples: [
          "Booking flow inside the bot",
          "Catalog with payments",
          "Segmented broadcasts",
        ],
      },
      widget: {
        title: "Chat widgets for websites",
        price: "from €230",
        description:
          "Widget on the site + a mirror conversation in Telegram for the owner. Reply the moment interest happens.",
        examples: [
          "One <script> embed",
          "Conversation mirror in Telegram",
          "Quick replies and variables",
        ],
      },
      parser: {
        title: "Scrapers and data collectors",
        price: "from €115",
        description:
          "Marketplaces, websites, CSV. History of prices, stock and competitors in one place.",
        examples: [
          "Wildberries / Ozon parser",
          "Price monitor with alerts",
          "Lead scraping from public sources",
        ],
      },
      automation: {
        title: "Integrations and automations",
        price: "from €170",
        description:
          "CRM, Google Sheets, payments, notifications. Connecting tools that don't talk to each other.",
        examples: [
          "AmoCRM / Bitrix24 ↔ bots",
          "Google Sheets as a minimal CRM",
          "Robots for routine tasks",
        ],
      },
    },
  },
  techStrip: {
    eyebrow: "Working with",
  },
  portfolioPreview: {
    eyebrow: "Case studies",
    title: "What's already running in production",
    allCases: "All case studies",
  },
  about: {
    eyebrow: "About",
    title: "I build things that pay back in a month or two — not things that look fancy.",
    bio: "Writing Python since 2018, the last three years almost exclusively for Telegram bots, chat widgets and small-business automation. Enough projects under my belt to tell which integrations are cheap and stable, and which require constant babysitting.",
    principles: [
      {
        title: "Fixed price, fixed deadline",
        body: "Price and delivery date are locked at our first call. New ideas during the project go into a separate iteration, not into the original budget.",
      },
      {
        title: "Only what's needed",
        body: "No just-in-case features. A working version goes live in 1–2 weeks. Anything beyond that has to be justified by money or time saved.",
      },
      {
        title: "Post-launch support",
        body: "A bot, scraper or widget isn't a fire-and-forget thing — especially with marketplaces and messenger APIs. One month of support is included.",
      },
      {
        title: "No middlemen, no managers",
        body: "You talk to me directly. Everything happens on Telegram. No separate CRM rooms and no weekly syncs for the sake of syncing.",
      },
    ],
  },
  cta: {
    eyebrow: "Next step",
    title: "Describe the task — I'll send a rough estimate of timing and cost the same day.",
    body: "First a 20-minute call: what you have now, what's blocking you, what you want to get. If the task isn't a fit — I'll say so honestly and point you in the right direction.",
    primaryCta: "Message on Telegram",
    secondaryCta: "Use the form",
  },
  portfolio: {
    metaTitle: "Portfolio",
    metaDescription:
      "Case studies by Aleksandr Polyakov: Telegram bots, chat widgets, scrapers and automations for small businesses.",
    eyebrow: "Portfolio",
    title: "Case studies from real projects",
    subtitle:
      "Small and mid-sized businesses. Each case is about a specific customer pain and a measurable outcome — not about shiny technology.",
    allFilter: "All",
    filterAriaLabel: "Filter case studies by category",
    emptyState: "No published case studies in this category yet.",
  },
  case: {
    backToList: "All case studies",
    client: "Client",
    period: "Timeline",
    stack: "Stack",
    similarTask: "Similar task?",
    similarTaskBody:
      "Drop a short message on Telegram — I'll send a rough estimate of timing and cost.",
    russianContentNotice:
      "The case study text below is written in Russian — these are projects for Russian-speaking clients.",
  },
  caseCategories: {
    "telegram-bot": "Telegram bot",
    "chat-widget": "Chat widget",
    parser: "Scraper",
    automation: "Automation",
  },
  blog: {
    metaTitle: "Blog",
    metaDescription:
      "Notes on building Telegram bots, chat widgets, scrapers and automations. Coming soon.",
    eyebrow: "Blog",
    title: "Notes coming soon",
    body: "Planning to write about building and operating Telegram bots, marketplace API gotchas, applied automation cases and short breakdowns of production tasks — no fluff, ~3–5 minute reads.",
    note: "Want a heads-up when the first post is out? Drop me a Telegram message and I'll add you to the short list.",
    primaryCta: "Message me",
    secondaryCta: "See case studies",
  },
  contact: {
    metaTitle: "Contact",
    metaDescription:
      "Message me on Telegram or via the form — I'll reply within a day with a rough estimate of timing and cost.",
    eyebrow: "Contact",
    title: "Telegram works best",
    subtitle:
      "Fastest reply, nothing gets lost. If Telegram isn't an option — the form below sends a message into the same chat.",
    tgCardSubtitle: "Open the chat and write directly",
    divider: "Or via the form",
    seePortfolio: "Want to see what I do first?",
    portfolioLink: "Case studies",
    form: {
      name: { label: "Name", placeholder: "John Smith" },
      contact: {
        label: "Telegram or email",
        hint: "For example, @john_smith or john@company.com",
        placeholder: "@your_username",
      },
      message: {
        label: "What you need",
        hint: "What you have now, what you want to get, the timeline",
        placeholder:
          "Booking bot for a clinic, ~200 clients/month, integration with Yclients…",
      },
      submit: "Send",
      submitting: "Sending…",
      privacy:
        "By submitting the form you agree your message will land in my Telegram. No CRM, no newsletters.",
      honeypotLabel: "Website (do not fill)",
      validation: {
        nameMin: "At least 2 characters",
        nameMax: "Up to 80 characters",
        contactMin: "Provide a Telegram handle (@username) or an email",
        contactMax: "Up to 120 characters",
        messageMin: "At least 10 characters — describe the task in a sentence or two",
        messageMax: "Up to 2000 characters",
      },
      toast: {
        success: "Thanks. I'll reply on Telegram within a day.",
        networkError: "Network error. Message me directly on Telegram.",
        validationError: "Couldn't send. Message me directly on Telegram.",
      },
    },
  },
  notFound: {
    metaTitle: "404 — page not found",
    title: "This page doesn't exist",
    body: "The link might be outdated or the URL has a typo. Head back home or message me on Telegram — I reply within a day.",
    primaryCta: "Go home",
    eyebrow: "404",
  },
  footer: {
    role: "Python developer",
    contactsAria: "Contacts",
  },
  themeToggle: {
    light: "Light theme",
    dark: "Dark theme",
  },
  localeSwitcher: {
    label: "Language",
    triggerAria: "Change language",
  },
  errors: {
    badJson: "Invalid JSON",
    expectObject: "Object expected",
    rateLimited:
      "Too many requests. Wait a minute or message me on Telegram directly.",
    fieldErrorsTitle: "Check the form fields",
    serverNotConfigured:
      "Server isn't configured yet. Message me on Telegram directly — it's faster.",
    deliveryFailed: "Couldn't deliver the message. Message me on Telegram directly.",
    deliveredOk: "Thanks. I'll reply on Telegram within a day.",
  },
};
