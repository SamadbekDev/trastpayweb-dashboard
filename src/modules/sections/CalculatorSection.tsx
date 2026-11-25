"use client";

import { useContent, fromPlain } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

export function CalculatorSection() {
  const { content, setContent } = useContent();
  const section = content.calculator;

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, calculator: { ...section, ...p } });
  }

  return (
    <SectionFrame title="Калькулятор">
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <LocalizedInput
          label="Подпись результата"
          value={section.resultLabel}
          onChange={(resultLabel) => patch({ resultLabel })}
        />
        <LocalizedInput
          label="Примечание к результату"
          multiline
          value={section.resultNote}
          onChange={(resultNote) => patch({ resultNote })}
        />
        <LocalizedInput
          label="Подпись суммы"
          value={section.amountLabel}
          onChange={(amountLabel) => patch({ amountLabel })}
        />
        <LocalizedInput
          label="Подпись срока"
          value={section.termLabel}
          onChange={(termLabel) => patch({ termLabel })}
        />
        <LocalizedInput
          label="Текст основной кнопки"
          value={section.primaryCta}
          onChange={(primaryCta) => patch({ primaryCta })}
        />
        <LocalizedInput
          label="Текст второй кнопки"
          value={section.secondaryCta}
          onChange={(secondaryCta) => patch({ secondaryCta })}
        />
        <LocalizedInput
          label="Сноска"
          multiline
          value={section.disclaimer}
          onChange={(disclaimer) => patch({ disclaimer })}
        />
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {(
          [
            ["amountMin", "Amount min"],
            ["amountMax", "Amount max"],
            ["amountDefault", "Amount default"],
            ["termMinMonths", "Term min (months)"],
            ["termMaxMonths", "Term max (months)"],
            ["termDefaultMonths", "Term default"],
          ] as const
        ).map(([key, label]) => (
          <DynamicField key={key} label={label}>
            <input
              type="number"
              className="field"
              value={section[key]}
              onChange={(e) =>
                patch({ [key]: Number(e.target.value) || 0 } as Partial<
                  typeof section
                >)
              }
            />
          </DynamicField>
        ))}
      </div>

      <SectionImage
        className="mb-6 h-40"
        label="Фоновая картинка"
        src={section.backgroundImage}
        onChange={(backgroundImage) => patch({ backgroundImage })}
      />

      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Tabs
      </h3>
      <div className="mb-4 flex flex-wrap gap-2">
        {section.tabs.map((tab) => (
          <div
            key={tab.id}
            className="flex min-w-[160px] flex-col gap-2 rounded-lg bg-white p-2 ring-1 ring-slate-200"
          >
            <LocalizedInput
              label="Вкладка"
              value={tab.label}
              onChange={(label) =>
                patch({
                  tabs: section.tabs.map((t) =>
                    t.id === tab.id ? { ...t, label } : t
                  ),
                })
              }
            />
            <button
              type="button"
              className="btn-danger text-xs"
              onClick={() =>
                patch({
                  tabs: section.tabs.filter((t) => t.id !== tab.id),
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
                  id: createItemId("tab"),
                  label: fromPlain("Новый таб"),
                },
              ],
            })
          }
        >
          + Tab
        </button>
      </div>

      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Toggles
      </h3>
      <div className="space-y-2">
        {section.toggles.map((toggle) => (
          <div
            key={toggle.id}
            className="flex flex-wrap items-end gap-3 rounded-lg bg-white p-3 ring-1 ring-slate-200"
          >
            <div className="min-w-[240px] flex-1">
              <LocalizedInput
                label="Подпись переключателя"
                value={toggle.label}
                onChange={(label) =>
                  patch({
                    toggles: section.toggles.map((t) =>
                      t.id === toggle.id ? { ...t, label } : t
                    ),
                  })
                }
              />
            </div>
            <label className="flex items-center gap-2 pb-2 text-xs text-slate-600">
              <input
                type="checkbox"
                checked={Boolean(toggle.defaultOn)}
                onChange={(e) =>
                  patch({
                    toggles: section.toggles.map((t) =>
                      t.id === toggle.id
                        ? { ...t, defaultOn: e.target.checked }
                        : t
                    ),
                  })
                }
              />
              Default on
            </label>
            <button
              type="button"
              className="btn-danger"
              onClick={() =>
                patch({
                  toggles: section.toggles.filter((t) => t.id !== toggle.id),
                })
              }
            >
              Удалить
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn-secondary"
          onClick={() =>
            patch({
              toggles: [
                ...section.toggles,
                {
                  id: createItemId("tog"),
                  label: fromPlain("Новый переключатель"),
                  defaultOn: false,
                },
              ],
            })
          }
        >
          + Toggle
        </button>
      </div>
    </SectionFrame>
  );
}
