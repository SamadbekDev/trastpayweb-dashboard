import type { SiteContent } from "./types";
import { createDefaultCredits } from "./defaultCredits";
import { createDefaultTariffs } from "./defaultTariffs";
import { createDefaultCalcModes, createEmptyRequisites } from "./defaultHome";
import { emptyL } from "./localized";

/** Empty wireframe-safe content when API is unavailable. */
export function createEmptyContent(): SiteContent {
  return {
    hero: {
      title: emptyL(),
      subtitle: emptyL(),
      buttonText: emptyL(),
      buttonHref: "",
      sideCards: [],
      ratingValue: "",
      ratingLabel: emptyL(),
    },
    products: {
      title: emptyL(),
      items: [],
    },
    deposits: {
      title: emptyL(),
      groups: [],
      products: [],
    },
    credits: createDefaultCredits(),
    cards: {
      title: emptyL(),
      groups: [],
      products: [],
    },
    tariffs: createDefaultTariffs(),
    currency: {
      title: emptyL(),
      updatedAt: "",
      rates: [],
    },
    offers: {
      title: emptyL(),
      slides: [],
    },
    news: {
      title: emptyL(),
      items: [],
      promo: {
        title: emptyL(),
        subtitle: emptyL(),
        ctaText: emptyL(),
        href: "",
        image: "",
      },
    },
    calculator: {
      disclaimer: emptyL(),
      ...createDefaultCalcModes(),
    },
    vacancies: {
      intro: emptyL(),
      criteria: [],
      items: [],
      formFile: "",
      formFileLabel: emptyL(),
    },
    documents: { categories: [], openData: [], blanks: [] },
    officesPage: { locations: [] },
    footer: {
      phones: [],
      social: [],
      copyright: emptyL(),
      license: emptyL(),
      requisites: createEmptyRequisites(),
    },
  };
}
