import { staticHeaderContent } from "@/data/mock-content";
import type { SiteContent } from "@/types/content";
import { siteContentSchema } from "@/types/content";

type MergeResult = {
  content: SiteContent;
  usedFallback: boolean;
};

function hasNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

export function mergeSiteContentWithFallback(
  backend: unknown,
  fallback: SiteContent
): MergeResult {
  const b = backend as any;
  const used = { value: false };

  const pickString = (v: unknown, fb: string): string => {
    if (hasNonEmptyString(v)) return v;
    used.value = true;
    return fb;
  };

  const pickOptionalString = (
    v: unknown,
    fb: string | undefined
  ): string | undefined => {
    if (hasNonEmptyString(v)) return v;
    if (hasNonEmptyString(fb)) return fb;
    used.value = true;
    return undefined;
  };

  const pickNumber = (v: unknown, fb: number): number => {
    if (typeof v === "number" && Number.isFinite(v)) return v;
    if (typeof v === "string") {
      const n = Number(v);
      if (Number.isFinite(n)) return n;
    }
    used.value = true;
    return fb;
  };

  const mergeStringArray = (backendArr: unknown, fbArr: string[]): string[] => {
    if (!Array.isArray(backendArr) || backendArr.length === 0) {
      used.value = true;
      return fbArr;
    }
    const out = backendArr.map((v: unknown, i: number) =>
      pickString(v, fbArr[i] ?? "")
    );
    // keep fallback extras if backend provides fewer items
    for (let i = out.length; i < fbArr.length; i++) {
      used.value = true;
      out.push(fbArr[i]);
    }
    return out;
  };

  const mergeByIdArray = <TBackendItem, TFallbackItem extends { id: string }>(
    backendArr: unknown,
    fbArr: TFallbackItem[],
    mergeItem: (backendItem: TBackendItem, fallbackItem?: TFallbackItem) => TFallbackItem
  ): TFallbackItem[] => {
    if (!Array.isArray(backendArr) || backendArr.length === 0) {
      used.value = true;
      return fbArr;
    }

    const fbById = new Map<string, TFallbackItem>(fbArr.map((x) => [x.id, x]));
    const merged: TFallbackItem[] = [];
    const backendItems = backendArr as TBackendItem[];

    for (let i = 0; i < backendItems.length; i++) {
      const backendItem = backendItems[i];
      const backendAny = backendItem as any;
      const backendId = hasNonEmptyString(backendAny?.id)
        ? backendAny.id
        : fbArr[i]?.id ?? `id-${i}`;
      const fbItem = fbById.get(backendId) ?? fbArr[i];
      merged.push(mergeItem(backendItem, fbItem));
    }

    const backendIds = new Set(merged.map((x) => x.id));
    for (const fbItem of fbArr) {
      if (!backendIds.has(fbItem.id)) {
        used.value = true;
        merged.push(fbItem);
      }
    }

    return merged;
  };

  const bHero = b?.hero ?? {};
  const hero = {
    title: pickString(bHero.title, fallback.hero.title),
    highlightText: pickString(
      bHero.highlightText,
      fallback.hero.highlightText
    ),
    backgroundColor: pickString(bHero.backgroundColor, fallback.hero.backgroundColor),
    image: pickString(bHero.image, fallback.hero.image),
    buttonText: pickString(bHero.buttonText, fallback.hero.buttonText),
    buttonHref: pickOptionalString(bHero.buttonHref, fallback.hero.buttonHref),
  };

  const productTabs = {
    title: pickString(b?.productTabs?.title, fallback.productTabs.title),
    tabs: mergeByIdArray(
      b?.productTabs?.tabs,
      fallback.productTabs.tabs,
      (backendTab: any, fbTab?: (typeof fallback.productTabs.tabs)[number]) => {
        const id = hasNonEmptyString(backendTab?.id)
          ? backendTab.id
          : fbTab?.id ?? "tab";
        const label = pickString(backendTab?.label, fbTab?.label ?? "");
        const fbCards = fbTab?.cards ?? [];
        const cards = mergeByIdArray(
          backendTab?.cards,
          fbCards,
          (backendCard: any, fbCard?: (typeof fbCards)[number]) => {
            const cardId = hasNonEmptyString(backendCard?.id)
              ? backendCard.id
              : fbCard?.id ?? "";
            return {
              id: cardId,
              title: pickString(backendCard?.title, fbCard?.title ?? ""),
              subtitle: pickString(
                backendCard?.subtitle,
                fbCard?.subtitle ?? ""
              ),
              image: pickString(backendCard?.image, fbCard?.image ?? ""),
            };
          }
        );
        return { id, label, cards };
      }
    ),
  };

  const promoCarousel = {
    title: pickString(
      b?.promoCarousel?.title,
      fallback.promoCarousel.title
    ),
    slides: mergeByIdArray(
      b?.promoCarousel?.slides,
      fallback.promoCarousel.slides,
      (backendSlide: any, fbSlide?: (typeof fallback.promoCarousel.slides)[number]) => {
        const id = hasNonEmptyString(backendSlide?.id)
          ? backendSlide.id
          : fbSlide?.id ?? "slide";
        return {
          id,
          title: pickString(backendSlide?.title, fbSlide?.title ?? ""),
          description: pickString(
            backendSlide?.description,
            fbSlide?.description ?? ""
          ),
          image: pickString(backendSlide?.image, fbSlide?.image ?? ""),
        };
      }
    ),
  };

  const calculatorTabs = {
    title: pickString(
      b?.calculatorTabs?.title,
      fallback.calculatorTabs.title
    ),
    tabs: mergeByIdArray(
      b?.calculatorTabs?.tabs,
      fallback.calculatorTabs.tabs,
      (backendTab: any, fbTab?: (typeof fallback.calculatorTabs.tabs)[number]) => {
        const id = hasNonEmptyString(backendTab?.id)
          ? backendTab.id
          : fbTab?.id ?? "calc-tab";
        return {
          id,
          label: pickString(backendTab?.label, fbTab?.label ?? ""),
        };
      }
    ),
  };

  const depositSteps = {
    title: pickString(
      b?.depositSteps?.title,
      fallback.depositSteps.title
    ),
    steps: mergeByIdArray(
      b?.depositSteps?.steps,
      fallback.depositSteps.steps,
      (backendStep: any, fbStep?: (typeof fallback.depositSteps.steps)[number]) => {
        const id = hasNonEmptyString(backendStep?.id)
          ? backendStep.id
          : fbStep?.id ?? "step";
        return {
          id,
          number: pickNumber(backendStep?.number, fbStep?.number ?? 0),
          text: pickString(backendStep?.text, fbStep?.text ?? ""),
        };
      }
    ),
  };

  const depositCalculator = {
    offerBannerText: pickString(
      b?.depositCalculator?.offerBannerText,
      fallback.depositCalculator.offerBannerText
    ),
    offerBannerButtonText: pickString(
      b?.depositCalculator?.offerBannerButtonText,
      fallback.depositCalculator.offerBannerButtonText
    ),
    title: pickString(
      b?.depositCalculator?.title,
      fallback.depositCalculator.title
    ),
    currencyLabel: pickString(
      b?.depositCalculator?.currencyLabel,
      fallback.depositCalculator.currencyLabel
    ),
    currencyOptions: mergeByIdArray(
      b?.depositCalculator?.currencyOptions,
      fallback.depositCalculator.currencyOptions,
      (backendOpt: any, fbOpt?: (typeof fallback.depositCalculator.currencyOptions)[number]) => {
        const id = hasNonEmptyString(backendOpt?.id)
          ? backendOpt.id
          : fbOpt?.id ?? "cur";
        return {
          id,
          label: pickString(backendOpt?.label, fbOpt?.label ?? ""),
        };
      }
    ),
    termLabel: pickString(
      b?.depositCalculator?.termLabel,
      fallback.depositCalculator.termLabel
    ),
    amountLabel: pickString(
      b?.depositCalculator?.amountLabel,
      fallback.depositCalculator.amountLabel
    ),
    replenishableLabel: pickString(
      b?.depositCalculator?.replenishableLabel,
      fallback.depositCalculator.replenishableLabel
    ),
    rateBoxColor: pickString(
      b?.depositCalculator?.rateBoxColor,
      fallback.depositCalculator.rateBoxColor
    ),
    rateLabel: pickString(
      b?.depositCalculator?.rateLabel,
      fallback.depositCalculator.rateLabel
    ),
    yieldLabel: pickString(
      b?.depositCalculator?.yieldLabel,
      fallback.depositCalculator.yieldLabel
    ),
    endAmountLabel: pickString(
      b?.depositCalculator?.endAmountLabel,
      fallback.depositCalculator.endAmountLabel
    ),
    legalText: pickString(
      b?.depositCalculator?.legalText,
      fallback.depositCalculator.legalText
    ),
    resultLabel: pickString(
      b?.depositCalculator?.resultLabel,
      fallback.depositCalculator.resultLabel
    ),
    resultNote: pickString(
      b?.depositCalculator?.resultNote,
      fallback.depositCalculator.resultNote
    ),
    ctaText: pickString(
      b?.depositCalculator?.ctaText,
      fallback.depositCalculator.ctaText
    ),
  };

  const services = {
    title: pickString(b?.services?.title, fallback.services.title),
    ratesTitle: pickString(b?.services?.ratesTitle, fallback.services.ratesTitle),
    ratesDropdownLabel: pickString(
      b?.services?.ratesDropdownLabel,
      fallback.services.ratesDropdownLabel
    ),
    moreCurrenciesText: pickString(
      b?.services?.moreCurrenciesText,
      fallback.services.moreCurrenciesText
    ),
    ratesDisclaimer: pickString(
      b?.services?.ratesDisclaimer,
      fallback.services.ratesDisclaimer
    ),
    currencies: mergeByIdArray(
      b?.services?.currencies,
      fallback.services.currencies,
      (backendRow: any, fbRow?: (typeof fallback.services.currencies)[number]) => {
        const id = hasNonEmptyString(backendRow?.id)
          ? backendRow.id
          : fbRow?.id ?? "cur-row";
        return {
          id,
          code: pickString(backendRow?.code, fbRow?.code ?? ""),
          name: pickString(backendRow?.name, fbRow?.name ?? ""),
          sell: pickString(backendRow?.sell, fbRow?.sell ?? ""),
          buy: pickString(backendRow?.buy, fbRow?.buy ?? ""),
          flag: pickString(backendRow?.flag, fbRow?.flag ?? ""),
        };
      }
    ),
    cards: mergeByIdArray(
      b?.services?.cards,
      fallback.services.cards,
      (backendCard: any, fbCard?: (typeof fallback.services.cards)[number]) => {
        const id = hasNonEmptyString(backendCard?.id)
          ? backendCard.id
          : fbCard?.id ?? "svc";
        return {
          id,
          title: pickString(backendCard?.title, fbCard?.title ?? ""),
          description: pickString(
            backendCard?.description,
            fbCard?.description ?? ""
          ),
          icon: pickString(backendCard?.icon, fbCard?.icon ?? ""),
        };
      }
    ),
  };

  const instantCard = {
    title: pickString(b?.instantCard?.title, fallback.instantCard.title),
    subtitle: pickString(
      b?.instantCard?.subtitle,
      fallback.instantCard.subtitle
    ),
    image: pickString(b?.instantCard?.image, fallback.instantCard.image),
    features: mergeByIdArray(
      b?.instantCard?.features,
      fallback.instantCard.features,
      (backendFeat: any, fbFeat?: (typeof fallback.instantCard.features)[number]) => {
        const id = hasNonEmptyString(backendFeat?.id)
          ? backendFeat.id
          : fbFeat?.id ?? "feat";
        return {
          id,
          title: pickString(backendFeat?.title, fbFeat?.title ?? ""),
          description: pickString(
            backendFeat?.description,
            fbFeat?.description ?? ""
          ),
        };
      }
    ),
  };

  const mobileApp = {
    title: pickString(b?.mobileApp?.title, fallback.mobileApp.title),
    promoText: pickString(
      b?.mobileApp?.promoText,
      fallback.mobileApp.promoText
    ),
    icon: pickString(b?.mobileApp?.icon, fallback.mobileApp.icon),
    backgroundColor: pickString(
      b?.mobileApp?.backgroundColor,
      fallback.mobileApp.backgroundColor
    ),
    androidButtonText: pickString(
      b?.mobileApp?.androidButtonText,
      fallback.mobileApp.androidButtonText
    ),
    iosButtonText: pickString(
      b?.mobileApp?.iosButtonText,
      fallback.mobileApp.iosButtonText
    ),
    androidHref: pickOptionalString(
      b?.mobileApp?.androidHref,
      fallback.mobileApp.androidHref
    ),
    iosHref: pickOptionalString(
      b?.mobileApp?.iosHref,
      fallback.mobileApp.iosHref
    ),
    mockups: mergeStringArray(b?.mobileApp?.mockups, fallback.mobileApp.mockups),
  };

  // Header/Nav should always stay static (from JSON fallback).
  const merged: SiteContent = {
    header: staticHeaderContent,
    hero,
    productTabs,
    promoCarousel,
    calculatorTabs,
    depositSteps,
    depositCalculator,
    services,
    instantCard,
    mobileApp,
  };

  const parsed = siteContentSchema.safeParse(merged);
  if (!parsed.success) {
    used.value = true;
    return { content: fallback, usedFallback: true };
  }

  return { content: parsed.data, usedFallback: used.value };
}

