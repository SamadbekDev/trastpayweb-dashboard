import { createDefaultCredits, type CreditsContent } from "./defaultCredits";

/**
 * CMS drafts created before the micro template often have:
 * - products.groupId === "micro" but template === "standard"
 * - pages.micro missing / pages null
 * Without this, homepage never mounts CreditMicroView.
 */
export function normalizeCredits(credits: CreditsContent): CreditsContent {
  const defaults = createDefaultCredits();
  const pages = {
    ...defaults.pages,
    ...(credits.pages || {}),
  };

  if (!pages.micro || pages.micro.template !== "micro") {
    pages.micro = defaults.pages.micro;
  } else {
    // Keep CMS edits, but backfill empty micro-only sections from seed
    const seed = defaults.pages.micro;
    const micro = pages.micro as typeof seed;
    pages.micro = {
      ...seed,
      ...micro,
      template: "micro",
      benefits: micro.benefits?.length ? micro.benefits : seed.benefits,
      highlights: micro.highlights?.length ? micro.highlights : seed.highlights,
      requirements: micro.requirements?.length ? micro.requirements : seed.requirements,
      steps: micro.steps?.length ? micro.steps : seed.steps,
      infoTabs: micro.infoTabs?.length ? micro.infoTabs : seed.infoTabs,
      rateTables: micro.rateTables?.length ? micro.rateTables : seed.rateTables,
      documents: micro.documents?.length ? micro.documents : seed.documents,
      faq: micro.faq?.length ? micro.faq : seed.faq,
      calculator: {
        ...seed.calculator,
        ...micro.calculator,
        tabs: micro.calculator?.tabs?.length
          ? micro.calculator.tabs
          : seed.calculator.tabs,
        toggles: micro.calculator?.toggles?.length
          ? micro.calculator.toggles
          : seed.calculator.toggles,
      },
      calloutTitle: micro.calloutTitle?.ru ? micro.calloutTitle : seed.calloutTitle,
      calloutText: micro.calloutText?.ru ? micro.calloutText : seed.calloutText,
      whyTitle: micro.whyTitle?.ru ? micro.whyTitle : seed.whyTitle,
      heroTitle: micro.heroTitle?.ru ? micro.heroTitle : seed.heroTitle,
      heroSubtitle: micro.heroSubtitle?.ru ? micro.heroSubtitle : seed.heroSubtitle,
    };
  }

  const products = (credits.products || []).map((product) => {
    if (product.groupId === "micro" && product.template !== "micro") {
      return {
        ...product,
        template: "micro" as const,
        statsTitle: product.statsTitle?.ru
          ? product.statsTitle
          : defaults.products.find((p) => p.id === product.id)?.statsTitle ||
            ({ ru: "Условия микрозайма", uz: "", en: "" } as const),
      };
    }
    return product;
  });

  const tabs = credits.tabs?.length ? credits.tabs : defaults.tabs;
  const groups = credits.groups?.length ? credits.groups : defaults.groups;

  return {
    ...defaults,
    ...credits,
    tabs,
    groups,
    products,
    pages,
  };
}
