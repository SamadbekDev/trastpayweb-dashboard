"use client";

import { useI18n } from "@/i18n/useI18n";
import {
  CalculatorLockedSkeleton,
  CalculatorTabsSkeleton,
  DepositStepsSkeleton,
  HeaderLockedSkeleton,
  InstantCardSkeleton,
  MobileAppSkeleton,
  ServicesSkeleton,
} from "./OtherSkeletons";
import { HeroSkeleton } from "./HeroSkeleton";
import { ProductTabsSkeleton } from "./ProductTabsSkeleton";
import { PromoCarouselSkeleton } from "./PromoCarouselSkeleton";
import type { EditableSectionKey, SectionKey } from "@/types/content";

export function SkeletonCanvas() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
        <p className="font-semibold text-slate-800 dark:text-slate-100">
          {t("dynamicSkeletonTitle")}
        </p>
        <p className="mt-1">
          {t("dynamicSkeletonBody")}
        </p>
      </div>
      <HeaderLockedSkeleton />
      <HeroSkeleton />
      <ProductTabsSkeleton />
      <PromoCarouselSkeleton />
      <CalculatorTabsSkeleton />
      <DepositStepsSkeleton />
      <CalculatorLockedSkeleton />
      <ServicesSkeleton />
      <InstantCardSkeleton />
      <MobileAppSkeleton />
    </div>
  );
}

export function EditableSectionSkeleton({
  section,
}: {
  section: EditableSectionKey | SectionKey;
}) {
  switch (section) {
    case "hero":
      return <HeroSkeleton />;
    case "productTabs":
      return <ProductTabsSkeleton />;
    case "promoCarousel":
      return <PromoCarouselSkeleton />;
    case "calculatorTabs":
      return <CalculatorTabsSkeleton />;
    case "depositSteps":
      return <DepositStepsSkeleton />;
    case "services":
      return <ServicesSkeleton />;
    case "instantCard":
      return <InstantCardSkeleton />;
    case "mobileApp":
      return <MobileAppSkeleton />;
    case "header":
      return <HeaderLockedSkeleton />;
    case "depositCalculator":
      return <CalculatorLockedSkeleton />;
    default:
      return null;
  }
}
