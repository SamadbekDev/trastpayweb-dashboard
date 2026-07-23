"use client";

import { useEffect, useState, type DragEvent } from "react";
import { useContent } from "@/modules/content";
import { createItemId } from "./createItemId";
import {
  DynamicField,
  SectionImage,
  SectionFrame,
} from "./primitives";

function swapCards<T>(cards: T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= cards.length ||
    toIndex >= cards.length
  ) {
    return cards;
  }
  const next = [...cards];
  [next[fromIndex], next[toIndex]] = [next[toIndex], next[fromIndex]];
  return next;
}

function GripIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <circle cx="9" cy="6" r="1.5" />
      <circle cx="15" cy="6" r="1.5" />
      <circle cx="9" cy="12" r="1.5" />
      <circle cx="15" cy="12" r="1.5" />
      <circle cx="9" cy="18" r="1.5" />
      <circle cx="15" cy="18" r="1.5" />
    </svg>
  );
}

export function ProductTabsSection() {
  const { content, setContent } = useContent();
  const section = content.productTabs;
  const [activeId, setActiveId] = useState<string | undefined>(
    section.tabs[0]?.id
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);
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

  function updateTabs(tabs: typeof section.tabs) {
    setContent({ ...content, productTabs: { ...section, tabs } });
  }

  function moveCard(fromIndex: number, toIndex: number) {
    if (!activeTab) return;
    updateTabs(
      section.tabs.map((t) =>
        t.id === activeTab.id
          ? { ...t, cards: swapCards(t.cards, fromIndex, toIndex) }
          : t
      )
    );
  }

  function onCardDragStart(e: DragEvent, index: number) {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(index));
    setDragIndex(index);
  }

  function onCardDragOver(e: DragEvent, index: number) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dropTargetIndex !== index) setDropTargetIndex(index);
  }

  function onCardDrop(e: DragEvent, toIndex: number) {
    e.preventDefault();
    const raw = e.dataTransfer.getData("text/plain");
    const fromIndex = Number.parseInt(raw, 10);
    if (!Number.isNaN(fromIndex)) {
      moveCard(fromIndex, toIndex);
    }
    setDragIndex(null);
    setDropTargetIndex(null);
  }

  function onCardDragEnd() {
    setDragIndex(null);
    setDropTargetIndex(null);
  }

  return (
    <SectionFrame title={section.title}>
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
            const id = createItemId();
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
          Клик — выбрать таб. Двойной клик — переименовать. Перетащите карточку
          за ⋮⋮ на другую, чтобы поменять их местами.
        </p>
      ) : null}

      {activeTab ? (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {activeTab.cards.map((card, index) => {
              const isDragging = dragIndex === index;
              const isDropTarget =
                dropTargetIndex === index &&
                dragIndex !== null &&
                dragIndex !== index;

              return (
                <div
                  key={card.id}
                  onDragOver={(e) => onCardDragOver(e, index)}
                  onDrop={(e) => onCardDrop(e, index)}
                  onDragLeave={() => {
                    if (dropTargetIndex === index) setDropTargetIndex(null);
                  }}
                  className={`flex min-h-[200px] flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 transition ${
                    isDropTarget
                      ? "ring-2 ring-brand-blue"
                      : "ring-slate-200"
                  } ${isDragging ? "opacity-50" : ""}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      draggable
                      onDragStart={(e) => onCardDragStart(e, index)}
                      onDragEnd={onCardDragEnd}
                      className="flex h-7 w-7 cursor-grab items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 active:cursor-grabbing"
                      aria-label="Перетащить карточку"
                      title="Перетащить"
                    >
                      <GripIcon />
                    </button>
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      Card {index + 1}
                    </span>
                  </div>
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
                  <SectionImage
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
              );
            })}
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
                            id: createItemId(),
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
    </SectionFrame>
  );
}
