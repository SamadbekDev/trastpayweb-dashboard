"use client";

import { useState } from "react";
import { useContent } from "../ContentProvider";
import { TabManager } from "../ui/TabManager";
import { CardListEditor } from "../ui/CardListEditor";

function uid() {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ProductTabsEditor() {
  const { content, setContent } = useContent();
  const section = content.productTabs;
  const [activeId, setActiveId] = useState(section.tabs[0]?.id);

  const activeTab = section.tabs.find((t) => t.id === activeId) ?? section.tabs[0];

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
              productTabs: { ...section, title: e.target.value },
            })
          }
        />
      </div>
      <TabManager
        items={section.tabs.map((t) => ({ id: t.id, label: t.label }))}
        activeId={activeTab?.id}
        onSelect={setActiveId}
        onChangeLabel={(id, label) =>
          setContent({
            ...content,
            productTabs: {
              ...section,
              tabs: section.tabs.map((t) =>
                t.id === id ? { ...t, label } : t
              ),
            },
          })
        }
        onAdd={() => {
          const id = uid();
          setContent({
            ...content,
            productTabs: {
              ...section,
              tabs: [
                ...section.tabs,
                { id, label: "Новый таб", cards: [] },
              ],
            },
          });
          setActiveId(id);
        }}
        onRemove={(id) => {
          const tabs = section.tabs.filter((t) => t.id !== id);
          setContent({
            ...content,
            productTabs: { ...section, tabs },
          });
          if (activeId === id) setActiveId(tabs[0]?.id);
        }}
      />
      {activeTab ? (
        <CardListEditor
          items={activeTab.cards.map((c) => ({
            id: c.id,
            title: c.title,
            subtitle: c.subtitle,
            image: c.image,
          }))}
          onChange={(items) =>
            setContent({
              ...content,
              productTabs: {
                ...section,
                tabs: section.tabs.map((t) =>
                  t.id === activeTab.id
                    ? {
                        ...t,
                        cards: items.map((i) => ({
                          id: i.id,
                          title: i.title,
                          subtitle: i.subtitle ?? "",
                          image: i.image ?? "",
                        })),
                      }
                    : t
                ),
              },
            })
          }
        />
      ) : null}
    </div>
  );
}
