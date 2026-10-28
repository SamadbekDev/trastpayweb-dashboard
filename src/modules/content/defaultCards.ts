import type { LocalizedString } from "./types";

const t = (ru: string, uz = "", en = ""): LocalizedString => ({ ru, uz, en });

const ph = (w: number, h: number, text: string, bg = "dbe7ff", fg = "1f3fbf") =>
  `https://placehold.co/${w}x${h}/${bg}/${fg}?text=${encodeURIComponent(text)}`;

const rateLabel = t("Ставка, годовых", "Yillik stavka", "Annual rate");
const amountLabel = t("Сумма вклада", "Omonat summasi", "Deposit amount");
const termLabel = t("Срок", "Muddat", "Term");
const primaryCta = t("Подробнее", "Batafsil", "Details");
const secondaryCta = t("Стать клиентом", "Mijoz bo‘lish", "Become a client");

/** Cards catalog seed for CMS / empty draft. */
export function createDefaultCards() {
  return {
    title: t("Все типы карт", "Barcha karta turlari", "All card types"),
    tabs: [
      {
        id: "all",
        label: t("Все карты", "Barcha kartalar", "All cards"),
        filter: "all" as const,
      },
      {
        id: "sum",
        label: t("Суммовые карты", "So‘m kartalar", "UZS cards"),
        filter: "sum" as const,
      },
      {
        id: "fx",
        label: t("Валютные карты", "Valyuta kartalari", "FX cards"),
        filter: "fx" as const,
      },
      {
        id: "credit",
        label: t("Кредитные карты", "Kredit kartalari", "Credit cards"),
        filter: "credit" as const,
      },
    ],
    groups: [
      {
        id: "debit",
        title: t("Дебетовые карты", "Debet kartalar", "Debit cards"),
        badge: t("5 типов карт", "5 ta karta turi", "5 card types"),
      },
      {
        id: "uzcard",
        title: t(
          "UzCard/Humo карты",
          "UzCard/Humo kartalar",
          "UzCard/Humo cards"
        ),
        badge: t("4 типа карт", "4 ta karta turi", "4 card types"),
      },
    ],
    products: [
      {
        id: "visa-infinity",
        category: "sum" as const,
        groupId: "debit",
        title: t("Visa Infinity", "Visa Infinity", "Visa Infinity"),
        description: t(
          "Классический срочный вклад в отделении, максимальная ставка",
          "Bo‘limdagi klassik muddatli omonat, maksimal stavka",
          "Classic product in a branch, maximum rate"
        ),
        rate: t("До 23%", "23% gacha", "Up to 23%"),
        rateLabel,
        amount: t("От 500 000 сум", "500 000 so‘mdan", "From 500,000 UZS"),
        amountLabel,
        term: t("24 мес", "24 oy", "24 mo."),
        termLabel,
        primaryCta,
        primaryHref: "/karty/visa-infinity",
        secondaryCta,
        secondaryHref: "#",
        image: ph(348, 218, "Visa+Infinity", "1a1a2e", "ffffff"),
      },
      {
        id: "visa",
        category: "sum" as const,
        groupId: "debit",
        title: t("Visa", "Visa", "Visa"),
        description: t(
          "Классический срочный вклад в отделении, максимальная ставка",
          "Bo‘limdagi klassik muddatli omonat, maksimal stavka",
          "Classic product in a branch, maximum rate"
        ),
        rate: t("До 23%", "23% gacha", "Up to 23%"),
        rateLabel,
        amount: t("От 500 000 сум", "500 000 so‘mdan", "From 500,000 UZS"),
        amountLabel,
        term: t("24 мес", "24 oy", "24 mo."),
        termLabel,
        primaryCta,
        primaryHref: "/karty/visa",
        secondaryCta,
        secondaryHref: "#",
        image: ph(348, 218, "Visa", "2d6ee3", "ffffff"),
      },
      {
        id: "maksadli-card",
        category: "sum" as const,
        groupId: "debit",
        title: t("Максадли", "Maqsadli", "Maksadli"),
        description: t(
          "Классический срочный вклад в отделении, максимальная ставка",
          "Bo‘limdagi klassik muddatli omonat, maksimal stavka",
          "Classic product in a branch, maximum rate"
        ),
        rate: t("До 23%", "23% gacha", "Up to 23%"),
        rateLabel,
        amount: t("От 500 000 сум", "500 000 so‘mdan", "From 500,000 UZS"),
        amountLabel,
        term: t("24 мес", "24 oy", "24 mo."),
        termLabel,
        primaryCta,
        primaryHref: "/karty/maksadli-card",
        secondaryCta,
        secondaryHref: "#",
        image: ph(348, 218, "Maksadli", "cfe0ff", "1a4fd6"),
      },
      {
        id: "istiklol",
        category: "fx" as const,
        groupId: "uzcard",
        title: t("Истиклол", "Istiqlol", "Istiklol"),
        description: t(
          "Валютный вклад в долларах с пополнением в первые 6 мес",
          "Birinchi 6 oyda to‘ldirish mumkin dollar omonati",
          "USD product with top-up in the first 6 months"
        ),
        rate: t("До 6%", "6% gacha", "Up to 6%"),
        rateLabel,
        amount: t("От 500 $", "500 $ dan", "From $500"),
        amountLabel,
        term: t("13 мес", "13 oy", "13 mo."),
        termLabel,
        primaryCta,
        primaryHref: "/karty/istiklol",
        secondaryCta,
        secondaryHref: "#",
        image: ph(348, 218, "UnionPay", "0f3d2e", "ffffff"),
      },
    ],
  };
}
