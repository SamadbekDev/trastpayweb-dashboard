"use client";

import Link from "next/link";
import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import type { CreditsContent } from "@/modules/content/defaultCredits";
import { createDefaultCredits } from "@/modules/content/defaultCredits";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionImage } from "./primitives";

const TEMPLATES = [
  { id: "standard", label: "Стандартный" },
  { id: "mortgage", label: "Ипотека" },
  { id: "auto", label: "Автокредит" },
  { id: "micro", label: "Микрозайм" },
] as const;

type CreditProduct = CreditsContent["products"][number];

function createProduct(id: string, groupId: string): CreditProduct {
  const template =
    groupId === "mortgage" || groupId === "auto" || groupId === "micro"
      ? groupId
      : "standard";
  return {
    id,
    groupId,
    template,
    title: fromPlain("Новый кредит"),
    description: fromPlain(""),
    rate: fromPlain(""),
    amount: fromPlain(""),
    term: fromPlain(""),
    statsTitle: fromPlain(
      template === "micro" ? "Условия микрозайма" : ""
    ),
    image: "",
  };
}

export function CreditsSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = (content.credits ?? createDefaultCredits()) as CreditsContent;

  function patch(next: Partial<CreditsContent>) {
    setContent({ ...content, credits: { ...section, ...next } });
  }

  function updateProduct(id: string, next: Partial<CreditProduct>) {
    patch({
      products: section.products.map((item) =>
        item.id === id ? { ...item, ...next } : item
      ),
    });
  }

  return (
    <SectionFrame title={d(section.title) || "Кредиты"}>
      <p className="mb-4 text-sm text-slate-500">
        Карточки каталога уникальны. Текст страницы общий для шаблона: стандартный, ипотека или автокредит.
      </p>
      <div className="mb-6 grid gap-3 md:grid-cols-2">
        <LocalizedInput
          label="Заголовок каталога"
          value={section.title}
          onChange={(title) => patch({ title })}
        />
        <LocalizedInput
          label="Кнопка подробнее"
          value={section.primaryCta}
          onChange={(primaryCta) => patch({ primaryCta })}
        />
        <LocalizedInput
          label="Кнопка заявки"
          value={section.secondaryCta}
          onChange={(secondaryCta) => patch({ secondaryCta })}
        />
        <LocalizedInput
          label="Подпись ставки"
          value={section.statLabels.rate}
          onChange={(rate) => patch({ statLabels: { ...section.statLabels, rate } })}
        />
        <LocalizedInput
          label="Подпись суммы"
          value={section.statLabels.amount}
          onChange={(amount) => patch({ statLabels: { ...section.statLabels, amount } })}
        />
        <LocalizedInput
          label="Подпись срока"
          value={section.statLabels.term}
          onChange={(term) => patch({ statLabels: { ...section.statLabels, term } })}
        />
      </div>

      <div className="space-y-4">
        {section.products.map((item) => (
          <div key={item.id} className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-800">{d(item.title) || item.id}</p>
              <span className="text-xs uppercase tracking-wide text-slate-400">{item.template}</span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <LocalizedInput
                label="Название"
                value={item.title}
                onChange={(title) => updateProduct(item.id, { title })}
              />
              <LocalizedInput
                label="Описание"
                value={item.description}
                onChange={(description) => updateProduct(item.id, { description })}
              />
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
              <DynamicField label="Группа">
                <select
                  className="field text-sm"
                  value={item.groupId}
                  onChange={(e) => updateProduct(item.id, { groupId: e.target.value })}
                >
                  {section.groups.map((group) => (
                    <option key={group.id} value={group.id}>
                      {d(group.title)}
                    </option>
                  ))}
                </select>
              </DynamicField>
              <DynamicField label="Шаблон страницы">
                <select
                  className="field text-sm"
                  value={item.template}
                  onChange={(e) =>
                    updateProduct(item.id, {
                      template: e.target.value as CreditProduct["template"],
                    })
                  }
                >
                  {TEMPLATES.map((template) => (
                    <option key={template.id} value={template.id}>
                      {template.label}
                    </option>
                  ))}
                </select>
              </DynamicField>
              <SectionImage
                className="h-36"
                label="Изображение"
                src={item.image || ""}
                onChange={(image) => updateProduct(item.id, { image })}
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href={`/dashboard/credits/${item.id}`} className="btn-secondary text-center text-xs">
                Страница кредита
              </Link>
              <button
                type="button"
                className="btn-danger"
                onClick={() =>
                  patch({ products: section.products.filter((product) => product.id !== item.id) })
                }
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="btn-secondary mt-3"
        onClick={() =>
          patch({
            products: [
              ...section.products,
              createProduct(createItemId("credit"), section.groups[0]?.id || "micro"),
            ],
          })
        }
      >
        + Кредит
      </button>
    </SectionFrame>
  );
}
