"use client";

import { useState } from "react";
import Link from "next/link";
import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import type { DepositCategory, DepositProduct } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame, SectionTabs } from "./primitives";

const CATEGORIES: { id: DepositCategory; label: string }[] = [
  { id: "sum", label: "Сумовые" },
  { id: "fx", label: "Валютные" },
  { id: "online", label: "Онлайн" },
];

const TAB_FILTERS = ["all", "sum", "fx", "online"] as const;

const GROUP_TITLES: Record<DepositCategory, ReturnType<typeof fromPlain>> = {
  sum: fromPlain("Сумовые вклады"),
  fx: fromPlain("Валютные вклады"),
  online: fromPlain("Онлайн вклады"),
};

function createDeposit(id: string): DepositProduct {
  return {
    id,
    category: "sum",
    title: fromPlain("Новый вклад"),
    description: fromPlain(""),
    rate: fromPlain("До 0%"),
    rateLabel: fromPlain("Ставка, годовых"),
    amount: fromPlain("От 500 000 сум"),
    amountLabel: fromPlain("Сумма вклада"),
    term: fromPlain("12 мес"),
    termLabel: fromPlain("Срок"),
    primaryCta: fromPlain("Подробнее"),
    primaryHref: `/vklady/${id}`,
    secondaryCta: fromPlain("Стать клиентом"),
    secondaryHref: "#",
    image: "",
  };
}

export function DepositsSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.deposits;

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, deposits: { ...section, ...p } });
  }

  function ensureGroup(
    groups: typeof section.groups,
    category: DepositCategory
  ) {
    if (groups.some((g) => g.category === category)) return groups;
    return [
      ...groups,
      {
        id: createItemId("grp"),
        category,
        title: GROUP_TITLES[category],
        badge: fromPlain(""),
      },
    ];
  }

  function updateProduct(id: string, next: Partial<DepositProduct>) {
    const products = section.products.map((item) => {
      if (item.id !== id) return item;
      const merged = { ...item, ...next };
      // Keep detail hero in sync — published page prefers details.heroImage
      if (typeof next.image === "string" && item.details) {
        merged.details = {
          ...item.details,
          heroImage: next.image,
          calculatorImage:
            item.details.calculatorImage === item.image ||
            !item.details.calculatorImage
              ? next.image
              : item.details.calculatorImage,
        };
      }
      return merged;
    });
    const category = next.category;
    patch({
      products,
      groups: category
        ? ensureGroup(section.groups, category)
        : section.groups,
    });
  }

  function addDeposit() {
    const id = createItemId("dep");
    const product = createDeposit(id);
    patch({
      products: [...section.products, product],
      groups: ensureGroup(section.groups, product.category),
    });
  }

  const [sectionTab, setSectionTab] = useState<"products" | "filters">("products");

  return (
    <SectionFrame title={d(section.title) || "Вклады"}>
      <SectionTabs
        tabs={[
          { id: "products", label: "Вклады" },
          { id: "filters", label: "Заголовок и фильтры" },
        ]}
        active={sectionTab}
        onChange={setSectionTab}
      />
      {sectionTab === "filters" && (
        <>
      <div className="mb-4">
        <LocalizedInput
          label="Заголовок блока"
          className="field text-xl font-bold"
          value={section.title}
          onChange={(title) => patch({ title })}
        />
      </div>

      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Фильтры
      </h3>
      <div className="mb-6 flex flex-wrap gap-2">
        {section.tabs.map((tab) => (
          <div
            key={tab.id}
            className="flex min-w-[180px] flex-col gap-2 rounded-lg bg-white p-2 ring-1 ring-slate-200"
          >
            <LocalizedInput
              label="Вкладка"
              value={tab.label}
              onChange={(label) =>
                patch({
                  tabs: section.tabs.map((item) =>
                    item.id === tab.id ? { ...item, label } : item
                  ),
                })
              }
            />
            <DynamicField label="Фильтр">
              <select
                className="field text-sm"
                value={tab.filter}
                onChange={(e) =>
                  patch({
                    tabs: section.tabs.map((item) =>
                      item.id === tab.id
                        ? {
                            ...item,
                            filter: e.target.value as (typeof TAB_FILTERS)[number],
                          }
                        : item
                    ),
                  })
                }
              >
                {TAB_FILTERS.map((filter) => (
                  <option key={filter} value={filter}>
                    {filter}
                  </option>
                ))}
              </select>
            </DynamicField>
            <button
              type="button"
              className="btn-danger text-xs"
              onClick={() =>
                patch({
                  tabs: section.tabs.filter((item) => item.id !== tab.id),
                })
              }
            >
              Удалить
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn-secondary self-start"
          onClick={() =>
            patch({
              tabs: [
                ...section.tabs,
                {
                  id: createItemId("dtab"),
                  label: fromPlain("Новый фильтр"),
                  filter: "all",
                },
              ],
            })
          }
        >
          + Фильтр
        </button>
      </div>
        </>
      )}

      {sectionTab === "products" && (
        <>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Вклады
        </h3>
        <button type="button" className="btn-secondary" onClick={addDeposit}>
          + Вклад
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {section.products.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
          >
            <p className="text-[10px] font-semibold uppercase text-slate-400">
              Вклад {index + 1}
            </p>
            <SectionImage
              className="h-28 w-40"
              label={`Image ${index + 1}`}
              src={item.image}
              onChange={(image) => updateProduct(item.id, { image })}
            />
            <DynamicField label="Категория">
              <select
                className="field text-sm"
                value={item.category}
                onChange={(e) =>
                  updateProduct(item.id, {
                    category: e.target.value as DepositCategory,
                  })
                }
              >
                {CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
            </DynamicField>
            <LocalizedInput
              label="Заголовок"
              className="field font-semibold"
              value={item.title}
              onChange={(title) => updateProduct(item.id, { title })}
            />
            <LocalizedInput
              label="Описание"
              multiline
              value={item.description}
              onChange={(description) =>
                updateProduct(item.id, { description })
              }
            />
            <div className="grid gap-2 sm:grid-cols-2">
              <LocalizedInput
                label="Ставка"
                value={item.rate}
                onChange={(rate) => updateProduct(item.id, { rate })}
              />
              <LocalizedInput
                label="Подпись ставки"
                value={item.rateLabel}
                onChange={(rateLabel) => updateProduct(item.id, { rateLabel })}
              />
              <LocalizedInput
                label="Сумма"
                value={item.amount}
                onChange={(amount) => updateProduct(item.id, { amount })}
              />
              <LocalizedInput
                label="Подпись суммы"
                value={item.amountLabel}
                onChange={(amountLabel) =>
                  updateProduct(item.id, { amountLabel })
                }
              />
              <LocalizedInput
                label="Срок"
                value={item.term}
                onChange={(term) => updateProduct(item.id, { term })}
              />
              <LocalizedInput
                label="Подпись срока"
                value={item.termLabel}
                onChange={(termLabel) => updateProduct(item.id, { termLabel })}
              />
            </div>
            <LocalizedInput
              label="Текст основной кнопки"
              value={item.primaryCta}
              onChange={(primaryCta) => updateProduct(item.id, { primaryCta })}
            />
            <DynamicField label="Ссылка основной кнопки">
              <input
                className="field text-sm"
                value={item.primaryHref || ""}
                onChange={(e) =>
                  updateProduct(item.id, { primaryHref: e.target.value })
                }
              />
            </DynamicField>
            <LocalizedInput
              label="Текст второй кнопки"
              value={item.secondaryCta}
              onChange={(secondaryCta) =>
                updateProduct(item.id, { secondaryCta })
              }
            />
            <DynamicField label="Ссылка второй кнопки">
              <input
                className="field text-sm"
                value={item.secondaryHref || ""}
                onChange={(e) =>
                  updateProduct(item.id, { secondaryHref: e.target.value })
                }
              />
            </DynamicField>
            <Link
              href={`/dashboard/deposits/${item.id}`}
              className="btn-secondary text-center text-xs"
            >
              Страница вклада
            </Link>
            <button
              type="button"
              className="btn-danger"
              onClick={() =>
                patch({
                  products: section.products.filter((p) => p.id !== item.id),
                })
              }
            >
              Удалить вклад
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="btn-secondary mt-3" onClick={addDeposit}>
        + Вклад
      </button>
        </>
      )}
    </SectionFrame>
  );
}
