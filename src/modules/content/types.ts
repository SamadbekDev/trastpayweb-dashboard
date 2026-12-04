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

export const heroSideCardSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  subtitle: localizedStringSchema.optional(),
  badge: localizedStringSchema.optional(),
});

export const productItemSchema = z.object({
  id: z.string(),
  label: localizedStringSchema,
  icon: z.string().default(""),
  href: z.string().optional().default(""),
});

export const depositCategorySchema = z.enum(["sum", "fx", "online"]);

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
  /** Icon on the site; empty = picked from the wording. */
  icon: z.string().optional().default(""),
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

/** Empty / invalid → undefined (an office without coordinates is not on the map). */
const optionalCoord = z.preprocess(
  (v) =>
    v === "" || v === null || v === undefined || !Number.isFinite(Number(v))
      ? undefined
      : Number(v),
  z.number().optional()
);

/** One office / ATM of the central list (/filialy, /kontakty, product pages). */
export const officeLocationSchema = z.object({
  id: z.string(),
  type: z.enum(["office", "atm"]).default("office"),
  name: localizedStringSchema,
  address: localizedStringSchema,
  city: localizedStringSchema,
  hours: localizedStringSchema,
  lat: optionalCoord,
  lng: optionalCoord,
  phone: z.string().optional().default(""),
  helpline: z.string().optional().default(""),
  inn: z.string().optional().default(""),
});

export const officesPageSchema = z.object({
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
  /** «Почему удобно» heading; empty → the site's default. */
  benefitsTitle: localizedStringSchema.optional(),
  benefits: z.preprocess(
    (v) => (Array.isArray(v) ? v.slice(0, 5) : v),
    z.array(depositBenefitSchema).max(5).default([])
  ),
  stepsTitle: localizedStringSchema,
  stepsSubtitle: localizedStringSchema.optional(),
  stepsCta: localizedStringSchema.optional(),
  stepsCtaHref: z.string().optional().default(""),
  steps: z.array(depositStepItemSchema).default([]),
  calculatorTitle: localizedStringSchema.optional(),
  calculatorRate: z.coerce.number().default(0),
  calculatorRateCaption: localizedStringSchema.optional(),
  calculatorTerms: z.array(depositCalculatorTermSchema).default([]),
  calculatorMin: z.coerce.number().default(0),
  calculatorMax: z.coerce.number().default(0),
  calculatorDefault: z.coerce.number().default(0),
  calculatorCurrency: z.enum(["UZS", "USD"]).default("UZS"),
  infoTitle: localizedStringSchema.optional(),
  infoImage: z.string().optional().default(""),
  infoTabs: z.array(depositInfoTabSchema).default([]),
  infoTabContent: z.array(depositInfoTabContentSchema).default([]),
  documentsTitle: localizedStringSchema,
  documents: z.array(depositDocumentSchema).default([]),
  faqTitle: localizedStringSchema,
  faq: z.array(depositFaqSchema).default([]),
});

export const depositProductSchema = z.object({
  id: z.string(),
  category: depositCategorySchema,
  title: localizedStringSchema,
  description: localizedStringSchema,
  rate: localizedStringSchema,
  amount: localizedStringSchema,
  term: localizedStringSchema,
  image: z.string().default(""),
  details: depositDetailsSchema.optional(),
});

export const depositsSchema = z.object({
  title: localizedStringSchema,
  groups: z.array(depositGroupSchema).default([]),
  products: z.array(depositProductSchema).default([]),
});

export const cardCategorySchema = z.enum(["sum", "fx", "credit"]);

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
  amount: localizedStringSchema,
  term: localizedStringSchema,
  image: z.string().default(""),
  details: z.any().optional(),
});

export const cardsSchema = z.object({
  title: localizedStringSchema,
  /** Shared detail-page texts of all cards. */
  detail: z.any().optional(),
  /** «Виртуальная карта онлайн» block shown on every card page. */
  virtualOnline: z.any().optional(),
  groups: z.array(cardGroupSchema).default([]),
  products: z.array(cardProductSchema).default([]),
});

export const currencyRateSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: localizedStringSchema,
  flag: z.string().default(""),
  /** The bank buys (the client sells), UZS. */
  buy: z.coerce.number(),
  /** The bank sells (the client buys), UZS. */
  sell: z.coerce.number(),
  /** Central Bank rate, UZS. */
  cbu: z.coerce.number(),
});

export const offerSlideSchema = z.object({
  id: z.string(),
  tag: localizedStringSchema,
  title: localizedStringSchema,
  image: z.string().default(""),
  ctaText: localizedStringSchema,
  href: z.string().optional().default(""),
});

export const NEWS_TYPES = ["news", "announcement", "property"] as const;
export type NewsType = (typeof NEWS_TYPES)[number];

export const newsItemSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  category: localizedStringSchema,
  date: z.string().default(""),
  /** External / custom link; empty → the article's own page on the site. */
  href: z.string().optional().default(""),
  /** Card picture (home slider, /press-tsentr, article page). */
  image: z.string().optional().default(""),
  /** Press-centre filter. */
  type: z.enum(NEWS_TYPES).optional().default("news"),
  /** Short lead on the cards. */
  summary: localizedStringSchema.optional().default({ ru: "", uz: "", en: "" }),
  /** Full article text; blank lines split paragraphs. */
  body: localizedStringSchema.optional().default({ ru: "", uz: "", en: "" }),
  /** Also show in the news slider of the home page. */
  showOnHome: z.boolean().optional().default(true),
});

export const newsPromoSchema = z.object({
  title: localizedStringSchema,
  subtitle: localizedStringSchema,
  ctaText: localizedStringSchema,
  href: z.string().optional().default(""),
  image: z.string().optional().default(""),
});

export const CALC_MODES = ["deposit", "credit", "auto", "mortgage"] as const;
export type CalcModeId = (typeof CALC_MODES)[number];

/** One mode of the home calculator; rates and discounts are in % per year. */
export const calculatorModeSchema = z.object({
  enabled: z.boolean().default(true),
  baseRate: z.coerce.number(),
  amountMin: z.coerce.number(),
  amountMax: z.coerce.number(),
  amountDefault: z.coerce.number(),
  termMinMonths: z.coerce.number(),
  termMaxMonths: z.coerce.number(),
  termDefaultMonths: z.coerce.number(),
  /** Deposit: + for the top-up option. */
  topUpBonus: z.coerce.number().optional(),
  /** Deposit: − for the partial-withdrawal option. */
  partialPenalty: z.coerce.number().optional(),
  /** Loans: − for salary clients. */
  salaryDiscount: z.coerce.number().optional(),
  /** Loans: − for non-working pensioners. */
  pensionerDiscount: z.coerce.number().optional(),
});

export const footerPhoneSchema = z.object({
  id: z.string(),
  number: z.string(),
  note: localizedStringSchema,
});

export const footerSocialSchema = z.object({
  id: z.string(),
  label: plainLabelSchema,
  href: z.string().default("#"),
  icon: z.string().optional().default(""),
});

/** Bank requisites (/kontakty); the call-centre number is also the header phone. */
export const requisitesSchema = z.object({
  callCenter: z.string().default(""),
  helpline: z.string().default(""),
  fax: z.string().default(""),
  email: z.string().default(""),
  address: localizedStringSchema,
  workHours: localizedStringSchema,
  mfo: z.string().default(""),
  inn: z.string().default(""),
  oked: z.string().default(""),
  swift: z.string().default(""),
});

const emptyLocalized = () => ({ ru: "", uz: "", en: "" });

export const vacancySchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  department: localizedStringSchema.optional().default(emptyLocalized),
  location: localizedStringSchema.optional().default(emptyLocalized),
  employment: localizedStringSchema.optional().default(emptyLocalized),
  description: localizedStringSchema.optional().default(emptyLocalized),
  /** One requirement per line. */
  requirements: localizedStringSchema.optional().default(emptyLocalized),
  active: z.boolean().optional().default(true),
});

/** /vakansii and «О банке → Вакансии». */
export const vacanciesSchema = z.object({
  intro: localizedStringSchema.optional().default(emptyLocalized),
  criteria: z.array(localizedStringSchema).default([]),
  items: z.array(vacancySchema).default([]),
  formFile: z.string().optional().default(""),
  formFileLabel: localizedStringSchema.optional().default(emptyLocalized),
});

export const documentLinkSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  /** Uploaded file or a link; empty → plain text on the site. */
  href: z.string().optional().default(""),
});

export const documentCategorySchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  items: z.array(documentLinkSchema).default([]),
});

export const openDataSetSchema = z.object({
  id: z.string(),
  title: localizedStringSchema,
  formats: z.string().optional().default(""),
  href: z.string().optional().default(""),
});

/** /dokumenty */
export const documentsSchema = z.object({
  categories: z.array(documentCategorySchema).default([]),
  openData: z.array(openDataSetSchema).default([]),
  /** Application and contract forms (/blanki), grouped like the documents. */
  blanks: z.array(documentCategorySchema).default([]),
});

/** Homepage SDUI payload (aligned with homepage/types/pageConfig.ts). */
export const siteContentSchema = z.object({
  hero: z.object({
    title: localizedStringSchema,
    subtitle: localizedStringSchema,
    buttonText: localizedStringSchema,
    buttonHref: z.string().optional().default(""),
    sideCards: z.array(heroSideCardSchema).max(2).default([]),
    /** Rating in the trust facts (e.g. «B+/B»); the office count comes from the offices list. */
    ratingValue: z.string().optional().default(""),
    ratingLabel: localizedStringSchema.optional().default({ ru: "", uz: "", en: "" }),
  }),
  products: z.object({
    title: localizedStringSchema,
    items: z.array(productItemSchema).default([]),
  }),
  deposits: depositsSchema.default({
    title: { ru: "", uz: "", en: "" },
    groups: [],
    products: [],
  }),
  cards: cardsSchema.default({
    title: { ru: "", uz: "", en: "" },
    groups: [],
    products: [],
  }),
  currency: z.object({
    title: localizedStringSchema,
    /** «19.11.2026 · 09:00» — shown next to the rates. */
    updatedAt: z.string().default(""),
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
    disclaimer: localizedStringSchema,
    deposit: calculatorModeSchema,
    credit: calculatorModeSchema,
    auto: calculatorModeSchema,
    mortgage: calculatorModeSchema,
  }),
  credits: z.any().optional(),
  tariffs: z.any().optional(),
  transfers: z.any().optional(),
  appBanner: z.any().optional(),
  vacancies: vacanciesSchema.default({ criteria: [], items: [] }),
  documents: documentsSchema.default({ categories: [], openData: [], blanks: [] }),
  officesPage: officesPageSchema.default({ locations: [] }),
  /** Corporate / informational pages; edited with the structured editor (shape comes from the data). */
  business: z.any().optional(),
  about: z.any().optional(),
  investors: z.any().optional(),
  appeals: z.any().optional(),
  /** «Изображения сайта»: slot list comes from the API. */
  siteImages: z.any().optional(),
  /** «Контакты и реквизиты»: footer, header phone and /kontakty. */
  footer: z.object({
    phones: z.array(footerPhoneSchema).default([]),
    social: z.array(footerSocialSchema).default([]),
    copyright: localizedStringSchema,
    license: localizedStringSchema,
    requisites: requisitesSchema,
  }),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type HeroSideCard = z.infer<typeof heroSideCardSchema>;
export type ProductItem = z.infer<typeof productItemSchema>;
export type DepositCategory = z.infer<typeof depositCategorySchema>;
export type DepositGroup = z.infer<typeof depositGroupSchema>;
export type DepositProduct = z.infer<typeof depositProductSchema>;
export type DepositDetails = z.infer<typeof depositDetailsSchema>;
export type DepositsConfig = z.infer<typeof depositsSchema>;
export type CardCategory = z.infer<typeof cardCategorySchema>;
export type CardGroup = z.infer<typeof cardGroupSchema>;
export type CardProduct = z.infer<typeof cardProductSchema>;
export type CardsConfig = z.infer<typeof cardsSchema>;
export type CurrencyRate = z.infer<typeof currencyRateSchema>;
export type OfferSlide = z.infer<typeof offerSlideSchema>;
export type NewsItem = z.infer<typeof newsItemSchema>;
export type OfficeLocation = z.infer<typeof officeLocationSchema>;
export type CalculatorMode = z.infer<typeof calculatorModeSchema>;
export type Requisites = z.infer<typeof requisitesSchema>;
export type Vacancy = z.infer<typeof vacancySchema>;
export type VacanciesContent = z.infer<typeof vacanciesSchema>;
export type DocumentLink = z.infer<typeof documentLinkSchema>;
export type DocumentCategory = z.infer<typeof documentCategorySchema>;
export type OpenDataSet = z.infer<typeof openDataSetSchema>;
export type DocumentsContent = z.infer<typeof documentsSchema>;
export type OfficesPageConfig = z.infer<typeof officesPageSchema>;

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

/** Editable texts of a card page; breadcrumbs, suggestions and offices are derived by the API. */
export interface CardDetails {
  heroTitle: LocalizedString;
  heroSubtitle: LocalizedString;
  heroBullets: LocalizedString[];
  heroPrimaryCta: LocalizedString;
  heroPrimaryHref: string;
  heroImage: string;
  highlights: CardHighlight[];
  stepsTitle: LocalizedString;
  steps: CardStep[];
  faqTitle: LocalizedString;
  faq: CardFaqItem[];
}

/** «Виртуальная карта онлайн» block of every card page (the picture is the site-images slot «cards.virtualOnline»). */
export interface CardVirtualOnline {
  title: LocalizedString;
  subtitle: LocalizedString;
  stepsTitle: LocalizedString;
  steps: CardStep[];
  ctaText: LocalizedString;
  ctaHref: string;
}

export type ContentKind = "draft" | "published";

export type UserRole = "super_admin" | "admin";

export const SECTION_KEYS = [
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
  "offices",
  "vacancies",
  "documents",
  "business",
  "about",
  "investors",
  "appeals",
  "siteImages",
  "footer",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const EDITABLE_SECTION_KEYS = [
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
  "offices",
  "vacancies",
  "documents",
  "business",
  "about",
  "investors",
  "appeals",
  "siteImages",
  "footer",
] as const satisfies readonly SectionKey[];

export type EditableSectionKey = (typeof EDITABLE_SECTION_KEYS)[number];

export const LOCKED_SECTION_KEYS = [] as const satisfies readonly SectionKey[];

/** Reserved — no sections are forced from static JSON anymore. */
export const STATIC_JSON_SECTION_KEYS = [] as const satisfies readonly SectionKey[];
