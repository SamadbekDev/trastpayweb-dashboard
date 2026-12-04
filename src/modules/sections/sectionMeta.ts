import type { Lang } from "@/i18n/lang";
import type { TranslationKey } from "@/i18n/translations";
import type { SectionKey } from "@/modules/content/types";

export type SectionGroup = "global" | "home" | "products" | "services";

export type SectionMeta = {
  group: SectionGroup;
  /** Page of the public website where the block is shown; null = every page. */
  sitePath: string | null;
  icon: SectionIconName;
  description: Record<Lang, string>;
};

export type SectionIconName =
  | "layout"
  | "image"
  | "grid"
  | "piggy"
  | "coins"
  | "card"
  | "receipt"
  | "send"
  | "phone"
  | "currency"
  | "gift"
  | "news"
  | "calc"
  | "pin"
  | "briefcase"
  | "folder";

export const SECTION_GROUPS: ReadonlyArray<{
  id: SectionGroup;
  label: TranslationKey;
}> = [
  { id: "home", label: "groupHome" },
  { id: "products", label: "groupProducts" },
  { id: "services", label: "groupServices" },
  { id: "global", label: "groupGlobal" },
];

/**
 * What every CMS section edits and where it ends up on the website.
 * Keep in sync with the homepage app routes.
 */
export const SECTION_META: Record<SectionKey, SectionMeta> = {
  siteImages: {
    group: "global",
    sitePath: null,
    icon: "image",
    description: {
      ru: "Картинки страниц, не входящие в другие разделы: «О банке», «Акционерам», кредиты для бизнеса, превью ссылки.",
      en: "Page pictures outside the other sections: About, Shareholders, business loans, link preview.",
      uz: "Boshqa bo‘limlarga kirmaydigan sahifa rasmlari: «Bank haqida», «Aksiyadorlarga», biznes kreditlari, havola rasmi.",
    },
  },
  footer: {
    group: "global",
    sitePath: null,
    icon: "layout",
    description: {
      ru: "Телефоны, соцсети и реквизиты банка: подвал, телефон в шапке и страница «Контакты».",
      en: "Phones, social networks and bank requisites: footer, header phone and the Contacts page.",
      uz: "Telefonlar, ijtimoiy tarmoqlar va bank rekvizitlari: pastki qism, sarlavhadagi telefon va «Kontaktlar» sahifasi.",
    },
  },
  hero: {
    group: "home",
    sitePath: "/",
    icon: "image",
    description: {
      ru: "Большой баннер главной: заголовок, кнопка, две карточки и рейтинг банка.",
      en: "Home banner: title, button, two cards and the bank rating.",
      uz: "Bosh banner: sarlavha, tugma, ikki kartochka va bank reytingi.",
    },
  },
  products: {
    group: "home",
    sitePath: "/",
    icon: "grid",
    description: {
      ru: "Плитки продуктов банка на главной странице.",
      en: "Bank product tiles on the home page.",
      uz: "Bosh sahifadagi bank mahsulotlari kartochkalari.",
    },
  },
  currency: {
    group: "home",
    sitePath: "/",
    icon: "currency",
    description: {
      ru: "Курсы покупки, продажи и ЦБ — на главной и на странице «Курсы валют».",
      en: "Buy, sell and CBU rates — on the home page and the Exchange rates page.",
      uz: "Sotib olish, sotish va MB kurslari — bosh sahifada va «Valyuta kurslari» sahifasida.",
    },
  },
  offers: {
    group: "home",
    sitePath: "/",
    icon: "gift",
    description: {
      ru: "Акции и специальные предложения.",
      en: "Promotions and special offers.",
      uz: "Aksiyalar va maxsus takliflar.",
    },
  },
  news: {
    group: "home",
    sitePath: "/press-tsentr",
    icon: "news",
    description: {
      ru: "Все новости, объявления и продажа имущества: пресс-центр, страница каждой новости и слайдер на главной.",
      en: "All news, announcements and property sales: press centre, a page per item and the home page slider.",
      uz: "Barcha yangiliklar, e’lonlar va mulk sotuvi: press-markaz, har bir yangilik sahifasi va bosh sahifadagi slayder.",
    },
  },
  calculator: {
    group: "home",
    sitePath: "/",
    icon: "calc",
    description: {
      ru: "Калькулятор на главной: ставки, суммы и сроки вкладов, кредитов, автокредита и ипотеки.",
      en: "Home calculator: rates, amounts and terms of deposits, loans, car loans and mortgages.",
      uz: "Bosh sahifadagi kalkulyator: omonat, kredit, avtokredit va ipoteka stavkalari, summalari va muddatlari.",
    },
  },
  deposits: {
    group: "products",
    sitePath: "/vklady",
    icon: "piggy",
    description: {
      ru: "Список вкладов, фильтры и страница каждого вклада.",
      en: "Deposit list, filters and the page of each deposit.",
      uz: "Omonatlar ro‘yxati, filtrlar va har bir omonat sahifasi.",
    },
  },
  credits: {
    group: "products",
    sitePath: "/kredity",
    icon: "coins",
    description: {
      ru: "Кредиты: каталог, условия и страница каждого кредита.",
      en: "Loans: catalog, terms and the page of each loan.",
      uz: "Kreditlar: katalog, shartlar va har bir kredit sahifasi.",
    },
  },
  cards: {
    group: "products",
    sitePath: "/karty",
    icon: "card",
    description: {
      ru: "Банковские карты: каталог и страница каждой карты.",
      en: "Bank cards: catalog and the page of each card.",
      uz: "Bank kartalari: katalog va har bir karta sahifasi.",
    },
  },
  tariffs: {
    group: "services",
    sitePath: "/tarify",
    icon: "receipt",
    description: {
      ru: "Тарифы для физических и юридических лиц.",
      en: "Fees for individuals and businesses.",
      uz: "Jismoniy va yuridik shaxslar uchun tariflar.",
    },
  },
  transfers: {
    group: "services",
    sitePath: "/perevody",
    icon: "send",
    description: {
      ru: "Страница переводов: условия, системы, тарифы, FAQ.",
      en: "Transfers page: terms, systems, fees, FAQ.",
      uz: "O‘tkazmalar sahifasi: shartlar, tizimlar, tariflar, FAQ.",
    },
  },
  appBanner: {
    group: "services",
    sitePath: "/perevody",
    icon: "phone",
    description: {
      ru: "Баннер мобильного приложения со ссылками на сторы.",
      en: "Mobile app banner with store links.",
      uz: "Do‘kon havolalari bilan mobil ilova banneri.",
    },
  },
  offices: {
    group: "services",
    sitePath: "/filialy",
    icon: "pin",
    description: {
      ru: "Единый список офисов и банкоматов: карта, справочник, страницы продуктов и «Контакты».",
      en: "One list of offices and ATMs: map, directory, product pages and Contacts.",
      uz: "Ofis va bankomatlarning yagona ro‘yxati: xarita, ma’lumotnoma, mahsulot sahifalari va «Kontaktlar».",
    },
  },
  vacancies: {
    group: "services",
    sitePath: "/vakansii",
    icon: "briefcase",
    description: {
      ru: "Открытые вакансии, критерии отбора и анкета банка.",
      en: "Open vacancies, selection criteria and the application form.",
      uz: "Bo‘sh ish o‘rinlari, tanlov mezonlari va bank anketasi.",
    },
  },
  documents: {
    group: "services",
    sitePath: "/dokumenty",
    icon: "folder",
    description: {
      ru: "Нормативные документы, открытые данные и бланки договоров (с файлами PDF/Word).",
      en: "Regulatory documents, open data and contract forms (with PDF/Word files).",
      uz: "Me’yoriy hujjatlar, ochiq ma’lumotlar va shartnoma blankalari (PDF/Word fayllari bilan).",
    },
  },
  business: {
    group: "services",
    sitePath: "/biznes",
    icon: "briefcase",
    description: {
      ru: "Продукты для юрлиц и ИП, страницы продуктов, корпоративные карты, тарифы РКО и каталог кредитов для бизнеса.",
      en: "Products for companies, product pages, corporate cards, cash-service plans and the business loans catalog.",
      uz: "Yuridik shaxslar va YaTT mahsulotlari, mahsulot sahifalari, korporativ kartalar, HKK tariflari va biznes kreditlari katalogi.",
    },
  },
  about: {
    group: "services",
    sitePath: "/o-banke",
    icon: "layout",
    description: {
      ru: "Правление (приём и телефоны), кредитные рейтинги, бизнес-план, устав и правоустанавливающие документы.",
      en: "Management board (reception hours, phones), credit ratings, business plan, charter and legal documents.",
      uz: "Boshqaruv (qabul vaqti va telefonlar), kredit reytinglari, biznes-reja, ustav va huquqiy hujjatlar.",
    },
  },
  investors: {
    group: "services",
    sitePath: "/aktsioneram",
    icon: "coins",
    description: {
      ru: "Отчётность, отчёты эмитента, капитал, дивиденды, Наблюдательный совет, собрания и существенные факты.",
      en: "Financial and issuer reports, capital, dividends, supervisory board, meetings and material facts.",
      uz: "Moliyaviy va emitent hisobotlari, kapital, dividendlar, Kuzatuv kengashi, yig‘ilishlar va muhim faktlar.",
    },
  },
  appeals: {
    group: "services",
    sitePath: "/obrashcheniya",
    icon: "send",
    description: {
      ru: "График приёма граждан руководством и статистика обращений.",
      en: "Management reception schedule and appeal statistics.",
      uz: "Rahbariyatning fuqarolarni qabul qilish jadvali va murojaatlar statistikasi.",
    },
  },
};
