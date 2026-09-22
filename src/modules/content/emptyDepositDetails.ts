import type { DepositDetails, DepositProduct } from "./types";
import { emptyL } from "./localized";

function parseNumber(text: string, fallback: number) {
  const match = text.replace(",", ".").match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : fallback;
}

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
    highlights: [],
    benefits: [],
    stepsTitle: emptyL(),
    steps: [],
    calculatorTitle: emptyL(),
    calculatorRate: 0,
    calculatorRateCaption: emptyL(),
    calculatorImage: "",
    calculatorTerms: [],
    calculatorMin: 0,
    calculatorMax: 0,
    calculatorDefault: 0,
    calculatorCurrency: "UZS",
    conditionsTitle: emptyL(),
    conditions: [],
    documentsTitle: emptyL(),
    documents: [],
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
    calculatorTerms: [{ id: String(months), months, rate }],
  };
}
