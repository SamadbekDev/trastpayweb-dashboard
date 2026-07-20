"use client";

import { useContent } from "../ContentProvider";
import { TabManager } from "../ui/TabManager";

function uid() {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function CalculatorTabsEditor() {
  const { content, setContent } = useContent();
  const section = content.calculatorTabs;

  return (
    <div className="space-y-6">
      <div>
        <label className="label">Заголовок секции</label>
        <input
          className="field"
          value={section.title}
          onChange={(e) =>
            setContent({
              ...content,
              calculatorTabs: { ...section, title: e.target.value },
            })
          }
        />
      </div>
      <TabManager
        items={section.tabs}
        onChangeLabel={(id, label) =>
          setContent({
            ...content,
            calculatorTabs: {
              ...section,
              tabs: section.tabs.map((t) =>
                t.id === id ? { ...t, label } : t
              ),
            },
          })
        }
        onAdd={() =>
          setContent({
            ...content,
            calculatorTabs: {
              ...section,
              tabs: [...section.tabs, { id: uid(), label: "Новый таб" }],
            },
          })
        }
        onRemove={(id) =>
          setContent({
            ...content,
            calculatorTabs: {
              ...section,
              tabs: section.tabs.filter((t) => t.id !== id),
            },
          })
        }
      />
    </div>
  );
}
