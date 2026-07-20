"use client";

import { useEffect, useState } from "react";
import { useContent } from "../ContentProvider";
import {
  DynamicField,
  SkeletonImage,
  SkeletonSection,
} from "./SkeletonPrimitives";

function uid() {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ProductTabsSkeleton() {
  const { content, setContent } = useContent();
  const section = content.productTabs;
  const [activeId, setActiveId] = useState<string | undefined>(
    section.tabs[0]?.id
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const activeTab =
    section.tabs.find((t) => t.id === activeId) ?? section.tabs[0];

  // Keep local selection in sync when merged backend content updates.
  useEffect(() => {
    if (!section.tabs.length) return;
    const ids = new Set(section.tabs.map((t) => t.id));
    if (activeId && !ids.has(activeId)) {
      setActiveId(section.tabs[0]?.id);
      setEditingId(null);
      return;
    }
    if (editingId && !ids.has(editingId)) {
      setEditingId(null);
    }
  }, [section.tabs, activeId, editingId]);

  function updateTabs(
    tabs: typeof section.tabs
  ) {
    setContent({ ...content, productTabs: { ...section, tabs } });
  }

  return (
    <SkeletonSection title={section.title}>
      <div className="mb-4">
        <DynamicField label="Section Title">
          <input
            className="field text-xl font-bold"
            value={section.title}
            onChange={(e) =>
              setContent({
                ...content,
                productTabs: { ...section, title: e.target.value },
              })
            }
          />
        </DynamicField>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-semibold uppercase text-brand-blue">
          DYNAMIC: Tab Titles / Category ID
        </span>
        {section.tabs.map((tab) => {
          const isActive = activeTab?.id === tab.id;
          const isEditing = editingId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              onDoubleClick={(e) => {
                e.preventDefault();
                setActiveId(tab.id);
                setEditingId(tab.id);
              }}
              className={`min-w-[7rem] rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              {isEditing ? (
                <input
                  autoFocus
                  className="w-full min-w-[5rem] bg-transparent text-center outline-none"
                  value={tab.label}
                  onClick={(e) => e.stopPropagation()}
                  onDoubleClick={(e) => e.stopPropagation()}
                  onChange={(e) =>
                    updateTabs(
                      section.tabs.map((t) =>
                        t.id === tab.id ? { ...t, label: e.target.value } : t
                      )
                    )
                  }
                  onBlur={() => setEditingId(null)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === "Escape") {
                      setEditingId(null);
                    }
                  }}
                />
              ) : (
                <span className="block pointer-events-none">{tab.label}</span>
              )}
            </button>
          );
        })}
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            const id = uid();
            updateTabs([
              ...section.tabs,
              { id, label: "Новый таб", cards: [] },
            ]);
            setActiveId(id);
            setEditingId(id);
          }}
        >
          + Таб
        </button>
        {activeTab && section.tabs.length > 1 ? (
          <button
            type="button"
            className="btn-danger"
            onClick={() => {
              const tabs = section.tabs.filter((t) => t.id !== activeTab.id);
              updateTabs(tabs);
              setActiveId(tabs[0]?.id);
              setEditingId(null);
            }}
          >
            Удалить таб
          </button>
        ) : null}
      </div>
      {activeTab ? (
        <p className="mb-3 text-xs text-slate-400">
          Клик — выбрать таб. Двойной клик — переименовать.
        </p>
      ) : null}

      {activeTab ? (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {activeTab.cards.map((card, index) => (
              <div
                key={card.id}
                className="flex min-h-[200px] flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
              >
                <DynamicField label={`Card ${index + 1} Title`}>
                  <input
                    className="field text-sm font-semibold"
                    value={card.title}
                    onChange={(e) =>
                      updateTabs(
                        section.tabs.map((t) =>
                          t.id === activeTab.id
                            ? {
                                ...t,
                                cards: t.cards.map((c) =>
                                  c.id === card.id
                                    ? { ...c, title: e.target.value }
                                    : c
                                ),
                              }
                            : t
                        )
                      )
                    }
                  />
                </DynamicField>
                <SkeletonImage
                  className="h-24"
                  label={`Card ${index + 1} Image`}
                  src={card.image}
                  onChange={(image) =>
                    updateTabs(
                      section.tabs.map((t) =>
                        t.id === activeTab.id
                          ? {
                              ...t,
                              cards: t.cards.map((c) =>
                                c.id === card.id ? { ...c, image } : c
                              ),
                            }
                          : t
                      )
                    )
                  }
                />
                <DynamicField label="Feature Description">
                  <input
                    className="field text-xs"
                    value={card.subtitle}
                    onChange={(e) =>
                      updateTabs(
                        section.tabs.map((t) =>
                          t.id === activeTab.id
                            ? {
                                ...t,
                                cards: t.cards.map((c) =>
                                  c.id === card.id
                                    ? { ...c, subtitle: e.target.value }
                                    : c
                                ),
                              }
                            : t
                        )
                      )
                    }
                  />
                </DynamicField>
                <button
                  type="button"
                  className="btn-danger text-xs"
                  onClick={() =>
                    updateTabs(
                      section.tabs.map((t) =>
                        t.id === activeTab.id
                          ? {
                              ...t,
                              cards: t.cards.filter((c) => c.id !== card.id),
                            }
                          : t
                      )
                    )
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
              updateTabs(
                section.tabs.map((t) =>
                  t.id === activeTab.id
                    ? {
                        ...t,
                        cards: [
                          ...t.cards,
                          {
                            id: uid(),
                            title: "Новая карточка",
                            subtitle: "Описание",
                            image: "",
                          },
                        ],
                      }
                    : t
                )
              )
            }
          >
            + Карточка
          </button>
        </>
      ) : null}
    </SkeletonSection>
  );
}
