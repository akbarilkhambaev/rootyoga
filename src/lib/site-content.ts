import type { Locale } from "@/lib/i18n";

type PracticeLevel = string;

type PracticeCard = {
  title: string;
  description: string;
  duration: string;
  level: PracticeLevel;
  price: string;
  category: string;
};

type LiveSession = {
  title: string;
  date: string;
  duration: string;
  format: string;
  focus: string;
};

type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

type Article = {
  title: string;
  excerpt: string;
  tag: string;
  readTime: string;
};

type Dictionary = {
  localeLabel: string;
  switchLabel: string;
  ui: {
    menu: string;
    menuDescription: string;
  };
  nav: Array<{ href: string; label: string }>;
  cta: {
    start: string;
    explore: string;
    join: string;
    getFree: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
    highlights: string[];
  };
  philosophy: {
    title: string;
    text: string;
    pillars: Array<{ title: string; text: string }>;
  };
  directions: {
    title: string;
    text: string;
    items: Array<{ title: string; text: string; href: string }>;
  };
  aboutPreview: {
    title: string;
    text: string;
    bullets: string[];
  };
  testimonials: {
    title: string;
    text: string;
    items: Testimonial[];
  };
  invite: {
    title: string;
    text: string;
  };
  freePractice: {
    title: string;
    text: string;
    note: string;
  };
  about: {
    title: string;
    intro: string;
    story: string[];
    approach: Array<{ title: string; text: string }>;
    portraitNote: string;
  };
  practices: {
    title: string;
    text: string;
    filters: string[];
    items: PracticeCard[];
  };
  live: {
    title: string;
    text: string;
    note: string;
    items: LiveSession[];
  };
  membership: {
    title: string;
    text: string;
    benefits: string[];
    plans: Array<{ name: string; price: string; text: string }>;
  };
  account: {
    title: string;
    text: string;
    sections: Array<{ title: string; text: string }>;
  };
  blog: {
    title: string;
    text: string;
    items: Article[];
  };
  contact: {
    title: string;
    text: string;
    socials: Array<{ label: string; value: string }>;
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
    };
  };
  footer: {
    text: string;
    rights: string;
  };
  homePage: {
    heroBadge: string;
    videoBadge: string;
    philosophyEyebrow: string;
    welcomeEyebrow: string;
    welcomeTitleSuffix: string;
    founderName: string;
    founderRole: string;
    aboutLinkLabel: string;
    servicesEyebrow: string;
    servicesTitle: string;
    coursesEyebrow: string;
    coursesTitle: string;
    coursesLinkLabel: string;
    testimonialsEyebrow: string;
    ctaTitle: string;
    ctaLinkLabel: string;
    growthEyebrow: string;
    growthTitle: string;
    partnerMarks: string[];
  };
  aboutPage: {
    heroEyebrow: string;
    storyEyebrow: string;
    storyTitle: string;
    approachEyebrow: string;
    approachTitle: string;
    approachText: string;
    ctaTitle: string;
  };
  practicesPage: {
    heroEyebrow: string;
    heroBadge: string;
    coursesEyebrow: string;
    coursesTitle: string;
    whyEyebrow: string;
    whyTitle: string;
    whyText: string;
    ctaTitle: string;
  };
  livePage: {
    heroEyebrow: string;
    heroBadge: string;
    calendarEyebrow: string;
    calendarTitle: string;
    benefitsEyebrow: string;
    benefitsTitle: string;
    benefitsText: string;
    benefitItems: string[];
    benefitItemText: string;
  };
  membershipPage: {
    heroEyebrow: string;
    benefitsEyebrow: string;
    benefitsTitle: string;
    benefitsText: string;
    areaEyebrow: string;
    areaTitle: string;
    areaText: string;
  };
  accountPage: {
    heroEyebrow: string;
    sectionsEyebrow: string;
    sectionsTitle: string;
    accessEyebrow: string;
    accessTitle: string;
    accessText: string;
    accessItems: string[];
    accessItemText: string;
  };
  blogPage: {
    heroEyebrow: string;
    featuredEyebrow: string;
    readMoreLabel: string;
    moreEyebrow: string;
    moreTitle: string;
    articleLinkLabel: string;
    writingEyebrow: string;
    writingTitle: string;
    writingText: string;
    ctaTitle: string;
  };
  contactPage: {
    heroEyebrow: string;
    heroBadge: string;
    touchEyebrow: string;
    touchTitle: string;
    touchText: string;
    formEyebrow: string;
    valuesEyebrow: string;
    valuesTitle: string;
    valuesText: string;
    valueItems: string[];
    valueItemText: string;
    ctaTitle: string;
  };
};

const practiceCatalog = {
  ru: [
    {
      title: "Утро в теле",
      description: "Мягкое пробуждение, дыхание и плавная мобилизация суставов.",
      duration: "24 мин",
      level: "Начальный",
      price: "900 ₽",
      category: "Утренние практики",
    },
    {
      title: "Тихая нервная система",
      description: "Практика на снижение напряжения и восстановление ощущения опоры.",
      duration: "38 мин",
      level: "Для всех уровней",
      price: "1 200 ₽",
      category: "Расслабление и снятие стресса",
    },
    {
      title: "Открытая грудная клетка",
      description: "Движение, дыхание и мягкое раскрытие передней линии тела.",
      duration: "42 мин",
      level: "Средний",
      price: "1 400 ₽",
      category: "Раскрытие грудной клетки",
    },
    {
      title: "Дыхание земли",
      description: "Практика дыхания и короткая медитация для возвращения к себе.",
      duration: "19 мин",
      level: "Начальный",
      price: "700 ₽",
      category: "Дыхание и медитации",
    },
    {
      title: "Заземляющий поток",
      description: "Заземляющий flow для устойчивости, опоры и мягкой силы.",
      duration: "55 мин",
      level: "Для всех уровней",
      price: "1 600 ₽",
      category: "Заземляющие практики",
    },
  ],
  en: [
    {
      title: "Morning in the Body",
      description: "A gentle wake-up with breathwork and fluid joint mobility.",
      duration: "24 min",
      level: "Beginner",
      price: "$12",
      category: "Morning practices",
    },
    {
      title: "Quiet Nervous System",
      description: "A steady session to reduce tension and restore inner support.",
      duration: "38 min",
      level: "All Levels",
      price: "$16",
      category: "Relaxation and stress release",
    },
    {
      title: "Open Chest Space",
      description: "Movement, breath and a soft opening across the front body.",
      duration: "42 min",
      level: "Intermediate",
      price: "$18",
      category: "Chest opening",
    },
    {
      title: "Earth Breath",
      description: "A breath practice and short meditation for returning inward.",
      duration: "19 min",
      level: "Beginner",
      price: "$10",
      category: "Breath and meditation",
    },
    {
      title: "Ground Flow",
      description: "A grounding flow for stability, support and soft strength.",
      duration: "55 min",
      level: "All Levels",
      price: "$22",
      category: "Grounding practices",
    },
  ],
} satisfies Record<Locale, PracticeCard[]>;

const liveSessions = {
  ru: [
    {
      title: "ROOT Flow Live",
      date: "Понедельник · 19:00 MSK",
      duration: "60 мин",
      format: "Zoom + запись 7 дней",
      focus: "Мягкий поток, устойчивость и дыхание",
    },
    {
      title: "Нервная система и восстановление",
      date: "Среда · 08:00 MSK",
      duration: "45 мин",
      format: "Zoom",
      focus: "Регуляция, расслабление, заземление",
    },
    {
      title: "Воскресная медитация",
      date: "Воскресенье · 10:00 MSK",
      duration: "30 мин",
      format: "Zoom + аудиозапись",
      focus: "Дыхание, внимание, тишина",
    },
  ],
  en: [
    {
      title: "ROOT Flow Live",
      date: "Monday · 19:00 CET",
      duration: "60 min",
      format: "Zoom + 7-day replay",
      focus: "Soft flow, stability and breath",
    },
    {
      title: "Nervous System Reset",
      date: "Wednesday · 08:00 CET",
      duration: "45 min",
      format: "Zoom",
      focus: "Regulation, release and grounding",
    },
    {
      title: "Sunday Meditation",
      date: "Sunday · 10:00 CET",
      duration: "30 min",
      format: "Zoom + audio replay",
      focus: "Breath, attention and stillness",
    },
  ],
} satisfies Record<Locale, LiveSession[]>;

const articles = {
  ru: [
    {
      title: "Как замедление возвращает ощущение опоры",
      excerpt: "Почему мягкая практика работает глубже, чем постоянное усилие.",
      tag: "Заземление",
      readTime: "5 мин",
    },
    {
      title: "Дыхание и нервная система",
      excerpt: "Простое объяснение, как дыхание влияет на состояние тела и ума.",
      tag: "Дыхание",
      readTime: "7 мин",
    },
    {
      title: "Практика как пространство, а не задача",
      excerpt: "О внутреннем ритме, внимании и устойчивости без давления.",
      tag: "Философия",
      readTime: "6 мин",
    },
  ],
  en: [
    {
      title: "How Slowness Restores Inner Support",
      excerpt: "Why a softer practice can go deeper than constant intensity.",
      tag: "Grounding",
      readTime: "5 min",
    },
    {
      title: "Breath and the Nervous System",
      excerpt: "A clear explanation of how breath shapes body and mind.",
      tag: "Breath",
      readTime: "7 min",
    },
    {
      title: "Practice as Space, Not a Task",
      excerpt: "On inner rhythm, attention and steadiness without pressure.",
      tag: "Philosophy",
      readTime: "6 min",
    },
  ],
} satisfies Record<Locale, Article[]>;

export const siteContent: Record<Locale, Dictionary> = {
  ru: {
    localeLabel: "RU",
    switchLabel: "EN",
    ui: {
      menu: "Меню",
      menuDescription: "Онлайн-платформа йоги",
    },
    nav: [
      { href: "/ru/about", label: "Обо мне" },
      { href: "/ru/practices", label: "Практики" },
      { href: "/ru/live", label: "Живые занятия" },
      { href: "/ru/membership", label: "Подписка" },
      { href: "/ru/blog", label: "Блог" },
      { href: "/ru/contact", label: "Контакты" },
      { href: "/ru/account", label: "Личный кабинет" },
    ],
    cta: {
      start: "Начать практику",
      explore: "Смотреть практики",
      join: "Присоединиться",
      getFree: "Получить бесплатную практику",
    },
    hero: {
      eyebrow: "Онлайн-йога ROOT",
      title: "Сила внутри тебя",
      subtitle:
        "Мягкая, глубокая практика для тела и нервной системы: чтобы вернуться к опоре, дыханию и ощущению пространства внутри.",
      primary: "Начать практику",
      secondary: "Бесплатная практика",
      highlights: [
        "Записанные практики в личном кабинете",
        "Живые онлайн-занятия и Zoom-ссылки после покупки",
        "Подписка ROOT Club с еженедельными обновлениями",
      ],
    },
    philosophy: {
      title: "Практика как возвращение к себе",
      text:
        "ROOT создаёт пространство, где йога становится не задачей, а способом почувствовать устойчивость, опору и тишину внутри. Мы работаем мягко, внимательно и с уважением к телу.",
      pillars: [
        {
          title: "Заземление",
          text: "Практики, которые возвращают в тело и помогают выйти из режима постоянного напряжения.",
        },
        {
          title: "Нервная система",
          text: "Подход, в котором дыхание, темп и структура занятий поддерживают регуляцию и восстановление.",
        },
        {
          title: "Пространство",
          text: "Минимум шума, много воздуха и ритм, который помогает слышать себя яснее.",
        },
      ],
    },
    directions: {
      title: "Три направления практики",
      text: "ROOT объединяет форматы, которые позволяют практиковать в своём ритме: самостоятельно, вживую и внутри поддерживающего клуба.",
      items: [
        {
          title: "Записанные практики",
          text: "Каталог занятий с доступом после покупки: от коротких утренних классов до глубоких восстановительных сессий.",
          href: "/ru/practices",
        },
        {
          title: "Живые занятия",
          text: "Регулярные онлайн-встречи с календарём, регистрацией и ссылкой на трансляцию после оплаты.",
          href: "/ru/live",
        },
        {
          title: "Подписка",
          text: "ROOT Club с полной библиотекой практик, новыми занятиями каждую неделю и закрытым пространством сообщества.",
          href: "/ru/membership",
        },
      ],
    },
    aboutPreview: {
      title: "Обо мне",
      text: "Мой путь в йоге начался как поиск внутренней тишины. Сегодня ROOT — это пространство практик, где тело, дыхание и нервная система работают вместе, а не против друг друга.",
      bullets: [
        "Мягкий, бережный подход к телу",
        "Фокус на дыхании и устойчивости",
        "Практики, которые можно вписать в реальную жизнь",
      ],
    },
    testimonials: {
      title: "Отзывы учеников",
      text: "Люди приходят в ROOT за практикой, а остаются ради состояния после неё.",
      items: [
        {
          quote: "После занятий появляется редкое ощущение, что я снова в своём теле и в своей жизни.",
          author: "Анна",
          role: "ученица ROOT Club",
        },
        {
          quote: "Это не просто йога, а пространство, где можно замедлиться без чувства вины.",
          author: "Мария",
          role: "участница живых классов",
        },
        {
          quote: "Практики помогают мне возвращаться к спокойствию даже в самые перегруженные недели.",
          author: "Елена",
          role: "покупатель записанных классов",
        },
      ],
    },
    invite: {
      title: "Присоединиться к практике ROOT",
      text: "Начните с бесплатного класса, выберите первую практику или войдите в подписку, чтобы выстроить устойчивый ритм поддержки для себя.",
    },
    freePractice: {
      title: "Бесплатная практика для знакомства",
      text: "15-минутный класс на дыхание, мягкую мобилизацию и возвращение в тело. Хороший первый шаг для новых участников.",
      note: "Идеально как лид-магнит и первая точка доверия перед покупкой полноценной практики.",
    },
    about: {
      title: "Обо мне и философии ROOT",
      intro: "ROOT вырос из желания соединить йогу, работу с телом и бережный взгляд на нервную систему в одном спокойном пространстве.",
      story: [
        "Йога пришла в мою жизнь как способ почувствовать опору, когда внешний ритм становился слишком быстрым.",
        "Со временем практика стала не только про форму движения, но и про способность слышать сигналы тела, дышать глубже и выбирать мягкость вместо давления.",
        "Сегодня ROOT — это онлайн-платформа, где каждая практика помогает укреплять внутреннюю опору и возвращать устойчивость в повседневность.",
      ],
      approach: [
        {
          title: "Путь в йоге",
          text: "От внешней дисциплины к глубокой внутренней работе, где внимание важнее интенсивности.",
        },
        {
          title: "Подход к телу",
          text: "Без насилия и перегруза. С уважением к состоянию, ритму и возможностям человека сегодня.",
        },
        {
          title: "Нервная система",
          text: "Практика строится так, чтобы снижать перегрузку и помогать телу чувствовать безопасность.",
        },
      ],
      portraitNote: "Здесь рекомендуется разместить тёплый портрет преподавателя в естественных оттенках бренда.",
    },
    practices: {
      title: "Каталог практик",
      text: "Записанные занятия доступны сразу после покупки в личном кабинете. Каждая карточка может быть связана с оплатой и защищённым видео.",
      filters: [
        "Утренние практики",
        "Расслабление и снятие стресса",
        "Раскрытие грудной клетки",
        "Дыхание и медитации",
        "Заземляющие практики",
      ],
      items: practiceCatalog.ru,
    },
    live: {
      title: "Живые онлайн-занятия",
      text: "Календарь ближайших классов с временем, форматом и мягкой структурой регистрации. После покупки пользователь получает ссылку на трансляцию.",
      note: "Подходит для интеграции с Zoom, Tally, Calendly или кастомной checkout-логикой.",
      items: liveSessions.ru,
    },
    membership: {
      title: "Подписка ROOT Club",
      text: "Клуб для тех, кто хочет практиковать регулярно и иметь устойчивую систему поддержки: библиотека, новые классы, записи и закрытое пространство общения.",
      benefits: [
        "Доступ ко всем практикам в библиотеке",
        "Новые занятия каждую неделю",
        "Записи прошедших live-классов",
        "Закрытое сообщество участников",
        "Автоматическое продление подписки",
      ],
      plans: [
        {
          name: "Ежемесячно",
          price: "2 900 ₽ / месяц",
          text: "Гибкий формат для регулярной практики без долгого обязательства.",
        },
        {
          name: "Ежегодно",
          price: "28 000 ₽ / год",
          text: "Для тех, кто хочет закрепить ритм и получить более выгодную стоимость.",
        },
      ],
    },
    account: {
      title: "Личный кабинет",
      text: "Интерфейс для доступа к купленным практикам, подписке и истории платежей. Экран уже подготовлен под будущую интеграцию авторизации и оплаты.",
      sections: [
        {
          title: "Регистрация и вход",
          text: "Поддержка email/sign-in сценариев и безопасного доступа к контенту.",
        },
        {
          title: "Мои практики",
          text: "Библиотека купленных видео с защищённым просмотром внутри платформы.",
        },
        {
          title: "История платежей",
          text: "Транзакции, статусы и детали по подписке или разовым покупкам.",
        },
      ],
    },
    blog: {
      title: "Блог",
      text: "Материалы о практике йоги, дыхании, заземлении и работе с телом помогают привлекать органический трафик и усиливать экспертность бренда.",
      items: articles.ru,
    },
    contact: {
      title: "Контакты",
      text: "Для сотрудничества, вопросов по практике или личных запросов можно написать через форму или в соцсетях проекта.",
      socials: [
        { label: "Instagram", value: "@root.yoga" },
        { label: "Telegram", value: "сообщество ROOT" },
        { label: "Email", value: "hello@rootyoga.studio" },
      ],
      form: {
        name: "Имя",
        email: "Email",
        message: "Сообщение",
        submit: "Отправить",
      },
    },
    footer: {
      text: "Онлайн-платформа практик для тела, дыхания и внутренней опоры.",
      rights: "Все права защищены.",
    },
    homePage: {
      heroBadge: "Платформа практик ROOT",
      videoBadge: "Видео-практика",
      philosophyEyebrow: "Польза йоги",
      welcomeEyebrow: "Добро пожаловать в ROOT",
      welcomeTitleSuffix: "для большей внутренней опоры",
      founderName: "ROOT Yoga",
      founderRole: "основательница и преподаватель",
      aboutLinkLabel: "Узнать больше",
      servicesEyebrow: "Что мы делаем",
      servicesTitle: "Наши направления",
      coursesEyebrow: "Выберите формат",
      coursesTitle: "Каталог курсов",
      coursesLinkLabel: "Выбрать класс",
      testimonialsEyebrow: "Отзывы",
      ctaTitle: "Древняя практика для более устойчивого завтра",
      ctaLinkLabel: "Присоединиться",
      growthEyebrow: "Растём вместе",
      growthTitle: "Развивайте практику вместе с ROOT",
      partnerMarks: ["ROOT LAB", "БАЛАНС", "ДЫХАНИЕ", "ОПОРА", "ТИШИНА", "ПРОСТРАНСТВО"],
    },
    aboutPage: {
      heroEyebrow: "О ROOT",
      storyEyebrow: "История",
      storyTitle: "Путь, из которого вырос ROOT",
      approachEyebrow: "Подход",
      approachTitle: "Как строится практика",
      approachText:
        "ROOT построен не вокруг давления, а вокруг внимания, регуляции и такого движения, в котором тело чувствует поддержку.",
      ctaTitle: "Войдите в практику с более устойчивой опорой",
    },
    practicesPage: {
      heroEyebrow: "Библиотека практик ROOT",
      heroBadge: "Записанные сессии",
      coursesEyebrow: "Каталог курсов",
      coursesTitle: "Выберите ритм своей практики",
      whyEyebrow: "Почему это работает",
      whyTitle: "Библиотека, созданная для реальной жизни",
      whyText:
        "Каждый класс задуман так, чтобы реально вписываться в неделю: достаточно короткий, чтобы к нему возвращаться, достаточно мягкий, чтобы регулировать состояние, и достаточно ясный по структуре.",
      ctaTitle: "Начните с одного класса и постепенно выстройте устойчивую практику",
    },
    livePage: {
      heroEyebrow: "Расписание живых классов ROOT",
      heroBadge: "Ссылки на Zoom после покупки",
      calendarEyebrow: "Ближайший календарь",
      calendarTitle: "Выберите живую сессию",
      benefitsEyebrow: "Преимущества live-формата",
      benefitsTitle: "Поддержка в реальном времени и общий ритм",
      benefitsText:
        "Живые классы нужны для присутствия, структуры и мягкой ответственности. Они помогают практике двигаться в реальном времени, оставаясь частью спокойного бренд-опыта.",
      benefitItems: ["Регулярный ритм", "Доступ через Zoom", "Записи для повтора"],
      benefitItemText: "Простая и ясная структура участия, которая делает живой формат спокойным и понятным для пользователя.",
    },
    membershipPage: {
      heroEyebrow: "ROOT Club",
      benefitsEyebrow: "Преимущества подписки",
      benefitsTitle: "Устойчивая структура для регулярной практики",
      benefitsText:
        "Клуб задуман не как перегрузка, а как ритм. Внутри всё должно быть понятно: что входит, как часто обновляется и почему в этом хочется оставаться.",
      areaEyebrow: "Личный кабинет участника",
      areaTitle: "Что видит участник внутри",
      areaText:
        "Обещание подписки должно совпадать с самим продуктом. Эти блоки объясняют логику доступа и готовят приватную часть платформы к будущим интеграциям.",
    },
    accountPage: {
      heroEyebrow: "Платформа ROOT",
      sectionsEyebrow: "Разделы платформы",
      sectionsTitle: "Приватный доступ, построенный на ясности",
      accessEyebrow: "Логика доступа",
      accessTitle: "Покупка, доступ и история в одном сценарии",
      accessText:
        "Личный кабинет — это точка встречи продукта и коммерции. Структура уже подготовлена так, чтобы позже авторизация, платежи и защита видео встроились в чистый интерфейс.",
      accessItems: ["Безопасный доступ", "Защищённые видео", "История оплат"],
      accessItemText: "Спокойный интерфейс, который может вырасти в полноценный продукт, не меняя визуальный язык сайта.",
    },
    blogPage: {
      heroEyebrow: "Редакция ROOT",
      featuredEyebrow: "Главный материал",
      readMoreLabel: "Читать дальше",
      moreEyebrow: "Другие статьи",
      moreTitle: "Заметки о практике и внимании к телу",
      articleLinkLabel: "Читать статью",
      writingEyebrow: "Зачем нужен журнал",
      writingTitle: "Медленный взгляд формирует доверие",
      writingText:
        "Журнал помогает переводить подход ROOT в слова: не только что практиковать, но и почему это работает, как ощущается в теле и как к этому возвращаться регулярно.",
      ctaTitle: "Хотите сотрудничать или задать вопрос о практике?",
    },
    contactPage: {
      heroEyebrow: "Контакты ROOT",
      heroBadge: "Сотрудничество, классы, партнёрства",
      touchEyebrow: "Связаться",
      touchTitle: "Пусть разговор начнётся спокойно",
      touchText:
        "Используйте форму, чтобы спросить о занятиях, частной работе, партнёрствах или любом вопросе, связанном с практикой ROOT. Ответ должен быть таким же продуманным, как и сама платформа.",
      formEyebrow: "Контактная форма",
      valuesEyebrow: "Принципы ответа",
      valuesTitle: "Ясная, тёплая и внимательная коммуникация",
      valuesText:
        "Контакт — это часть бренд-опыта. Страница должна ощущаться не как техническая форма, а как приглашение к вдумчивому разговору.",
      valueItems: ["Частные сессии", "Бренд-партнёрства", "Вопросы о практике"],
      valueItemText: "Отдельная точка входа для запросов, которым нужны внимание, ясность и спокойный ответ.",
      ctaTitle: "Готовы практиковать, сотрудничать или задать вопрос?",
    },
  },
  en: {
    localeLabel: "EN",
    switchLabel: "RU",
    ui: {
      menu: "Menu",
      menuDescription: "Online yoga platform",
    },
    nav: [
      { href: "/en/about", label: "About" },
      { href: "/en/practices", label: "Practices" },
      { href: "/en/live", label: "Live Classes" },
      { href: "/en/membership", label: "Membership" },
      { href: "/en/blog", label: "Blog" },
      { href: "/en/contact", label: "Contact" },
      { href: "/en/account", label: "Account" },
    ],
    cta: {
      start: "Start Practice",
      explore: "Browse Practices",
      join: "Join ROOT",
      getFree: "Get Free Practice",
    },
    hero: {
      eyebrow: "ROOT online yoga",
      title: "The power is within you",
      subtitle:
        "A calm and spacious practice for body and nervous system, designed to restore support, breath and a grounded inner rhythm.",
      primary: "Start Practice",
      secondary: "Free Practice",
      highlights: [
        "Recorded classes inside a personal account",
        "Live online sessions with Zoom links after purchase",
        "ROOT Club membership with weekly updates",
      ],
    },
    philosophy: {
      title: "Practice as a return to self",
      text:
        "ROOT is a digital space where yoga becomes less about performance and more about support, stillness and coming back to the body with care.",
      pillars: [
        {
          title: "Grounding",
          text: "Practices that restore bodily awareness and reduce the constant pull of tension.",
        },
        {
          title: "Nervous system",
          text: "Breath, pacing and class structure are chosen to support regulation and recovery.",
        },
        {
          title: "Space",
          text: "Minimal noise, generous room and a rhythm that makes inner listening easier.",
        },
      ],
    },
    directions: {
      title: "Three ways to practice",
      text: "ROOT combines formats that let people practice in their own rhythm: independently, live and within a supportive membership structure.",
      items: [
        {
          title: "Recorded practices",
          text: "A catalog of classes unlocked after purchase, from short morning flows to deeper restorative sessions.",
          href: "/en/practices",
        },
        {
          title: "Live classes",
          text: "Regular online sessions with scheduling, registration and post-payment streaming links.",
          href: "/en/live",
        },
        {
          title: "Membership",
          text: "ROOT Club with the full practice library, weekly releases and a private community space.",
          href: "/en/membership",
        },
      ],
    },
    aboutPreview: {
      title: "About me",
      text: "My path in yoga began as a search for inner quiet. ROOT is now a platform where body, breath and the nervous system are invited to work together.",
      bullets: [
        "A gentle, body-aware approach",
        "Focused on breath and stability",
        "Practices that fit into real life",
      ],
    },
    testimonials: {
      title: "Student reflections",
      text: "People come to ROOT for practice and stay for the way they feel afterward.",
      items: [
        {
          quote: "After class I feel like I am back in my body and back in my own life.",
          author: "Anna",
          role: "ROOT Club member",
        },
        {
          quote: "This is more than yoga. It is a place where slowing down feels safe.",
          author: "Maria",
          role: "live class participant",
        },
        {
          quote: "These sessions help me come back to calm even during the most overloaded weeks.",
          author: "Elena",
          role: "recorded class customer",
        },
      ],
    },
    invite: {
      title: "Join the ROOT practice",
      text: "Begin with the free class, choose your first practice or step into the membership to build a sustainable rhythm of support.",
    },
    freePractice: {
      title: "Free practice for new students",
      text: "A 15-minute class for breath, gentle mobility and a grounded return into the body. Ideal as a warm first step.",
      note: "A strong lead magnet and trust-building entry point before a full purchase.",
    },
    about: {
      title: "About me and the ROOT philosophy",
      intro: "ROOT grew from the desire to bring yoga, bodywork and nervous system awareness into one calm digital space.",
      story: [
        "Yoga entered my life as a way to feel supported when the outer rhythm became too fast.",
        "Over time, practice became less about form and more about listening to the body, breathing with depth and choosing softness over pressure.",
        "Today, ROOT is an online platform where each class helps strengthen inner grounding and everyday resilience.",
      ],
      approach: [
        {
          title: "Path in yoga",
          text: "A movement from external discipline toward deeper inner work where attention matters more than intensity.",
        },
        {
          title: "Approach to the body",
          text: "Without force or overload. With respect for the state, rhythm and real capacity of the person today.",
        },
        {
          title: "Nervous system",
          text: "Classes are shaped to reduce overwhelm and help the body feel safe.",
        },
      ],
      portraitNote: "This section is ready for a warm, natural portrait of the teacher in the ROOT visual palette.",
    },
    practices: {
      title: "Practice library",
      text: "Recorded sessions become available immediately after purchase inside the member area. Each card can later connect to checkout and protected video access.",
      filters: [
        "Morning practices",
        "Relaxation and stress release",
        "Chest opening",
        "Breath and meditation",
        "Grounding practices",
      ],
      items: practiceCatalog.en,
    },
    live: {
      title: "Live online classes",
      text: "A schedule for upcoming sessions with time, format and a soft registration flow. After purchase the user receives a streaming link.",
      note: "Prepared for Zoom, Tally, Calendly or custom checkout integration.",
      items: liveSessions.en,
    },
    membership: {
      title: "ROOT Club membership",
      text: "A club for people who want a regular practice rhythm and a dependable support system: library access, new classes, replays and a private community.",
      benefits: [
        "Access to the full class library",
        "New sessions every week",
        "Replays of live classes",
        "Private member community",
        "Automatic subscription renewal",
      ],
      plans: [
        {
          name: "Monthly",
          price: "$29 / month",
          text: "A flexible format for steady practice without long commitment.",
        },
        {
          name: "Yearly",
          price: "$280 / year",
          text: "For members who want to lock in their rhythm and a stronger value.",
        },
      ],
    },
    account: {
      title: "Personal account",
      text: "A member area for purchased practices, active subscriptions and payment history. The screen is already structured for future auth and payment integration.",
      sections: [
        {
          title: "Sign up and login",
          text: "Support for email-based access and secure entry to private content.",
        },
        {
          title: "My practices",
          text: "A purchased video library with protected in-platform streaming.",
        },
        {
          title: "Payment history",
          text: "Transactions, statuses and subscription or one-time purchase details.",
        },
      ],
    },
    blog: {
      title: "Journal",
      text: "Articles on yoga, breath, grounding and body awareness help grow organic search traffic while reinforcing the teacher's point of view.",
      items: articles.en,
    },
    contact: {
      title: "Contact",
      text: "For collaborations, practice questions or personal requests, reach out through the form or the social channels below.",
      socials: [
        { label: "Instagram", value: "@root.yoga" },
        { label: "Telegram", value: "ROOT community" },
        { label: "Email", value: "hello@rootyoga.studio" },
      ],
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        submit: "Send message",
      },
    },
    footer: {
      text: "An online practice platform for body, breath and inner support.",
      rights: "All rights reserved.",
    },
    homePage: {
      heroBadge: "ROOT practice platform",
      videoBadge: "Video practice",
      philosophyEyebrow: "Benefit from yoga",
      welcomeEyebrow: "Welcome to ROOT",
      welcomeTitleSuffix: "for greater self control",
      founderName: "Laura Dwyer",
      founderRole: "Founder & instructor",
      aboutLinkLabel: "Discover about",
      servicesEyebrow: "What we do",
      servicesTitle: "Our service",
      coursesEyebrow: "You can choose",
      coursesTitle: "Offering courses",
      coursesLinkLabel: "Join classes",
      testimonialsEyebrow: "Testimonials",
      ctaTitle: "The ancient practice for better tomorrow",
      ctaLinkLabel: "Join us",
      growthEyebrow: "Grow with us",
      growthTitle: "Take in the success with us",
      partnerMarks: ["ROOT Lab", "Balance Co", "Breath Club", "Ground Studio", "Still Mind", "Inner Space"],
    },
    aboutPage: {
      heroEyebrow: "About ROOT",
      storyEyebrow: "Story",
      storyTitle: "The path behind ROOT",
      approachEyebrow: "Approach",
      approachTitle: "How the practice is built",
      approachText:
        "ROOT is not built around pressure. It is built around attention, regulation and a form of movement that helps the body feel supported.",
      ctaTitle: "Step into the practice with a steadier foundation",
    },
    practicesPage: {
      heroEyebrow: "ROOT practice library",
      heroBadge: "Recorded sessions",
      coursesEyebrow: "Offering courses",
      coursesTitle: "Choose your practice rhythm",
      whyEyebrow: "Why it works",
      whyTitle: "A library built for real life",
      whyText:
        "Each class is designed to be useful in an actual week: short enough to return to often, calm enough to regulate, and structured enough to feel clear.",
      ctaTitle: "Begin with one class and build a steadier practice from there",
    },
    livePage: {
      heroEyebrow: "ROOT live schedule",
      heroBadge: "Zoom links after purchase",
      calendarEyebrow: "Upcoming calendar",
      calendarTitle: "Choose a live session",
      benefitsEyebrow: "Live benefits",
      benefitsTitle: "Real-time support and a shared rhythm",
      benefitsText:
        "Live sessions are for presence, structure and subtle accountability. They keep the practice moving in real time while still fitting into a gentle brand experience.",
      benefitItems: ["Scheduled rhythm", "Zoom access", "Replay support"],
      benefitItemText: "A clear, minimal structure that keeps live participation simple and calm for the user.",
    },
    membershipPage: {
      heroEyebrow: "ROOT Club",
      benefitsEyebrow: "Membership benefits",
      benefitsTitle: "A steady structure for ongoing practice",
      benefitsText:
        "The club is designed for rhythm rather than overload. Everything inside should feel clear: what you get, how often it updates and why it is worth staying.",
      areaEyebrow: "Member area",
      areaTitle: "What members see inside",
      areaText:
        "The membership promise has to match the product. These sections explain the access flow and prepare the private area for later integrations.",
    },
    accountPage: {
      heroEyebrow: "ROOT platform",
      sectionsEyebrow: "Platform sections",
      sectionsTitle: "Private access designed for clarity",
      accessEyebrow: "Access logic",
      accessTitle: "Purchase, access and history in one flow",
      accessText:
        "The account is where commerce and experience meet. The structure is already prepared so later auth, payments and video protection can slot into a clean UI.",
      accessItems: ["Secure access", "Protected videos", "Payment history"],
      accessItemText: "A calm backend-facing interface that can grow into a real product without changing the visual language.",
    },
    blogPage: {
      heroEyebrow: "ROOT editorial",
      featuredEyebrow: "Featured article",
      readMoreLabel: "Read more",
      moreEyebrow: "More articles",
      moreTitle: "Practice notes and body awareness",
      articleLinkLabel: "Read article",
      writingEyebrow: "Why writing matters",
      writingTitle: "A slower point of view builds trust",
      writingText:
        "The journal helps translate ROOT into words: not only what to practice, but why it works, how it feels, and how to return to it consistently.",
      ctaTitle: "Want to collaborate or ask about the practice?",
    },
    contactPage: {
      heroEyebrow: "ROOT contact",
      heroBadge: "Collaborations, classes, partnerships",
      touchEyebrow: "Get in touch",
      touchTitle: "Let the conversation begin calmly",
      touchText:
        "Use the form to ask about classes, private collaborations, brand partnerships or anything related to ROOT practice. The response should feel as considered as the platform itself.",
      formEyebrow: "Contact form",
      valuesEyebrow: "Response values",
      valuesTitle: "Clear, warm and intentional communication",
      valuesText:
        "Contact is part of the brand experience. The page should feel less like a technical form and more like an invitation into a considered conversation.",
      valueItems: ["Private sessions", "Brand partnerships", "Practice questions"],
      valueItemText: "A dedicated entry point for requests that need thoughtful attention and a steady reply.",
      ctaTitle: "Ready to practice, collaborate or ask a question?",
    },
  },
};

export function getDictionary(locale: Locale) {
  return siteContent[locale];
}