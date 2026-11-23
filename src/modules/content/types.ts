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

/** Plain string with optional LocalizedString → RU fallback (header/footer). */
export const plainLabelSchema = z.preprocess((v) => {
  if (typeof v === "string") return v === "[object Object]" ? "" : v;
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    if (typeof o.ru === "string" && o.ru !== "[object Object]") return o.ru;
    if (typeof o.uz === "string") return o.uz;
    if (typeof o.en === "string") return o.en;
  }
  return "";
}, z.string());

export const navItemSchema = z.object({
  id: z.string(),
  label: plainLabelSchema,
  href: z.string().default("#"),
});

export const headerChipSchema = z.object({
  id: z.string(),
  label: plainLabelSchema,
});

export const heroSideCardSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  subtitle: localizedStringSchema.optional(),
  buttonText: localizedStringSchema.optional(),
  buttonHref: z.string().optional().default(""),
  badge: localizedStringSchema.optional(),
  linkText: localizedStringSchema.optional(),
  linkHref: z.string().optional().default(""),
  image: z.string().optional().default(""),
  backgroundColor: z.string().optional().default(""),
});

export const productItemSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
  icon: z.string().default(""),
  href: z.string().optional().default(""),
  featured: z.boolean().optional().default(false),
});

export const depositCategorySchema = z.enum(["sum", "fx", "online"]);

export const depositTabSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
  filter: z.enum(["all", "sum", "fx", "online"]),
});

export const depositGroupSchema = z.object({
  id: z.string(),
  category: depositCategorySchema,
  title: localizedStringSchema,
  badge: localizedStringSchema,
});

export const depositHighlightSchema = z.object({
  id: z.string(),
  icon: z.string().default(""),
  value: localizedStringSchema,
  label: localizedStringSchema,
});

export const depositBenefitSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  description: localizedStringSchema,
  extra: localizedStringSchema.optional(),
  extraHref: z.string().optional().default(""),
  image: z.string().optional().default(""),
  variant: z.enum(["blue", "white"]).default("white"),
});

export const depositStepItemSchema = z.object({
  id: z.string(),
  number: z.string().default(""),
  title: localizedStringSchema,
  description: localizedStringSchema,
  linkText: localizedStringSchema,
  href: z.string().optional().default(""),
});

export const depositCalculatorTermSchema = z.object({
  id: z.string(),
  months: z.coerce.number(),
  rate: z.coerce.number(),
});

export const depositCalculatorChannelSchema = z.object({
  id: z.enum(["online", "office"]),
  label: localizedStringSchema,
});

/** Suggested product cards in calculator («Вам также подойдёт»). */
export const calculatorSuggestedCardSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  rate: localizedStringSchema,
  amount: localizedStringSchema,
  term: localizedStringSchema,
  badge: localizedStringSchema.optional(),
  badgeColor: z.string().optional().default(""),
  href: z.string().default("#"),
  image: z.string().optional().default(""),
});

export const depositConditionSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
  value: localizedStringSchema,
  hint: localizedStringSchema.optional(),
});

export const depositInfoTabSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
});

export const depositInfoTabContentSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  items: z.array(localizedStringSchema).default([]),
});

export const depositDocumentSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  date: localizedStringSchema,
  href: z.string().optional().default(""),
});

export const depositDocumentLinkSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
  href: z.string().default("#"),
});

export const depositOfficeSchema = z.object({
  id: z.string(),
  name: localizedStringSchema,
  address: localizedStringSchema,
  hours: localizedStringSchema,
  city: localizedStringSchema.optional(),
  lat: z.coerce.number().optional(),
  lng: z.coerce.number().optional(),
});

/** Map location for /filialy and product office blocks (CMS officesPage). */
export const officeLocationSchema = z.object({
  id: z.string(),
  type: z.enum(["office", "atm"]).default("office"),
  name: localizedStringSchema,
  address: localizedStringSchema,
  city: localizedStringSchema,
  hours: localizedStringSchema,
  lat: z.coerce.number(),
  lng: z.coerce.number(),
});

export const officesPageSchema = z.object({
  officesTitle: localizedStringSchema,
  defaultCity: localizedStringSchema,
  mapEmbedUrl: z.string().optional().default(""),
  locations: z.array(officeLocationSchema).default([]),
});

export const depositFaqSchema = z.object({
  id: z.string(),
  question: localizedStringSchema,
  answer: localizedStringSchema,
});

export const depositDetailsSchema = z.object({
  heroTitle: localizedStringSchema,
  heroSubtitle: localizedStringSchema,
  heroBullets: z.array(localizedStringSchema).default([]),
  heroPrimaryCta: localizedStringSchema,
  heroPrimaryHref: z.string().optional().default(""),
  heroSecondaryCta: localizedStringSchema,
  heroSecondaryHref: z.string().optional().default(""),
  heroImage: z.string().default(""),
  highlightsTitle: localizedStringSchema.optional(),
  highlights: z.array(depositHighlightSchema).default([]),
  benefits: z.preprocess(
    (v) => (Array.isArray(v) ? v.slice(0, 5) : v),
    z.array(depositBenefitSchema).max(5).default([])
  ),
  stepsTitle: localizedStringSchema,
  stepsSubtitle: localizedStringSchema.optional(),
  stepsCta: localizedStringSchema.optional(),
  stepsCtaHref: z.string().optional().default(""),
  stepsBannerImage: z.string().optional().default(""),
  steps: z.array(depositStepItemSchema).default([]),
  calculatorTitle: localizedStringSchema.optional(),
  calculatorRate: z.coerce.number().default(0),
  calculatorRateCaption: localizedStringSchema.optional(),
  calculatorImage: z.string().default(""),
  calculatorChannels: z.array(depositCalculatorChannelSchema).default([]),
  calculatorTerms: z.array(depositCalculatorTermSchema).default([]),
  calculatorMin: z.coerce.number().default(0),
  calculatorMax: z.coerce.number().default(0),
  calculatorDefault: z.coerce.number().default(0),
  calculatorCurrency: z.enum(["UZS", "USD"]).default("UZS"),
  suggested: z.array(calculatorSuggestedCardSchema).default([]),
  infoTitle: localizedStringSchema.optional(),
  infoImage: z.string().optional().default(""),
  infoTabs: z.array(depositInfoTabSchema).default([]),
  infoTabContent: z.array(depositInfoTabContentSchema).default([]),
  /** @deprecated kept for old drafts — not shown on site */
  conditionsTitle: localizedStringSchema.optional(),
  conditions: z.array(depositConditionSchema).default([]),
  documentsTitle: localizedStringSchema,
  documents: z.array(depositDocumentSchema).default([]),
  /** @deprecated not rendered on site */
  documentLinks: z.array(depositDocumentLinkSchema).default([]),
  officesTitle: localizedStringSchema,
  city: localizedStringSchema,
  offices: z.array(depositOfficeSchema).default([]),
  atms: z.array(depositOfficeSchema).default([]),
  mapEmbedUrl: z.string().default(""),
  faqTitle: localizedStringSchema,
  faq: z.array(depositFaqSchema).default([]),
  faqMoreText: localizedStringSchema,
});

export const depositProductSchema = z.object({
  id: z.string(),
  category: depositCategorySchema,
  title: localizedStringSchema,
  description: localizedStringSchema,
  rate: localizedStringSchema,
  rateLabel: localizedStringSchema,
  amount: localizedStringSchema,
  amountLabel: localizedStringSchema,
  term: localizedStringSchema,
  termLabel: localizedStringSchema,
  primaryCta: localizedStringSchema,
  primaryHref: z.string().optional().default(""),
  secondaryCta: localizedStringSchema,
  secondaryHref: z.string().optional().default(""),
  image: z.string().default(""),
  details: depositDetailsSchema.optional(),
});

export const depositsSchema = z.object({
  title: localizedStringSchema,
  tabs: z.array(depositTabSchema).default([]),
  groups: z.array(depositGroupSchema).default([]),
  products: z.array(depositProductSchema).default([]),
});

export const cardCategorySchema = z.enum(["sum", "fx", "credit"]);

export const cardTabSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
  filter: z.enum(["all", "sum", "fx", "credit"]),
});

export const cardGroupSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  badge: localizedStringSchema,
});

export const cardProductSchema = z.object({
  id: z.string(),
  category: cardCategorySchema,
  groupId: z.string(),
  title: localizedStringSchema,
  description: localizedStringSchema,
  rate: localizedStringSchema,
  rateLabel: localizedStringSchema,
  amount: localizedStringSchema,
  amountLabel: localizedStringSchema,
  term: localizedStringSchema,
  termLabel: localizedStringSchema,
  primaryCta: localizedStringSchema,
  primaryHref: z.string().optional().default(""),
  secondaryCta: localizedStringSchema,
  secondaryHref: z.string().optional().default(""),
  image: z.string().default(""),
  details: z.any().optional(),
});

export const cardsSchema = z.object({
  title: localizedStringSchema,
  tabs: z.array(cardTabSchema).default([]),
  groups: z.array(cardGroupSchema).default([]),
  products: z.array(cardProductSchema).default([]),
});

export const currencyRateSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: localizedStringSchema,
  rate: z.coerce.number(),
  flag: z.string().default(""),
});

export const offerSlideSchema = z.object({
  id: z.string(),
  tag: localizedStringSchema,
  title: localizedStringSchema,
  image: z.string().default(""),
  ctaText: localizedStringSchema,
  href: z.string().optional().default(""),
  backgroundColor: z.string().optional().default(""),
});

export const newsItemSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  category: localizedStringSchema,
  date: z.string().default(""),
  href: z.string().optional().default(""),
  /** Card picture on the site's «Новости банка» strip */
  image: z.string().optional().default(""),
});

export const newsPromoSchema = z.object({
  title: localizedStringSchema,
  subtitle: localizedStringSchema,
  ctaText: localizedStringSchema,
  href: z.string().optional().default(""),
  image: z.string().optional().default(""),
});

export const calculatorTabSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
});

export const calculatorToggleSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
  defaultOn: z.boolean().optional().default(false),
});

export const footerLinkSchema = z.object({
  id: z.string(),
  label: plainLabelSchema,
  href: z.string().default("#"),
});

export const footerColumnSchema = z.object({
  id: z.string(),
  title: plainLabelSchema.optional(),
  links: z.array(footerLinkSchema),
});

export const footerPhoneSchema = z.object({
  id: z.string(),
  number: z.string(),
  note: plainLabelSchema,
});

export const footerSocialSchema = z.object({
  id: z.string(),
  label: plainLabelSchema,
  href: z.string().default("#"),
  icon: z.string().optional().default(""),
});

export const footerQrSchema = z.preprocess(
  (v) => {
    if (!v || typeof v !== "object") return v;
    const o = v as Record<string, unknown>;
    // Legacy drafts used uploaded `image`; drop it and require editors to set `url`.
    return {
      id: o.id,
      label: o.label,
      url: typeof o.url === "string" ? o.url : "",
    };
  },
  z.object({
    id: z.string(),
    label: plainLabelSchema,
    url: z.string().default(""),
  })
);

/** Homepage SDUI payload (aligned with homepage/types/pageConfig.ts). */
export const siteContentSchema = z.object({
  header: z.object({
    logo: z.string().optional().default(""),
    logoText: plainLabelSchema.optional().default(""),
    navItems: z.array(navItemSchema).default([]),
    utilityLinks: z.array(navItemSchema).default([]),
    loginButtonText: plainLabelSchema.optional().default(""),
    menuButtonText: plainLabelSchema.optional().default(""),
    chips: z.array(headerChipSchema).default([]),
  }),
  hero: z.object({
    title: localizedStringSchema,
    subtitle: localizedStringSchema,
    buttonText: localizedStringSchema,
    buttonHref: z.string().optional().default(""),
    image: z.string().optional().default(""),
    /** Looping background video of the main banner; shown on the site instead of `image` */
    video: z.string().optional().default(""),
    backgroundColor: z.string().optional().default(""),
    sideCards: z.array(heroSideCardSchema).default([]),
  }),
  products: z.object({
    title: localizedStringSchema,
    items: z.array(productItemSchema).default([]),
  }),
  deposits: depositsSchema.default({
    title: { ru: "", uz: "", en: "" },
    tabs: [],
    groups: [],
    products: [],
  }),
  cards: cardsSchema.default({
    title: { ru: "", uz: "", en: "" },
    tabs: [],
    groups: [],
    products: [],
  }),
  currency: z.object({
    title: localizedStringSchema,
    haveLabel: localizedStringSchema,
    wantLabel: localizedStringSchema,
    amountLabel: localizedStringSchema,
    currencyLabel: localizedStringSchema,
    seeAllText: localizedStringSchema,
    seeAllHref: z.string().optional().default(""),
    defaultFrom: z.string().default("USD"),
    defaultTo: z.string().default("UZS"),
    rates: z.array(currencyRateSchema).default([]),
  }),
  offers: z.object({
    title: localizedStringSchema,
    slides: z.array(offerSlideSchema).default([]),
  }),
  news: z.object({
    title: localizedStringSchema,
    items: z.array(newsItemSchema).default([]),
    promo: newsPromoSchema,
  }),
  calculator: z.object({
    tabs: z.array(calculatorTabSchema).default([]),
    resultLabel: localizedStringSchema,
    resultNote: localizedStringSchema,
    amountLabel: localizedStringSchema,
    termLabel: localizedStringSchema,
    amountMin: z.coerce.number(),
    amountMax: z.coerce.number(),
    amountDefault: z.coerce.number(),
    termMinMonths: z.coerce.number(),
    termMaxMonths: z.coerce.number(),
    termDefaultMonths: z.coerce.number(),
    toggles: z.array(calculatorToggleSchema).default([]),
    primaryCta: localizedStringSchema,
    secondaryCta: localizedStringSchema,
    disclaimer: localizedStringSchema,
    backgroundImage: z.string().optional().default(""),
    suggested: z.array(calculatorSuggestedCardSchema).default([]),
  }),
  trastpay: z.object({
    title: localizedStringSchema,
    paragraphs: z.array(localizedStringSchema).default([]),
    ctaText: localizedStringSchema,
    ctaHref: z.string().optional().default(""),
    image: z.string().optional().default(""),
  }),
  credits: z.any().optional(),
  tariffs: z.any().optional(),
  transfers: z.any().optional(),
  appBanner: z.any().optional(),
  officesPage: officesPageSchema.default({
    officesTitle: {
      ru: "Офисы банка и банкоматы",
      uz: "Bank ofislari va bankomatlar",
      en: "Bank offices and ATMs",
    },
    defaultCity: {
      ru: "Город Ташкент",
      uz: "Toshkent shahri",
      en: "Tashkent city",
    },
    mapEmbedUrl: "",
    locations: [],
  }),
  footer: z.object({
    phones: z.array(footerPhoneSchema).default([]),
    socialLabel: plainLabelSchema.default(""),
    social: z.array(footerSocialSchema).default([]),
    columns: z.array(footerColumnSchema).default([]),
    mobileTitle: plainLabelSchema.default(""),
    qr: z.array(footerQrSchema).default([]),
    copyright: plainLabelSchema.default(""),
    license: plainLabelSchema.default(""),
  }),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type NavItem = z.infer<typeof navItemSchema>;
export type HeaderChip = z.infer<typeof headerChipSchema>;
export type HeroSideCard = z.infer<typeof heroSideCardSchema>;
export type ProductItem = z.infer<typeof productItemSchema>;
export type DepositCategory = z.infer<typeof depositCategorySchema>;
export type DepositTab = z.infer<typeof depositTabSchema>;
export type DepositGroup = z.infer<typeof depositGroupSchema>;
export type DepositProduct = z.infer<typeof depositProductSchema>;
export type DepositDetails = z.infer<typeof depositDetailsSchema>;
export type DepositsConfig = z.infer<typeof depositsSchema>;
export type CardCategory = z.infer<typeof cardCategorySchema>;
export type CardTab = z.infer<typeof cardTabSchema>;
export type CardGroup = z.infer<typeof cardGroupSchema>;
export type CardProduct = z.infer<typeof cardProductSchema>;
export type CardsConfig = z.infer<typeof cardsSchema>;
export type CurrencyRate = z.infer<typeof currencyRateSchema>;
export type OfferSlide = z.infer<typeof offerSlideSchema>;
export type NewsItem = z.infer<typeof newsItemSchema>;
export type CalculatorTab = z.infer<typeof calculatorTabSchema>;
export type CalculatorToggle = z.infer<typeof calculatorToggleSchema>;
export type CalculatorSuggestedCard = z.infer<
  typeof calculatorSuggestedCardSchema
>;
export type OfficeLocation = z.infer<typeof officeLocationSchema>;
export type OfficesPageConfig = z.infer<typeof officesPageSchema>;

export interface CardOffice {
  id: string;
  name: LocalizedString;
  address: LocalizedString;
  hours: LocalizedString;
}

export interface CardHighlight {
  id: string;
  icon: string;
  value: LocalizedString;
  label: LocalizedString;
}

export interface CardStep {
  id: string;
  number: string;
  title: LocalizedString;
  description: LocalizedString;
  linkText: LocalizedString;
  href?: string;
}

export interface CardFaqItem {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
}

export interface CardBreadcrumb {
  label: LocalizedString;
  href?: string;
}

export interface CardVirtualOnline {
  title: LocalizedString;
  subtitle: LocalizedString;
  image: string;
  stepsTitle: LocalizedString;
  steps: CardStep[];
  ctaText: LocalizedString;
  ctaHref?: string;
}

export interface CardDetails {
  breadcrumbs: CardBreadcrumb[];
  heroTitle: LocalizedString;
  heroSubtitle: LocalizedString;
  heroBullets: LocalizedString[];
  heroPrimaryCta: LocalizedString;
  heroPrimaryHref: string;
  heroImage: string;
  highlights: CardHighlight[];
  stepsTitle: LocalizedString;
  steps: CardStep[];
  suggestedTitle: LocalizedString;
  suggested: CardProduct[];
  virtualOnline: CardVirtualOnline;
  faqTitle: LocalizedString;
  faq: CardFaqItem[];
  faqMoreText: LocalizedString;
  officesTitle?: LocalizedString;
  city?: LocalizedString;
  offices?: CardOffice[];
  atms?: CardOffice[];
  mapEmbedUrl?: string;
}

export type ContentKind = "draft" | "published";

export type UserRole = "super_admin" | "admin";

export const SECTION_KEYS = [
  "header",
  "hero",
  "products",
  "deposits",
  "credits",
  "cards",
  "tariffs",
  "transfers",
  "appBanner",
  "currency",
  "offers",
  "news",
  "calculator",
  "trastpay",
  "offices",
  "footer",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const EDITABLE_SECTION_KEYS = [
  "header",
  "hero",
  "products",
  "deposits",
  "credits",
  "cards",
  "tariffs",
  "transfers",
  "appBanner",
  "currency",
  "offers",
  "news",
  "calculator",
  "trastpay",
  "offices",
  "footer",
] as const satisfies readonly SectionKey[];

export type EditableSectionKey = (typeof EDITABLE_SECTION_KEYS)[number];

export const LOCKED_SECTION_KEYS = [] as const satisfies readonly SectionKey[];

/** Reserved — no sections are forced from static JSON anymore. */
export const STATIC_JSON_SECTION_KEYS = [] as const satisfies readonly SectionKey[];
