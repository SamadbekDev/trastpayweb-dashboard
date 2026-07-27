"use client";

import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { SectionFrame } from "./primitives";

export function CalculatorTabsSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.calculatorTabs;

  return (
    <SectionFrame title={d(section.title)}>
      <LocalizedInput
        label="Section Title"
        className="field text-xl font-bold"
        value={section.title}
        onChange={(title) =>
          setContent({
            ...content,
            calculatorTabs: { ...section, title },
          })
        }
      />
      <div className="mt-4 space-y-3">
        {section.tabs.map((tab) => (
          <div
            key={tab.id}
            className="flex items-start gap-2 rounded-xl bg-white p-3 ring-1 ring-slate-200"
          >
            <div className="min-w-0 flex-1">
              <LocalizedInput
                label="Tab label"
                className="field text-sm"
                value={tab.label}
                onChange={(label) =>
                  setContent({
                    ...content,
                    calculatorTabs: {
                      ...section,
                      tabs: section.tabs.map((t) =>
                        t.id === tab.id ? { ...t, label } : t
                      ),
                    },
                  })
                }
              />
            </div>
            <button
              type="button"
              className="mt-6 shrink-0 text-xs text-red-500"
              onClick={() =>
                setContent({
                  ...content,
                  calculatorTabs: {
                    ...section,
                    tabs: section.tabs.filter((t) => t.id !== tab.id),
                  },
                })
              }
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn-secondary"
          onClick={() =>
            setContent({
              ...content,
              calculatorTabs: {
                ...section,
                tabs: [
                  ...section.tabs,
                  { id: createItemId(), label: fromPlain("Новый таб") },
                ],
              },
            })
          }
        >
          + Таб
        </button>
      </div>
    </SectionFrame>
  );
}
