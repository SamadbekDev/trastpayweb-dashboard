"use client";

import { useContent } from "@/modules/content";
import { createItemId } from "./createItemId";
import { DynamicField, SectionFrame } from "./primitives";

export function CalculatorTabsSection() {
  const { content, setContent } = useContent();
  const section = content.calculatorTabs;

  return (
    <SectionFrame title={section.title}>
      <DynamicField label="Section Title">
        <input
          className="field text-xl font-bold"
          value={section.title}
          onChange={(e) =>
            setContent({
              ...content,
              calculatorTabs: { ...section, title: e.target.value },
            })
          }
        />
      </DynamicField>
      <div className="mt-4 flex flex-wrap gap-2">
        {section.tabs.map((tab) => (
          <div
            key={tab.id}
            className="flex items-center gap-2 rounded-full bg-white px-3 py-2 ring-1 ring-slate-200"
          >
            <input
              className="bg-transparent text-sm outline-none"
              value={tab.label}
              onChange={(e) =>
                setContent({
                  ...content,
                  calculatorTabs: {
                    ...section,
                    tabs: section.tabs.map((t) =>
                      t.id === tab.id ? { ...t, label: e.target.value } : t
                    ),
                  },
                })
              }
            />
            <button
              type="button"
              className="text-xs text-red-500"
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
                  { id: createItemId(), label: "Новый таб" },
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
