import type { SiteContent } from "./types";
import { createDefaultCredits } from "./defaultCredits";
import { createDefaultTariffs } from "./defaultTariffs";
import { emptyL, fromPlain } from "./localized";

/** Empty wireframe-safe content when API is unavailable. */
export function createEmptyContent(): SiteContent {
  return {
    header: {
      logo: "",
      logoText: "",
      navItems: [],
      utilityLinks: [],
      loginButtonText: "",
      menuButtonText: "",
      chips: [],
    },
    hero: {
      title: emptyL(),
      subtitle: emptyL(),
      buttonText: emptyL(),
      buttonHref: "",
      image: "",
      video: "",
      backgroundColor: "#C5DBF5",
      sideCards: [],
    },
    products: {
      title: emptyL(),
      items: [],
    },
    deposits: {
      title: emptyL(),
      tabs: [],
      groups: [],
      products: [],
    },
    credits: createDefaultCredits(),
    cards: {
      title: emptyL(),
      tabs: [],
      groups: [],
      products: [],
    },
    tariffs: createDefaultTariffs(),
    currency: {
      title: emptyL(),
      haveLabel: emptyL(),
      wantLabel: emptyL(),
      amountLabel: emptyL(),
      currencyLabel: emptyL(),
      seeAllText: emptyL(),
      seeAllHref: "",
      defaultFrom: "USD",
      defaultTo: "UZS",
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
      tabs: [],
      resultLabel: emptyL(),
      resultNote: emptyL(),
      amountLabel: emptyL(),
      termLabel: emptyL(),
      amountMin: 1_000_000,
      amountMax: 50_000_000,
      amountDefault: 5_000_000,
      termMinMonths: 6,
      termMaxMonths: 60,
      termDefaultMonths: 60,
      toggles: [],
      primaryCta: emptyL(),
      secondaryCta: emptyL(),
      disclaimer: emptyL(),
      backgroundImage: "",
      suggested: [],
    },
    trastpay: {
      title: emptyL(),
      paragraphs: [],
      ctaText: emptyL(),
      ctaHref: "",
      image: "",
    },
    officesPage: {
      officesTitle: fromPlain("Офисы банка и банкоматы"),
      defaultCity: fromPlain("Город Ташкент"),
      mapEmbedUrl: "",
      locations: [],
    },
    footer: {
      phones: [],
      socialLabel: "",
      social: [],
      columns: [],
      mobileTitle: "",
      qr: [],
      copyright: "",
      license: "",
    },
  };
}
