"use client";

import { useContent } from "@/modules/content";
import type { CalcModeId, CalculatorMode } from "@/modules/content";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame } from "./primitives";

const MODES: ReadonlyArray<{ id: CalcModeId; title: string; loan: boolean }> = [
  { id: "deposit", title: "Вклады", loan: false },
  { id: "credit", title: "Кредиты", loan: true },
  { id: "auto", title: "Автокредит", loan: true },
  { id: "mortgage", title: "Ипотека", loan: true },
];

type NumKey = Exclude<keyof CalculatorMode, "enabled">;

const COMMON: ReadonlyArray<[NumKey, string]> = [
  ["baseRate", "Ставка, % годовых"],
  ["amountMin", "Сумма от, сум"],
  ["amountMax", "Сумма до, сум"],
  ["amountDefault", "Сумма по умолчанию"],
  ["termMinMonths", "Срок от, мес"],
  ["termMaxMonths", "Срок до, мес"],
  ["termDefaultMonths", "Срок по умолчанию, мес"],
];

const DEPOSIT_EXTRA: ReadonlyArray<[NumKey, string]> = [
  ["topUpBonus", "Пополнение: + к ставке, %"],
  ["partialPenalty", "Частичное снятие: − от ставки, %"],
];

const LOAN_EXTRA: ReadonlyArray<[NumKey, string]> = [
  ["salaryDiscount", "Зарплатный клиент: − от ставки, %"],
  ["pensionerDiscount", "Неработающий пенсионер: − от ставки, %"],
];

/**
 * Home calculator: the numbers of each mode. The tab names, captions and buttons
 * are fixed texts of the site.
 */
export function CalculatorSection() {
  const { content, setContent } = useContent();
  const section = content.calculator;

  function patchMode(id: CalcModeId, next: Partial<CalculatorMode>) {
    setContent({
      ...content,
      calculator: { ...section, [id]: { ...section[id], ...next } },
    });
  }

  return (
    <SectionFrame title="Калькулятор">
      <div className="mb-6">
        <LocalizedInput
          label="Сноска под результатом"
          multiline
          value={section.disclaimer}
          onChange={(disclaimer) =>
            setContent({ ...content, calculator: { ...section, disclaimer } })
          }
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {MODES.map((mode) => {
          const m = section[mode.id];
          const fields = [...COMMON, ...(mode.loan ? LOAN_EXTRA : DEPOSIT_EXTRA)];
          return (
            <div
              key={mode.id}
              className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">{mode.title}</h3>
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={m.enabled}
                    onChange={(e) => patchMode(mode.id, { enabled: e.target.checked })}
                  />
                  Показывать на сайте
                </label>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {fields.map(([key, label]) => (
                  <DynamicField key={key} label={label}>
                    <input
                      type="number"
                      step="any"
                      min={0}
                      className="field text-sm"
                      disabled={!m.enabled}
                      value={m[key] ?? 0}
                      onChange={(e) =>
                        patchMode(mode.id, { [key]: Number(e.target.value) || 0 })
                      }
                    />
                  </DynamicField>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SectionFrame>
  );
}
