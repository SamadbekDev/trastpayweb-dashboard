import type { ComponentType } from "react";
import type { SectionKey } from "@/modules/content/types";
import { AppBannerSection } from "./AppBannerSection";
import { CalculatorSection } from "./CalculatorSection";
import { CardsSection } from "./CardsSection";
import { CurrencySection } from "./CurrencySection";
import { CreditsSection } from "./CreditsSection";
import { DepositsSection } from "./DepositsSection";
import { FooterSection } from "./FooterSection";
import { HeaderSection } from "./HeaderSection";
import { HeroSection } from "./HeroSection";
import { NewsSection } from "./NewsSection";
import { OffersSection } from "./OffersSection";
import { ProductsSection } from "./ProductsSection";
import { TariffsSection } from "./TariffsSection";
import { TransfersSection } from "./TransfersSection";
import { TrastpaySection } from "./TrastpaySection";
import { OfficesSection } from "./OfficesSection";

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
  { key: "header", editable: true, Component: HeaderSection },
  { key: "hero", editable: true, Component: HeroSection },
  { key: "products", editable: true, Component: ProductsSection },
  { key: "deposits", editable: true, Component: DepositsSection },
  { key: "credits", editable: true, Component: CreditsSection },
  { key: "cards", editable: true, Component: CardsSection },
  { key: "tariffs", editable: true, Component: TariffsSection },
  { key: "transfers", editable: true, Component: TransfersSection },
  { key: "appBanner", editable: true, Component: AppBannerSection },
  { key: "currency", editable: true, Component: CurrencySection },
  { key: "offers", editable: true, Component: OffersSection },
  { key: "news", editable: true, Component: NewsSection },
  { key: "calculator", editable: true, Component: CalculatorSection },
  { key: "trastpay", editable: true, Component: TrastpaySection },
  { key: "offices", editable: true, Component: OfficesSection },
  { key: "footer", editable: true, Component: FooterSection },
];

export const EDITABLE_SECTIONS = SECTION_REGISTRY.filter((s) => s.editable);

export const LOCKED_SECTIONS = SECTION_REGISTRY.filter((s) => !s.editable);

export function getSection(key: string): SectionConfig | undefined {
  return SECTION_REGISTRY.find((s) => s.key === key);
}
