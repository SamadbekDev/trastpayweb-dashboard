import { z } from "zod";

const localizedStringObjectSchema = z.object({
  ru: z.string(),
  uz: z.string(),
  en: z.string(),
});

/** Accepts legacy plain string or { ru, uz, en }. */
export const localizedStringSchema = z.preprocess((v) => {
  if (typeof v === "string") {
    const ru = v === "[object Object]" ? "" : v;
    return { ru, uz: "", en: "" };
  }
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    const part = (x: unknown) =>
      typeof x === "string" && x !== "[object Object]" ? x : "";
    return {
      ru: part(o.ru),
      uz: part(o.uz),
      en: part(o.en),
    };
  }
  return { ru: "", uz: "", en: "" };
}, localizedStringObjectSchema);

export type LocalizedString = z.infer<typeof localizedStringObjectSchema>;

export const navItemSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
  href: z.string().optional(),
});

export const cardSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  subtitle: localizedStringSchema,
  image: z.string(),
  href: z.string().optional().default(""),
});

export const tabSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
  cards: z.array(cardSchema),
});

export const slideSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  description: localizedStringSchema,
  image: z.string(),
  href: z.string().optional().default(""),
});

export const stepSchema = z.object({
  id: z.string(),
  number: z.number(),
  text: localizedStringSchema,
});

export const currencyRowSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: localizedStringSchema,
  sell: z.string(),
  buy: z.string(),
  flag: z.string(),
});

export const serviceCardSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  description: localizedStringSchema,
  icon: z.string(),
  href: z.string().optional().default(""),
});

export const featureSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  description: localizedStringSchema,
});

export const siteContentSchema = z.object({
  header: z.object({
    logo: z.string(),
    logoText: localizedStringSchema,
    navItems: z.array(navItemSchema),
    utilityLinks: z.array(navItemSchema),
    loginButtonText: localizedStringSchema,
    language: z.string(),
    secondaryNav: z.array(navItemSchema),
    menuButtonText: localizedStringSchema,
  }),
  hero: z.object({
    title: localizedStringSchema,
    highlightText: localizedStringSchema,
    backgroundColor: z.string(),
    image: z.string(),
    buttonText: localizedStringSchema,
    buttonHref: z.string().optional(),
  }),
  productTabs: z.object({
    title: localizedStringSchema,
    tabs: z.array(tabSchema),
  }),
  promoCarousel: z.object({
    title: localizedStringSchema,
    slides: z.array(slideSchema),
  }),
  calculatorTabs: z.object({
    title: localizedStringSchema,
    tabs: z.array(
      z.object({ id: z.string(), label: localizedStringSchema })
    ),
  }),
  depositSteps: z.object({
    title: localizedStringSchema,
    steps: z.array(stepSchema),
  }),
  depositCalculator: z.object({
    offerBannerText: localizedStringSchema,
    offerBannerButtonText: localizedStringSchema,
    title: localizedStringSchema,
    currencyLabel: localizedStringSchema,
    currencyOptions: z.array(
      z.object({ id: z.string(), label: localizedStringSchema })
    ),
    termLabel: localizedStringSchema,
    amountLabel: localizedStringSchema,
    replenishableLabel: localizedStringSchema,
    rateBoxColor: z.string(),
    rateLabel: localizedStringSchema,
    yieldLabel: localizedStringSchema,
    endAmountLabel: localizedStringSchema,
    legalText: localizedStringSchema,
    resultLabel: localizedStringSchema,
    resultNote: localizedStringSchema,
    ctaText: localizedStringSchema,
  }),
  services: z.object({
    title: localizedStringSchema,
    ratesTitle: localizedStringSchema,
    ratesDropdownLabel: localizedStringSchema,
    moreCurrenciesText: localizedStringSchema,
    moreCurrenciesHref: z.string().optional().default(""),
    ratesDisclaimer: localizedStringSchema,
    ratesDisclaimerLinkText: localizedStringSchema,
    ratesDisclaimerLinkHref: z.string().optional().default(""),
    currencies: z.array(currencyRowSchema),
    cards: z.array(serviceCardSchema),
  }),
  instantCard: z.object({
    title: localizedStringSchema,
    subtitle: localizedStringSchema,
    image: z.string(),
    features: z.array(featureSchema),
  }),
  mobileApp: z.object({
    title: localizedStringSchema,
    promoText: localizedStringSchema,
    icon: z.string(),
    backgroundColor: z.string(),
    androidButtonText: localizedStringSchema,
    iosButtonText: localizedStringSchema,
    androidHref: z.string().optional(),
    iosHref: z.string().optional(),
    mockups: z.array(z.string()),
  }),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type NavItem = z.infer<typeof navItemSchema>;
export type Card = z.infer<typeof cardSchema>;
export type Tab = z.infer<typeof tabSchema>;
export type Slide = z.infer<typeof slideSchema>;
export type Step = z.infer<typeof stepSchema>;
export type CurrencyRow = z.infer<typeof currencyRowSchema>;
export type ServiceCard = z.infer<typeof serviceCardSchema>;
export type Feature = z.infer<typeof featureSchema>;

export type ContentKind = "draft" | "published";

export type UserRole = "super_admin" | "admin";

export const SECTION_KEYS = [
  "header",
  "hero",
  "productTabs",
  "promoCarousel",
  "calculatorTabs",
  "depositSteps",
  "depositCalculator",
  "services",
  "instantCard",
  "mobileApp",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

/** Editable in CMS — header and deposit calculator are locked */
export const EDITABLE_SECTION_KEYS = [
  "hero",
  "productTabs",
  "promoCarousel",
  "calculatorTabs",
  "depositSteps",
  "services",
  "instantCard",
  "mobileApp",
] as const satisfies readonly SectionKey[];

export type EditableSectionKey = (typeof EDITABLE_SECTION_KEYS)[number];

export const LOCKED_SECTION_KEYS = [
  "header",
  "depositCalculator",
] as const satisfies readonly SectionKey[];

/** Header is managed by the backend and is not editable in CMS. */
export const STATIC_JSON_SECTION_KEYS = [
  "header",
] as const satisfies readonly SectionKey[];
