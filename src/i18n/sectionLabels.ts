import type { Lang } from "./lang";
import type { SectionKey } from "@/modules/content/types";

export const SECTION_LABELS_BY_LANG: Record<
  Lang,
  Record<SectionKey, string>
> = {
  ru: {
    header: "Шапка",
    hero: "Баннер",
    products: "Продукты",
    deposits: "Вклады",
    cards: "Карты",
    currency: "Курс валют",
    offers: "Предложения",
    news: "Новости",
    calculator: "Калькулятор",
    trastpay: "Trastpay",
    footer: "Подвал",
  },
  en: {
    header: "Header",
    hero: "Banner",
    products: "Products",
    deposits: "Deposits",
    cards: "Cards",
    currency: "Exchange rates",
    offers: "Offers",
    news: "News",
    calculator: "Calculator",
    trastpay: "Trastpay",
    footer: "Footer",
  },
  uz: {
    header: "Sarlavha",
    hero: "Banner",
    products: "Mahsulotlar",
    deposits: "Omonatlar",
    cards: "Kartalar",
    currency: "Valyuta kurslari",
    offers: "Takliflar",
    news: "Yangiliklar",
    calculator: "Kalkulyator",
    trastpay: "Trastpay",
    footer: "Pastki qism",
  },
};
