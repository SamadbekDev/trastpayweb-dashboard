import type { DepositDetails, DepositProduct, LocalizedString } from "./types";
import { emptyL } from "./localized";

function parseNumber(text: string, fallback: number) {
  const match = text.replace(",", ".").match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : fallback;
}

const t = (ru: string, uz = ru, en = ru): LocalizedString => ({ ru, uz, en });

export function createEmptyDepositDetails(): DepositDetails {
  return {
    heroTitle: emptyL(),
    heroSubtitle: emptyL(),
    heroBullets: [],
    heroPrimaryCta: emptyL(),
    heroPrimaryHref: "",
    heroSecondaryCta: emptyL(),
    heroSecondaryHref: "",
    heroImage: "",
    highlightsTitle: t(
      "Условия открытия вклада",
      "Omonat ochish shartlari",
      "Deposit opening terms"
    ),
    highlights: [],
    benefits: [],
    stepsTitle: emptyL(),
    stepsSubtitle: emptyL(),
    stepsCta: emptyL(),
    stepsCtaHref: "#calculator",
    stepsBannerImage: "",
    steps: [],
    calculatorTitle: emptyL(),
    calculatorRate: 0,
    calculatorRateCaption: emptyL(),
    calculatorImage: "",
    calculatorChannels: [
      {
        id: "online",
        label: t("Онлайн вклад", "Onlayn omonat", "Online deposit"),
      },
      {
        id: "office",
        label: t("В отделении офиса", "Ofisda", "At a branch"),
      },
    ],
    calculatorTerms: [],
    calculatorMin: 0,
    calculatorMax: 0,
    calculatorDefault: 0,
    calculatorCurrency: "UZS",
    suggested: [],
    infoTitle: t(
      "Полезная информация",
      "Foydali ma’lumot",
      "Useful information"
    ),
    infoImage: "",
    infoTabs: [
      { id: "terms", label: t("Условия", "Shartlar", "Terms") },
      { id: "rates", label: t("Ставки", "Stavkalar", "Rates") },
      { id: "docs", label: t("Документы", "Hujjatlar", "Documents") },
      {
        id: "max",
        label: t(
          "Услуга «Максимум выгоды»",
          "«Maksimum foyda» xizmati",
          "Maximum benefit service"
        ),
      },
    ],
    infoTabContent: [
      {
        id: "terms",
        title: t(
          "Условия получения вклада",
          "Omonat olish shartlari",
          "Deposit eligibility terms"
        ),
        items: [
          t(
            "Гражданство Республики Узбекистан",
            "O‘zbekiston Respublikasi fuqaroligi",
            "Citizenship of Uzbekistan"
          ),
          t("Возраст от 18 лет", "Yoshi 18 dan yuqori", "Age from 18 years"),
          t(
            "Документ, удостоверяющий личность",
            "Shaxsni tasdiqlovchi hujjat",
            "Identity document"
          ),
          t(
            "Открытие вклада онлайн или в отделении банка",
            "Omonatni onlayn yoki bank bo‘limida ochish",
            "Open a deposit online or at a branch"
          ),
        ],
      },
      {
        id: "rates",
        title: t("Процентные ставки", "Foiz stavkalari", "Interest rates"),
        items: [
          t(
            "Ставка зависит от срока и программы вклада",
            "Stavka muddat va omonat dasturiga bog‘liq",
            "Rate depends on term and deposit program"
          ),
        ],
      },
      {
        id: "docs",
        title: t(
          "Необходимые документы",
          "Kerakli hujjatlar",
          "Required documents"
        ),
        items: [
          t(
            "Паспорт или ID-карта",
            "Pasport yoki ID-karta",
            "Passport or ID card"
          ),
        ],
      },
      {
        id: "max",
        title: t(
          "Услуга «Максимум выгоды»",
          "«Maksimum foyda» xizmati",
          "Maximum benefit service"
        ),
        items: [
          t(
            "Дополнительная надбавка к ставке при выполнении условий акции",
            "Aksiya shartlari bajarilganda stavkaga qo‘shimcha ustama",
            "Extra rate boost when promo conditions are met"
          ),
        ],
      },
    ],
    conditionsTitle: emptyL(),
    conditions: [],
    documentsTitle: t(
      "Документы и образцы",
      "Hujjatlar va namunalar",
      "Documents and samples"
    ),
    documents: [
      {
        id: "d1",
        title: t(
          "Образец договора вклада",
          "Omonat shartnomasi namunasi",
          "Sample deposit agreement"
        ),
        date: t("PDF · скачать", "PDF · yuklab olish", "PDF · download"),
        href: "#",
      },
      {
        id: "d2",
        title: t(
          "Информационный лист об основных условиях вклада",
          "Omonatning asosiy shartlari haqida axborot varaqasi",
          "Key deposit terms information sheet"
        ),
        date: t("PDF · скачать", "PDF · yuklab olish", "PDF · download"),
        href: "#",
      },
      {
        id: "d3",
        title: t(
          "Чек-лист до оформления договора вклада",
          "Omonat shartnomasini rasmiylashtirishdan oldingi chek-list",
          "Checklist before signing a deposit agreement"
        ),
        date: t("PDF · скачать", "PDF · yuklab olish", "PDF · download"),
        href: "#",
      },
    ],
    documentLinks: [],
    officesTitle: emptyL(),
    city: emptyL(),
    offices: [],
    atms: [],
    mapEmbedUrl: "",
    faqTitle: emptyL(),
    faq: [],
    faqMoreText: emptyL(),
  };
}

export function createDepositDetailsFromProduct(
  product: DepositProduct
): DepositDetails {
  const isFx = product.category === "fx";
  const rate = parseNumber(product.rate.ru, 0);
  const months = parseNumber(product.term.ru, 12);

  return {
    ...createEmptyDepositDetails(),
    heroTitle: product.title,
    heroSubtitle: product.description,
    heroPrimaryCta: product.primaryCta,
    heroPrimaryHref: product.primaryHref ?? "",
    heroSecondaryCta: product.secondaryCta,
    heroSecondaryHref: product.secondaryHref ?? "",
    heroImage: product.image,
    highlights: [
      {
        id: "rate",
        icon: "rate",
        value: product.rate,
        label: product.rateLabel,
      },
      {
        id: "amount",
        icon: "amount",
        value: product.amount,
        label: product.amountLabel,
      },
      {
        id: "term",
        icon: "term",
        value: product.term,
        label: product.termLabel,
      },
    ],
    calculatorRate: rate,
    calculatorCurrency: isFx ? "USD" : "UZS",
    calculatorMin: isFx ? 500 : 500_000,
    calculatorMax: isFx ? 1_000_000 : 5_000_000_000,
    calculatorDefault: isFx ? 10_000 : 100_000_000,
    calculatorImage: product.image,
    calculatorTerms: [{ id: String(months), months, rate }],
  };
}
