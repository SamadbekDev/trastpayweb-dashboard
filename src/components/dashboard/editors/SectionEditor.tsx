"use client";

import type { SectionKey } from "@/types/content";
import { HeaderEditor } from "./HeaderEditor";
import { HeroEditor } from "./HeroEditor";
import { ProductTabsEditor } from "./ProductTabsEditor";
import { PromoCarouselEditor } from "./PromoCarouselEditor";
import { CalculatorTabsEditor } from "./CalculatorTabsEditor";
import { DepositStepsEditor } from "./DepositStepsEditor";
import { DepositCalculatorEditor } from "./DepositCalculatorEditor";
import { ServicesEditor } from "./ServicesEditor";
import { InstantCardEditor } from "./InstantCardEditor";
import { MobileAppEditor } from "./MobileAppEditor";

export function SectionEditor({ section }: { section: SectionKey }) {
  switch (section) {
    case "header":
      return <HeaderEditor />;
    case "hero":
      return <HeroEditor />;
    case "productTabs":
      return <ProductTabsEditor />;
    case "promoCarousel":
      return <PromoCarouselEditor />;
    case "calculatorTabs":
      return <CalculatorTabsEditor />;
    case "depositSteps":
      return <DepositStepsEditor />;
    case "depositCalculator":
      return <DepositCalculatorEditor />;
    case "services":
      return <ServicesEditor />;
    case "instantCard":
      return <InstantCardEditor />;
    case "mobileApp":
      return <MobileAppEditor />;
    default:
      return null;
  }
}
