"use client";

import { useState } from "react";
import Link from "next/link";
import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import type { CardCategory, CardProduct, CardVirtualOnline, LocalizedString } from "@/modules/content";
import { createDefaultCards } from "@/modules/content/defaultCards";
import { createDefaultVirtualOnline } from "@/modules/content/defaultVirtualOnline";
import { StepFields } from "./CardDetailSection";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame, SectionTabs } from "./primitives";

type CardsSectionData = {
  title: LocalizedString;
  groups: { id: string; title: LocalizedString; badge: LocalizedString }[];
  products: CardProduct[];
  virtualOnline?: CardVirtualOnline;
};

/** Site-images slot that holds the «Виртуальная карта онлайн» picture. */
const VIRTUAL_IMAGE_SLOT = "cards.virtualOnline";
type SiteImages = { items?: { id: string; image: string }[] };

const CATEGORIES: { id: CardCategory; label: string }[] = [
  { id: "sum", label: "Суммовые" },
  { id: "fx", label: "Валютные" },
  { id: "credit", label: "Кредитные" },
];

function createCard(id: string, groupId: string): CardProduct {
  return {
    id,
    category: "sum",
    groupId,
    title: fromPlain("Новая карта"),
    description: fromPlain(""),
    rate: fromPlain("До 0%"),
    amount: fromPlain("От 500 000 сум"),
    term: fromPlain("12 мес"),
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

  const [sectionTab, setSectionTab] = useState<"products" | "filters" | "groups" | "virtual">("products");

  // «Виртуальная карта онлайн»: texts live in cards.virtualOnline, the picture in the site-images slot
  const virtual = section.virtualOnline ?? createDefaultVirtualOnline();
  const patchVirtual = (p: Partial<CardVirtualOnline>) => patch({ virtualOnline: { ...virtual, ...p } });
  const siteImages = (content.siteImages ?? {}) as SiteImages;
  const virtualSlot = siteImages.items?.find((s) => s.id === VIRTUAL_IMAGE_SLOT);
  const setVirtualImage = (image: string) =>
    setContent({
      ...content,
      siteImages: {
        ...siteImages,
        items: (siteImages.items ?? []).map((s) => (s.id === VIRTUAL_IMAGE_SLOT ? { ...s, image } : s)),
      },
    });

  return (
    <SectionFrame title={d(section.title) || "Карты"}>
      <SectionTabs
        tabs={[
          { id: "products", label: "Карты" },
          { id: "groups", label: "Группы" },
          { id: "filters", label: "Заголовок" },
          { id: "virtual", label: "Виртуальная карта" },
        ]}
        active={sectionTab}
        onChange={setSectionTab}
      />
      {sectionTab === "virtual" && (
        <div className="space-y-4">
          <p className="text-sm text-slate-500">
            Блок «Виртуальная карта онлайн» внизу страницы каждой карты.
          </p>
          <div className="space-y-3 rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <LocalizedInput
              label="Заголовок"
              className="field text-xl font-bold"
              value={virtual.title}
              onChange={(title) => patchVirtual({ title })}
            />
            <LocalizedInput
              label="Подзаголовок"
              multiline
              value={virtual.subtitle}
              onChange={(subtitle) => patchVirtual({ subtitle })}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <LocalizedInput
                label="Текст кнопки"
                value={virtual.ctaText}
                onChange={(ctaText) => patchVirtual({ ctaText })}
              />
              <DynamicField label="Ссылка кнопки">
                <input
                  className="field"
                  value={virtual.ctaHref}
                  onChange={(e) => patchVirtual({ ctaHref: e.target.value })}
                />
              </DynamicField>
            </div>
            {virtualSlot ? (
              <SectionImage
                className="h-44 w-full"
                fit="contain"
                label="Картинка (пусто — без картинки)"
                src={virtualSlot.image}
                onChange={setVirtualImage}
              />
            ) : (
              <p className="text-sm text-slate-500">Картинка появится здесь после перезапуска API.</p>
            )}
          </div>
          <div className="space-y-3 rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <LocalizedInput
              label="Заголовок шагов"
              value={virtual.stepsTitle}
              onChange={(stepsTitle) => patchVirtual({ stepsTitle })}
            />
            {virtual.steps.map((step, index) => (
              <StepFields
                key={step.id}
                index={index}
                item={step}
                onChange={(next) =>
                  patchVirtual({ steps: virtual.steps.map((s) => (s.id === step.id ? next : s)) })
                }
                onDelete={() => patchVirtual({ steps: virtual.steps.filter((s) => s.id !== step.id) })}
              />
            ))}
            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                patchVirtual({
                  steps: [
                    ...virtual.steps,
                    {
                      id: createItemId("vstep"),
                      number: String(virtual.steps.length + 1),
                      title: fromPlain(""),
                      description: fromPlain(""),
                      linkText: fromPlain(""),
                      href: "",
                    },
                  ],
                })
              }
            >
              + Шаг
            </button>
          </div>
        </div>
      )}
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
                label="Сумма"
                value={item.amount}
                onChange={(amount) => updateProduct(item.id, { amount })}
              />
              <LocalizedInput
                label="Срок"
                value={item.term}
                onChange={(term) => updateProduct(item.id, { term })}
              />
            </div>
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
