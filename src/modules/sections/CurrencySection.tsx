"use client";

import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import type { CurrencyRate } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

const RATE_FIELDS = [
  ["buy", "Покупка (банк покупает)"],
  ["sell", "Продажа (банк продаёт)"],
  ["cbu", "Курс ЦБ"],
] as const;

/** «02.12.2026 · 09:00» */
function nowStamp(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} · ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** Rates of the home widget and of the /valyuta page (one table). */
export function CurrencySection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.currency;

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, currency: { ...section, ...p } });
  }

  function updateRate(id: string, next: Partial<CurrencyRate>) {
    patch({
      rates: section.rates.map((r) => (r.id === id ? { ...r, ...next } : r)),
    });
  }

  return (
    <SectionFrame title={d(section.title) || "Курс валют"}>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <LocalizedInput
          label="Заголовок"
          className="field text-xl font-bold"
          value={section.title}
          onChange={(title) => patch({ title })}
        />
        <DynamicField label="Дата и время курсов">
          <div className="flex gap-2">
            <input
              className="field"
              value={section.updatedAt}
              placeholder="19.11.2026 · 09:00"
              onChange={(e) => patch({ updatedAt: e.target.value })}
            />
            <button
              type="button"
              className="btn-secondary shrink-0"
              onClick={() => patch({ updatedAt: nowStamp() })}
            >
              Сейчас
            </button>
          </div>
        </DynamicField>
      </div>

      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Курсы (сум за 1 единицу валюты)
      </h3>
      <div className="grid gap-3 md:grid-cols-2">
        {section.rates.map((row) => (
          <div
            key={row.id}
            className="flex flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
          >
            <div className="flex gap-3">
              <SectionImage
                className="h-12 w-12 shrink-0"
                label="Флаг"
                src={row.flag}
                onChange={(flag) => updateRate(row.id, { flag })}
              />
              <DynamicField label="Код">
                <input
                  className="field text-sm uppercase"
                  value={row.code}
                  maxLength={3}
                  onChange={(e) =>
                    updateRate(row.id, { code: e.target.value.toUpperCase() })
                  }
                />
              </DynamicField>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {RATE_FIELDS.map(([key, label]) => (
                <DynamicField key={key} label={label}>
                  <input
                    type="number"
                    step="any"
                    min={0}
                    className="field text-sm"
                    value={row[key]}
                    onChange={(e) =>
                      updateRate(row.id, { [key]: Number(e.target.value) || 0 })
                    }
                  />
                </DynamicField>
              ))}
            </div>
            <LocalizedInput
              label="Название"
              value={row.name}
              onChange={(name) => updateRate(row.id, { name })}
            />
            <button
              type="button"
              className="btn-danger"
              onClick={() =>
                patch({
                  rates: section.rates.filter((r) => r.id !== row.id),
                })
              }
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="btn-secondary mt-3"
        onClick={() =>
          patch({
            rates: [
              ...section.rates,
              {
                id: createItemId("fx"),
                code: "",
                name: fromPlain(""),
                flag: "",
                buy: 0,
                sell: 0,
                cbu: 0,
              },
            ],
          })
        }
      >
        + Валюта
      </button>
    </SectionFrame>
  );
}
