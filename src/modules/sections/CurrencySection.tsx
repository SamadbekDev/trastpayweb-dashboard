"use client";

import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

export function CurrencySection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.currency;

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, currency: { ...section, ...p } });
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
        <LocalizedInput
          label="Текст «Смотреть все»"
          value={section.seeAllText}
          onChange={(seeAllText) => patch({ seeAllText })}
        />
        <LocalizedInput
          label="Подпись «У меня есть»"
          value={section.haveLabel}
          onChange={(haveLabel) => patch({ haveLabel })}
        />
        <LocalizedInput
          label="Подпись «Хочу получить»"
          value={section.wantLabel}
          onChange={(wantLabel) => patch({ wantLabel })}
        />
        <LocalizedInput
          label="Подпись суммы"
          value={section.amountLabel}
          onChange={(amountLabel) => patch({ amountLabel })}
        />
        <LocalizedInput
          label="Подпись валюты"
          value={section.currencyLabel}
          onChange={(currencyLabel) => patch({ currencyLabel })}
        />
        <DynamicField label="Ссылка «Смотреть все»">
          <input
            className="field"
            value={section.seeAllHref || ""}
            onChange={(e) => patch({ seeAllHref: e.target.value })}
          />
        </DynamicField>
        <div className="grid grid-cols-2 gap-2">
          <DynamicField label="Валюта «откуда» по умолчанию">
            <input
              className="field"
              value={section.defaultFrom}
              onChange={(e) => patch({ defaultFrom: e.target.value })}
            />
          </DynamicField>
          <DynamicField label="Валюта «куда» по умолчанию">
            <input
              className="field"
              value={section.defaultTo}
              onChange={(e) => patch({ defaultTo: e.target.value })}
            />
          </DynamicField>
        </div>
      </div>

      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Курсы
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
                onChange={(flag) =>
                  patch({
                    rates: section.rates.map((r) =>
                      r.id === row.id ? { ...r, flag } : r
                    ),
                  })
                }
              />
              <div className="grid flex-1 gap-2 sm:grid-cols-2">
                <DynamicField label="Код">
                  <input
                    className="field text-sm"
                    value={row.code}
                    onChange={(e) =>
                      patch({
                        rates: section.rates.map((r) =>
                          r.id === row.id ? { ...r, code: e.target.value } : r
                        ),
                      })
                    }
                  />
                </DynamicField>
                <DynamicField label="Ставка">
                  <input
                    type="number"
                    step="any"
                    className="field text-sm"
                    value={row.rate}
                    onChange={(e) =>
                      patch({
                        rates: section.rates.map((r) =>
                          r.id === row.id
                            ? { ...r, rate: Number(e.target.value) || 0 }
                            : r
                        ),
                      })
                    }
                  />
                </DynamicField>
              </div>
            </div>
            <LocalizedInput
              label="Название"
              value={row.name}
              onChange={(name) =>
                patch({
                  rates: section.rates.map((r) =>
                    r.id === row.id ? { ...r, name } : r
                  ),
                })
              }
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
                code: "USD",
                name: fromPlain("ДОЛЛАР · USD"),
                rate: 0,
                flag: "",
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
