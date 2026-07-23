import type { ComponentType } from "react";
import type { SectionKey } from "@/modules/content/types";
import { CalculatorTabsSection } from "./CalculatorTabsSection";
import { DepositCalculatorSection } from "./DepositCalculatorSection";
import { DepositStepsSection } from "./DepositStepsSection";
import { HeaderSection } from "./HeaderSection";
import { HeroSection } from "./HeroSection";
import { InstantCardSection } from "./InstantCardSection";
import { MobileAppSection } from "./MobileAppSection";
import { ProductTabsSection } from "./ProductTabsSection";
import { PromoCarouselSection } from "./PromoCarouselSection";
import { ServicesSection } from "./ServicesSection";

export type SectionConfig = {
  key: SectionKey;
  /** Editable in CMS nav and routes. */
  editable: boolean;
  Component: ComponentType;
};

/**
 * Single source of truth for CMS sections.
 * Nav, overview, and /dashboard/[section] all read from here.
 */
export const SECTION_REGISTRY: SectionConfig[] = [
  { key: "header", editable: false, Component: HeaderSection },
  { key: "hero", editable: true, Component: HeroSection },
  { key: "productTabs", editable: true, Component: ProductTabsSection },
  { key: "promoCarousel", editable: true, Component: PromoCarouselSection },
  { key: "calculatorTabs", editable: true, Component: CalculatorTabsSection },
  { key: "depositSteps", editable: true, Component: DepositStepsSection },
  {
    key: "depositCalculator",
    editable: false,
    Component: DepositCalculatorSection,
  },
  { key: "services", editable: true, Component: ServicesSection },
  { key: "instantCard", editable: true, Component: InstantCardSection },
  { key: "mobileApp", editable: true, Component: MobileAppSection },
];

export const EDITABLE_SECTIONS = SECTION_REGISTRY.filter((s) => s.editable);

export const LOCKED_SECTIONS = SECTION_REGISTRY.filter((s) => !s.editable);

export function getSection(key: string): SectionConfig | undefined {
  return SECTION_REGISTRY.find((s) => s.key === key);
}
