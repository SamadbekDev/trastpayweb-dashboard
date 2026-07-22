import type { Lang } from "./lang";
import type { SectionKey } from "@/modules/content/types";

export const SECTION_LABELS_BY_LANG: Record<
  Lang,
  Record<SectionKey, string>
> = {
  ru: {
    header: "Шапка",
    hero: "Hero-баннер",
    productTabs: "Выбирайте лучшее",
    promoCarousel: "Получайте больше",
    calculatorTabs: "Быстрый расчёт",
    depositSteps: "Открыть вклад легко",
    depositCalculator: "Калькулятор вклада",
    services: "Сервисы",
    instantCard: "Моментальная карта",
    mobileApp: "Мобильное приложение",
  },
  en: {
    header: "Header",
    hero: "Hero banner",
    productTabs: "Choose the best",
    promoCarousel: "Get more",
    calculatorTabs: "Quick calculation",
    depositSteps: "Open a deposit easily",
    depositCalculator: "Deposit calculator",
    services: "Services",
    instantCard: "Instant card",
    mobileApp: "Mobile app",
  },
  uz: {
    header: "Sarlavha",
    hero: "Hero banner",
    productTabs: "Eng yaxshisini tanlang",
    promoCarousel: "Ko‘proq oling",
    calculatorTabs: "Tez hisob-kitob",
    depositSteps: "Depozitni oson oching",
    depositCalculator: "Depozit kalkulyatori",
    services: "Xizmatlar",
    instantCard: "Tezkor karta",
    mobileApp: "Mobil ilova",
  },
};

