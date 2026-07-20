import { z } from "zod";

export const navItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  href: z.string().optional(),
});

export const cardSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string(),
  image: z.string(),
});

export const tabSchema = z.object({
  id: z.string(),
  label: z.string(),
  cards: z.array(cardSchema),
});

export const slideSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  image: z.string(),
});

export const stepSchema = z.object({
  id: z.string(),
  number: z.number(),
  text: z.string(),
});

export const currencyRowSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  sell: z.string(),
  buy: z.string(),
  flag: z.string(),
});

export const serviceCardSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  icon: z.string(),
});

export const featureSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
});

export const siteContentSchema = z.object({
  header: z.object({
    logo: z.string(),
    logoText: z.string(),
    navItems: z.array(navItemSchema),
    utilityLinks: z.array(navItemSchema),
    loginButtonText: z.string(),
    language: z.string(),
    secondaryNav: z.array(navItemSchema),
    menuButtonText: z.string(),
  }),
  hero: z.object({
    title: z.string(),
    highlightText: z.string(),
    backgroundColor: z.string(),
    image: z.string(),
    buttonText: z.string(),
    buttonHref: z.string().optional(),
  }),
  productTabs: z.object({
    title: z.string(),
    tabs: z.array(tabSchema),
  }),
  promoCarousel: z.object({
    title: z.string(),
    slides: z.array(slideSchema),
  }),
  calculatorTabs: z.object({
    title: z.string(),
    tabs: z.array(z.object({ id: z.string(), label: z.string() })),
  }),
  depositSteps: z.object({
    title: z.string(),
    steps: z.array(stepSchema),
  }),
  depositCalculator: z.object({
    offerBannerText: z.string(),
    offerBannerButtonText: z.string(),
    title: z.string(),
    currencyLabel: z.string(),
    currencyOptions: z.array(z.object({ id: z.string(), label: z.string() })),
    termLabel: z.string(),
    amountLabel: z.string(),
    replenishableLabel: z.string(),
    rateBoxColor: z.string(),
    rateLabel: z.string(),
    yieldLabel: z.string(),
    endAmountLabel: z.string(),
    legalText: z.string(),
    resultLabel: z.string(),
    resultNote: z.string(),
    ctaText: z.string(),
  }),
  services: z.object({
    title: z.string(),
    ratesTitle: z.string(),
    ratesDropdownLabel: z.string(),
    moreCurrenciesText: z.string(),
    ratesDisclaimer: z.string(),
    currencies: z.array(currencyRowSchema),
    cards: z.array(serviceCardSchema),
  }),
  instantCard: z.object({
    title: z.string(),
    subtitle: z.string(),
    image: z.string(),
    features: z.array(featureSchema),
  }),
  mobileApp: z.object({
    title: z.string(),
    promoText: z.string(),
    icon: z.string(),
    backgroundColor: z.string(),
    androidButtonText: z.string(),
    iosButtonText: z.string(),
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

export type UserRole = "content_maker" | "publisher";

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

/** Header/Nav content is always read from static JSON, not backend API. */
export const STATIC_JSON_SECTION_KEYS = ["header"] as const satisfies readonly SectionKey[];

export const SECTION_LABELS: Record<SectionKey, string> = {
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
};
