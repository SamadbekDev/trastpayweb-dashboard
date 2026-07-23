import type { SiteContent } from "./types";

/** Empty wireframe-safe content when API is unavailable. */
export function createEmptyContent(): SiteContent {
  return {
    header: {
      logo: "",
      logoText: "",
      navItems: [],
      utilityLinks: [],
      loginButtonText: "",
      language: "",
      secondaryNav: [],
      menuButtonText: "",
    },
    hero: {
      title: "",
      highlightText: "",
      backgroundColor: "#e8eef5",
      image: "",
      buttonText: "",
      buttonHref: "",
    },
    productTabs: {
      title: "",
      tabs: [],
    },
    promoCarousel: {
      title: "",
      slides: [],
    },
    calculatorTabs: {
      title: "",
      tabs: [],
    },
    depositSteps: {
      title: "",
      steps: [],
    },
    depositCalculator: {
      offerBannerText: "",
      offerBannerButtonText: "",
      title: "",
      currencyLabel: "",
      currencyOptions: [],
      termLabel: "",
      amountLabel: "",
      replenishableLabel: "",
      rateBoxColor: "#0c3366",
      rateLabel: "",
      yieldLabel: "",
      endAmountLabel: "",
      legalText: "",
      resultLabel: "",
      resultNote: "",
      ctaText: "",
    },
    services: {
      title: "",
      ratesTitle: "",
      ratesDropdownLabel: "",
      moreCurrenciesText: "",
      ratesDisclaimer: "",
      currencies: [],
      cards: [],
    },
    instantCard: {
      title: "",
      subtitle: "",
      image: "",
      features: [],
    },
    mobileApp: {
      title: "",
      promoText: "",
      icon: "",
      backgroundColor: "#e8eef5",
      androidButtonText: "",
      iosButtonText: "",
      androidHref: "",
      iosHref: "",
      mockups: [],
    },
  };
}
