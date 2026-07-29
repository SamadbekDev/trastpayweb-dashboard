import type { SiteContent } from "./types";
import { emptyL } from "./localized";

/** Empty wireframe-safe content when API is unavailable. */
export function createEmptyContent(): SiteContent {
  return {
    header: {
      logo: "",
      logoText: emptyL(),
      navItems: [],
      utilityLinks: [],
      loginButtonText: emptyL(),
      language: "",
      secondaryNav: [],
      menuButtonText: emptyL(),
    },
    hero: {
      title: emptyL(),
      highlightText: emptyL(),
      backgroundColor: "#e8eef5",
      image: "",
      buttonText: emptyL(),
      buttonHref: "",
    },
    productTabs: {
      title: emptyL(),
      tabs: [],
    },
    promoCarousel: {
      title: emptyL(),
      slides: [],
    },
    calculatorTabs: {
      title: emptyL(),
      tabs: [],
    },
    depositSteps: {
      title: emptyL(),
      steps: [],
    },
    depositCalculator: {
      offerBannerText: emptyL(),
      offerBannerButtonText: emptyL(),
      title: emptyL(),
      currencyLabel: emptyL(),
      currencyOptions: [],
      termLabel: emptyL(),
      amountLabel: emptyL(),
      replenishableLabel: emptyL(),
      rateBoxColor: "#0c3366",
      rateLabel: emptyL(),
      yieldLabel: emptyL(),
      endAmountLabel: emptyL(),
      legalText: emptyL(),
      resultLabel: emptyL(),
      resultNote: emptyL(),
      ctaText: emptyL(),
    },
    services: {
      title: emptyL(),
      ratesTitle: emptyL(),
      ratesDropdownLabel: emptyL(),
      moreCurrenciesText: emptyL(),
      moreCurrenciesHref: "",
      ratesDisclaimer: emptyL(),
      ratesDisclaimerLinkText: emptyL(),
      ratesDisclaimerLinkHref: "",
      currencies: [],
      cards: [],
    },
    instantCard: {
      title: emptyL(),
      subtitle: emptyL(),
      image: "",
      features: [],
    },
    mobileApp: {
      title: emptyL(),
      promoText: emptyL(),
      icon: "",
      backgroundColor: "#e8eef5",
      androidButtonText: emptyL(),
      iosButtonText: emptyL(),
      androidHref: "",
      iosHref: "",
      mockups: [],
    },
  };
}
