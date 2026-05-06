export type Dictionary = {
  meta: {
    siteRole: string;
    siteDescription: string;
    keywords: readonly string[];
  };
  nav: {
    home: string;
    portfolio: string;
    blog: string;
    contact: string;
    openMenu: string;
    homeAria: string;
    siteOwner: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    availability: string;
    location: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      bot: ServiceItem;
      widget: ServiceItem;
      parser: ServiceItem;
      automation: ServiceItem;
    };
  };
  techStrip: { eyebrow: string };
  portfolioPreview: {
    eyebrow: string;
    title: string;
    allCases: string;
  };
  about: {
    eyebrow: string;
    title: string;
    bio: string;
    principles: ReadonlyArray<{ title: string; body: string }>;
  };
  cta: {
    eyebrow: string;
    title: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  portfolio: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    allFilter: string;
    filterAriaLabel: string;
    emptyState: string;
  };
  case: {
    backToList: string;
    client: string;
    period: string;
    stack: string;
    similarTask: string;
    similarTaskBody: string;
    russianContentNotice: string;
  };
  caseCategories: {
    "telegram-bot": string;
    "chat-widget": string;
    parser: string;
    automation: string;
  };
  blog: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    body: string;
    note: string;
    primaryCta: string;
    secondaryCta: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    tgCardSubtitle: string;
    divider: string;
    seePortfolio: string;
    portfolioLink: string;
    form: ContactForm;
  };
  notFound: {
    metaTitle: string;
    title: string;
    body: string;
    primaryCta: string;
    eyebrow: string;
  };
  footer: {
    role: string;
    contactsAria: string;
  };
  themeToggle: {
    light: string;
    dark: string;
  };
  localeSwitcher: {
    label: string;
    triggerAria: string;
  };
  errors: {
    badJson: string;
    expectObject: string;
    rateLimited: string;
    fieldErrorsTitle: string;
    serverNotConfigured: string;
    deliveryFailed: string;
    deliveredOk: string;
  };
};

type ServiceItem = {
  title: string;
  price: string;
  description: string;
  examples: readonly string[];
};

type ContactForm = {
  name: { label: string; placeholder: string };
  contact: { label: string; hint: string; placeholder: string };
  message: { label: string; hint: string; placeholder: string };
  submit: string;
  submitting: string;
  privacy: string;
  honeypotLabel: string;
  validation: {
    nameMin: string;
    nameMax: string;
    contactMin: string;
    contactMax: string;
    messageMin: string;
    messageMax: string;
  };
  toast: {
    success: string;
    networkError: string;
    validationError: string;
  };
};

export const ru: Dictionary = {
  meta: {
    siteRole: "Python-разработчик",
    siteDescription:
      "Telegram-боты, чат-виджеты, парсеры и автоматизации на Python для малого бизнеса. Запуск за 1–2 недели, поддержка после сдачи.",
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
  },
  nav: {
    home: "Главная",
    portfolio: "Портфолио",
    blog: "Блог",
    contact: "Контакт",
    openMenu: "Открыть меню",
    homeAria: "На главную",
    siteOwner: "Поляков",
  },
  hero: {
    eyebrow: "Python · Telegram · Автоматизации",
    title: "Малый бизнес теряет заявки между мессенджером и сайтом.",
    subtitle:
      "Боты, парсеры и автоматизации на Python — ловим клиента в момент интереса. Запуск за 1–2 недели, фикс-цена, поддержка после сдачи.",
    primaryCta: "Написать в Telegram",
    secondaryCta: "Смотреть кейсы",
    availability: "Сейчас беру 1–2 проекта в неделю",
    location: "Москва / удалённо",
  },
  services: {
    eyebrow: "Услуги",
    title: "Что я делаю",
    subtitle:
      "Четыре направления. Цены ориентировочные, точную стоимость считаем под задачу — обсуждаем 20 минут в Telegram.",
    items: {
      bot: {
        title: "Telegram-боты",
        price: "от 15 000 ₽",
        description: "Боты-магазины, запись клиентов, рассылки, поддержка первой линии.",
        examples: [
          "Запись на услуги через бота",
          "Каталог товаров с оплатой",
          "Сегментированные рассылки",
        ],
      },
      widget: {
        title: "Чат-виджеты для сайтов",
        price: "от 20 000 ₽",
        description:
          "Виджет на сайте + дублирование в Telegram владельцу. Ответ в момент интереса.",
        examples: [
          "Встраивание одним <script>",
          "Зеркало диалога в Telegram",
          "Быстрые ответы и переменные",
        ],
      },
      parser: {
        title: "Парсеры и сборщики данных",
        price: "от 10 000 ₽",
        description:
          "Маркетплейсы, сайты, CSV. История цен, остатков, конкурентов в одном месте.",
        examples: [
          "Парсер Wildberries / Ozon",
          "Мониторинг цен с алёртами",
          "Сбор контактов из открытых источников",
        ],
      },
      automation: {
        title: "Интеграции и автоматизации",
        price: "от 15 000 ₽",
        description:
          "CRM, Google Sheets, оплаты, уведомления. Связываем то, что не дружит между собой.",
        examples: [
          "AmoCRM / Bitrix24 ↔ боты",
          "Google Sheets как минималистичная CRM",
          "Робот для рутинных задач",
        ],
      },
    },
  },
  techStrip: {
    eyebrow: "Чем работаю",
  },
  portfolioPreview: {
    eyebrow: "Кейсы",
    title: "Что уже работает в продакшене",
    allCases: "Все кейсы",
  },
  about: {
    eyebrow: "Обо мне",
    title: "Делаю то, что окупается за месяц-два, а не «впечатляет».",
    bio: "Пишу на Python с 2018 года, последние три — почти исключительно про Telegram-ботов, чат-виджеты и автоматизацию рутины для малого бизнеса. Прошёл через достаточно проектов, чтобы знать, какие интеграции «дёшево и стабильно», а какие требуют костылей и регулярного присмотра.",
    principles: [
      {
        title: "Фикс-цена и фикс-сроки",
        body: "На первой встрече фиксируем сумму и дату сдачи. Если по ходу работы появляется новая хотелка — делаем её отдельной итерацией, а не размываем основной бюджет.",
      },
      {
        title: "Только нужное",
        body: "Не делаю фич «на всякий случай». Минимальная рабочая версия — за 1–2 недели в проде. Дальше — только то, что подтвердилось деньгами или временем.",
      },
      {
        title: "Поддержка после сдачи",
        body: "Бот / парсер / виджет — это не «сдал и забыл», особенно с маркетплейсами и API мессенджеров. Месяц поддержки в стоимости проекта.",
      },
      {
        title: "Без посредников и менеджеров",
        body: "Со мной общаетесь напрямую. Все обсуждения — в Telegram. Без отдельной CRM-комнаты и недельных синков ради синков.",
      },
    ],
  },
  cta: {
    eyebrow: "Что дальше",
    title: "Опишите задачу — пришлю прикидку по срокам и стоимости в течение дня.",
    body: "Сначала 20 минут на разговор: что у вас сейчас, что мешает, что хотите получить. Если задача не моя — скажу честно и подскажу, к кому обратиться.",
    primaryCta: "Написать в Telegram",
    secondaryCta: "Через форму",
  },
  portfolio: {
    metaTitle: "Портфолио",
    metaDescription:
      "Кейсы Александра Полякова: Telegram-боты, чат-виджеты, парсеры и автоматизации для малого бизнеса.",
    eyebrow: "Портфолио",
    title: "Кейсы из реальных проектов",
    subtitle:
      "Малый и средний бизнес. Каждый кейс — про конкретную боль клиента и измеримый результат, а не про красивые технологии.",
    allFilter: "Все",
    filterAriaLabel: "Фильтр кейсов по категории",
    emptyState: "В этой категории пока нет опубликованных кейсов.",
  },
  case: {
    backToList: "Все кейсы",
    client: "Клиент",
    period: "Период",
    stack: "Стек",
    similarTask: "Похожая задача?",
    similarTaskBody:
      "Опишите коротко в Telegram — пришлю прикидку по срокам и стоимости.",
    russianContentNotice: "",
  },
  caseCategories: {
    "telegram-bot": "Telegram-бот",
    "chat-widget": "Чат-виджет",
    parser: "Парсер",
    automation: "Автоматизация",
  },
  blog: {
    metaTitle: "Блог",
    metaDescription:
      "Заметки про разработку Telegram-ботов, чат-виджетов, парсеров и автоматизаций. Скоро.",
    eyebrow: "Блог",
    title: "Скоро здесь будут заметки",
    body: "Планирую писать про разработку и эксплуатацию Telegram-ботов, граблями маркетплейс-API, прикладные кейсы автоматизации и небольшими разборами производственных задач — без воды, на ~3–5 минут чтения.",
    note: "Если хотите получить уведомление, когда выйдет первая заметка — напишите в Telegram, добавлю в короткий список.",
    primaryCta: "Написать",
    secondaryCta: "Пока — в кейсы",
  },
  contact: {
    metaTitle: "Контакт",
    metaDescription:
      "Напишите в Telegram или через форму — отвечу в течение дня и пришлю прикидку по срокам и стоимости.",
    eyebrow: "Контакт",
    title: "Лучше всего — в Telegram",
    subtitle:
      "Так отвечаю быстрее всего и не теряю переписку. Если Telegram неудобен — форма ниже отправит сообщение в тот же чат.",
    tgCardSubtitle: "Открыть чат и написать напрямую",
    divider: "Или через форму",
    seePortfolio: "Сначала хотите посмотреть, что я делаю?",
    portfolioLink: "Кейсы",
    form: {
      name: { label: "Имя", placeholder: "Иван Петров" },
      contact: {
        label: "Telegram или email",
        hint: "Например, @ivan_petrov или ivan@company.ru",
        placeholder: "@your_username",
      },
      message: {
        label: "Что нужно сделать",
        hint: "Что у вас есть сейчас, что хотите получить, какие сроки",
        placeholder:
          "Бот для записи в косметологию, около 200 клиентов в месяц, интеграция с Yclients…",
      },
      submit: "Отправить",
      submitting: "Отправляю…",
      privacy:
        "Отправляя форму, вы соглашаетесь, что ваше сообщение поступит мне в Telegram. Никакого CRM, никаких рассылок.",
      honeypotLabel: "Сайт (не заполнять)",
      validation: {
        nameMin: "Минимум 2 символа",
        nameMax: "Максимум 80 символов",
        contactMin: "Укажите Telegram (@username) или email",
        contactMax: "Максимум 120 символов",
        messageMin:
          "Минимум 10 символов — опишите задачу хотя бы в двух фразах",
        messageMax: "Максимум 2000 символов",
      },
      toast: {
        success: "Спасибо. Я отвечу в течение дня в Telegram.",
        networkError: "Сетевая ошибка. Напишите в Telegram напрямую.",
        validationError: "Не удалось отправить. Напишите в Telegram напрямую.",
      },
    },
  },
  notFound: {
    metaTitle: "404 — страница не найдена",
    title: "Такой страницы нет",
    body: "Возможно, ссылка устарела или адрес введён с опечаткой. Вернитесь на главную или напишите в Telegram — отвечу в течение дня.",
    primaryCta: "На главную",
    eyebrow: "404",
  },
  footer: {
    role: "Python-разработчик",
    contactsAria: "Контакты",
  },
  themeToggle: {
    light: "Светлая тема",
    dark: "Тёмная тема",
  },
  localeSwitcher: {
    label: "Язык",
    triggerAria: "Сменить язык",
  },
  errors: {
    badJson: "Некорректный JSON",
    expectObject: "Ожидался объект",
    rateLimited:
      "Слишком много запросов. Подождите минуту или напишите в Telegram напрямую.",
    fieldErrorsTitle: "Проверьте поля формы",
    serverNotConfigured:
      "Сервер ещё не настроен. Напишите в Telegram напрямую — ответ быстрее.",
    deliveryFailed:
      "Не удалось доставить сообщение. Напишите в Telegram напрямую.",
    deliveredOk: "Спасибо. Я отвечу в течение дня в Telegram.",
  },
};
