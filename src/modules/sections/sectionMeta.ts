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
  | "wallet"
  | "pin";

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
  header: {
    group: "global",
    sitePath: null,
    icon: "layout",
    description: {
      ru: "Логотип и кнопки в верхней части каждой страницы.",
      en: "Logo and buttons at the top of every page.",
      uz: "Har bir sahifa tepasidagi logotip va tugmalar.",
    },
  },
  footer: {
    group: "global",
    sitePath: null,
    icon: "layout",
    description: {
      ru: "Ссылки, контакты и соцсети внизу каждой страницы.",
      en: "Links, contacts and social networks at the bottom of every page.",
      uz: "Har bir sahifa pastidagi havolalar, kontaktlar va ijtimoiy tarmoqlar.",
    },
  },
  hero: {
    group: "home",
    sitePath: "/",
    icon: "image",
    description: {
      ru: "Большой баннер в самом верху главной страницы.",
      en: "The large banner at the very top of the home page.",
      uz: "Bosh sahifaning eng tepasidagi katta banner.",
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
      ru: "Курсы покупки и продажи валют.",
      en: "Currency buy and sell rates.",
      uz: "Valyutalarni sotib olish va sotish kurslari.",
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
    sitePath: "/",
    icon: "news",
    description: {
      ru: "Новости банка на главной странице.",
      en: "Bank news on the home page.",
      uz: "Bosh sahifadagi bank yangiliklari.",
    },
  },
  calculator: {
    group: "home",
    sitePath: "/",
    icon: "calc",
    description: {
      ru: "Калькулятор на главной: подписи, поля и кнопки.",
      en: "Home page calculator: captions, fields and buttons.",
      uz: "Bosh sahifadagi kalkulyator: yozuvlar, maydonlar va tugmalar.",
    },
  },
  trastpay: {
    group: "home",
    sitePath: "/",
    icon: "wallet",
    description: {
      ru: "Блок о платёжном приложении Trastpay.",
      en: "The Trastpay payment app block.",
      uz: "Trastpay to‘lov ilovasi haqidagi blok.",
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
      ru: "Филиалы, банкоматы, адреса и часы работы.",
      en: "Branches, ATMs, addresses and opening hours.",
      uz: "Filiallar, bankomatlar, manzillar va ish vaqti.",
    },
  },
};
