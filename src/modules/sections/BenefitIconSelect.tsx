"use client";

import { DynamicField } from "./primitives";

/**
 * Icons a «Почему удобно» card can show on the site (names of the site's <Icon>; keep in sync with
 * homepage/components/home/page/benefitIcon.ts). Empty = «Авто»: the site picks one from the card's wording.
 */
export const BENEFIT_ICONS: ReadonlyArray<{ id: string; label: string }> = [
  { id: "", label: "Авто — по тексту карточки" },
  { id: "check", label: "✓ Галочка" },
  { id: "shield", label: "Щит — надёжность, без поручителей, страховка" },
  { id: "percent", label: "% — ставка, кэшбэк" },
  { id: "phone2", label: "Телефон — онлайн, приложение" },
  { id: "bolt", label: "Молния — быстро, решение за минуты" },
  { id: "wallet", label: "Кошелёк — сумма, пополнение, наличные" },
  { id: "chart", label: "График — доход, капитализация" },
  { id: "calendar", label: "Календарь — срок" },
  { id: "clock", label: "Часы — круглосуточно, время" },
  { id: "card", label: "Карта" },
  { id: "globe", label: "Глобус — валюта, переводы" },
  { id: "bank", label: "Банк — отделение, офис" },
  { id: "users", label: "Люди — менеджер, семья, клиенты" },
  { id: "briefcase", label: "Портфель — партнёры, бизнес" },
  { id: "home", label: "Дом — ипотека, жильё" },
  { id: "doc", label: "Документ — справки, договор" },
  { id: "pin", label: "Метка — адрес, филиал" },
  { id: "info", label: "Информация" },
];

export function BenefitIconSelect({ value, onChange }: { value?: string; onChange: (icon: string) => void }) {
  return (
    <DynamicField label="Иконка">
      <select className="field text-sm" value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
        {BENEFIT_ICONS.map((o) => (
          <option key={o.id || "auto"} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
    </DynamicField>
  );
}
