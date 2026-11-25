"use client";

import { useState } from "react";
import Link from "next/link";
import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import type { CardCategory, CardProduct, LocalizedString } from "@/modules/content";
import { createDefaultCards } from "@/modules/content/defaultCards";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame, SectionTabs } from "./primitives";

type CardsSectionData = {
  title: LocalizedString;
  tabs: { id: string; label: LocalizedString; filter: "all" | CardCategory }[];
  groups: { id: string; title: LocalizedString; badge: LocalizedString }[];
  products: CardProduct[];
};

const CATEGORIES: { id: CardCategory; label: string }[] = [
  { id: "sum", label: "Суммовые" },
  { id: "fx", label: "Валютные" },
  { id: "credit", label: "Кредитные" },
];

const TAB_FILTERS = ["all", "sum", "fx", "credit"] as const;

function createCard(id: string, groupId: string): CardProduct {
  return {
    id,
    category: "sum",
    groupId,
    title: fromPlain("Новая карта"),
    description: fromPlain(""),
    rate: fromPlain("До 0%"),
    rateLabel: fromPlain("Ставка, годовых"),
    amount: fromPlain("От 500 000 сум"),
    amountLabel: fromPlain("Сумма вклада"),
    term: fromPlain("12 мес"),
    termLabel: fromPlain("Срок"),
    primaryCta: fromPlain("Подробнее"),
    primaryHref: `/karty/${id}`,
    secondaryCta: fromPlain("Стать клиентом"),
    secondaryHref: "#",
    image: "",
  };
}

export function CardsSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = (content.cards ?? createDefaultCards()) as CardsSectionData;

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, cards: { ...section, ...p } });
  }

  function updateProduct(id: string, next: Partial<CardProduct>) {
    patch({
      products: section.products.map((item) => {
        if (item.id !== id) return item;
        const merged = { ...item, ...next };
        if (typeof next.image === "string" && item.details) {
          merged.details = { ...item.details, heroImage: next.image };
        }
        return merged;
      }),
    });
  }

  function addCard() {
    const id = createItemId("card");
    const groupId = section.groups[0]?.id || "debit";
    patch({
      products: [...section.products, createCard(id, groupId)],
    });
  }

  function addGroup() {
    patch({
      groups: [
        ...section.groups,
        {
          id: createItemId("cgrp"),
          title: fromPlain("Новая группа"),
          badge: fromPlain(""),
        },
      ],
    });
  }

  const [sectionTab, setSectionTab] = useState<"products" | "filters" | "groups">("products");

  return (
    <SectionFrame title={d(section.title) || "Карты"}>
      <SectionTabs
        tabs={[
          { id: "products", label: "Карты" },
          { id: "groups", label: "Группы" },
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
                  id: createItemId("ctab"),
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

      {sectionTab === "groups" && (
        <>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Группы
        </h3>
        <button type="button" className="btn-secondary" onClick={addGroup}>
          + Группа
        </button>
      </div>
      <div className="mb-6 grid gap-3 md:grid-cols-2">
        {section.groups.map((group, index) => (
          <div
            key={group.id}
            className="space-y-2 rounded-lg bg-white p-3 ring-1 ring-slate-200"
          >
            <p className="text-[10px] font-semibold uppercase text-slate-400">
              Группа {index + 1} · id: {group.id}
            </p>
            <LocalizedInput
              label="Заголовок"
              value={group.title}
              onChange={(title) =>
                patch({
                  groups: section.groups.map((g) =>
                    g.id === group.id ? { ...g, title } : g
                  ),
                })
              }
            />
            <LocalizedInput
              label="Бейдж"
              value={group.badge}
              onChange={(badge) =>
                patch({
                  groups: section.groups.map((g) =>
                    g.id === group.id ? { ...g, badge } : g
                  ),
                })
              }
            />
            <button
              type="button"
              className="btn-danger text-xs"
              onClick={() =>
                patch({
                  groups: section.groups.filter((g) => g.id !== group.id),
                  products: section.products.filter((p) => p.groupId !== group.id),
                })
              }
            >
              Удалить группу
            </button>
          </div>
        ))}
      </div>
        </>
      )}

      {sectionTab === "products" && (
        <>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Карты
        </h3>
        <button type="button" className="btn-secondary" onClick={addCard}>
          + Карта
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {section.products.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
          >
            <p className="text-[10px] font-semibold uppercase text-slate-400">
              Карта {index + 1}
            </p>
            <SectionImage
              className="h-28 w-40"
              label={`Image ${index + 1}`}
              src={item.image}
              onChange={(image) => updateProduct(item.id, { image })}
            />
            <DynamicField label="Категория (фильтр)">
              <select
                className="field text-sm"
                value={item.category}
                onChange={(e) =>
                  updateProduct(item.id, {
                    category: e.target.value as CardCategory,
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
            <DynamicField label="Группа">
              <select
                className="field text-sm"
                value={item.groupId}
                onChange={(e) =>
                  updateProduct(item.id, { groupId: e.target.value })
                }
              >
                {section.groups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {d(group.title) || group.id}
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
              href={`/dashboard/cards/${item.id}`}
              className="btn-secondary text-center text-xs"
            >
              Страница карты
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
              Удалить карту
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="btn-secondary mt-3" onClick={addCard}>
        + Карта
      </button>
        </>
      )}
    </SectionFrame>
  );
}
