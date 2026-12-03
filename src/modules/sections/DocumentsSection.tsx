"use client";

import { useState } from "react";
import {
  useContent,
  useDisplayL,
  emptyL,
  type DocumentCategory,
  type DocumentLink,
  type DocumentsContent,
  type OpenDataSet,
} from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import {
  DynamicField,
  FileField,
  SectionFrame,
  SectionTabs,
} from "./primitives";

type DocsTab = "categories" | "blanks";

/**
 * /dokumenty: groups of regulatory documents (each with an optional PDF/Word file or link)
 * and the open data sets; /blanki: groups of application and contract forms (same editor).
 * A document without a file is shown as plain text.
 */
export function DocumentsSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const data = { ...content.documents, blanks: content.documents.blanks ?? [] };
  const [tab, setTab] = useState<DocsTab>("categories");
  const groups = data[tab];

  const patch = (p: Partial<DocumentsContent>) =>
    setContent({ ...content, documents: { ...data, ...p } });

  const setGroups = (next: DocumentCategory[]) => patch({ [tab]: next });

  const patchCategory = (id: string, p: Partial<DocumentCategory>) =>
    setGroups(groups.map((c) => (c.id === id ? { ...c, ...p } : c)));

  const patchDoc = (
    cat: DocumentCategory,
    id: string,
    p: Partial<DocumentLink>,
  ) =>
    patchCategory(cat.id, {
      items: cat.items.map((x) => (x.id === id ? { ...x, ...p } : x)),
    });

  const patchSet = (id: string, p: Partial<OpenDataSet>) =>
    patch({
      openData: data.openData.map((s) => (s.id === id ? { ...s, ...p } : s)),
    });

  function moveIn<T>(list: T[], index: number, delta: -1 | 1): T[] {
    const next = [...list];
    const target = index + delta;
    if (target < 0 || target >= next.length) return list;
    [next[index], next[target]] = [next[target], next[index]];
    return next;
  }

  const confirmRemove = (what: string) =>
    window.confirm(`Удалить «${what || "без названия"}»?`);

  return (
    <SectionFrame title="Документы и бланки">
      <SectionTabs<DocsTab>
        tabs={[
          { id: "categories", label: "Документы (/dokumenty)" },
          { id: "blanks", label: "Бланки и договоры (/blanki)" },
        ]}
        active={tab}
        onChange={setTab}
      />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <p className="flex-1 text-sm text-slate-500">
          Каждая группа — отдельная карточка на странице{" "}
          <code>{tab === "blanks" ? "/blanki" : "/dokumenty"}</code>. Документ
          без файла и ссылки показывается простым текстом.
        </p>
        <button
          type="button"
          className="btn-primary"
          onClick={() =>
            setGroups([
              ...groups,
              {
                id: createItemId(tab === "blanks" ? "blank" : "cat"),
                title: emptyL(),
                items: [],
              },
            ])
          }
        >
          + Группа документов
        </button>
      </div>

      <div className="mb-8 space-y-4">
        {groups.map((cat, ci) => (
          <div
            key={cat.id}
            className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
          >
            <div className="mb-3 flex flex-wrap items-end gap-2">
              <div className="min-w-[240px] flex-1">
                <LocalizedInput
                  label={`Группа ${ci + 1}`}
                  className="field font-semibold"
                  value={cat.title}
                  onChange={(title) => patchCategory(cat.id, { title })}
                />
              </div>
              <button
                type="button"
                className="btn-secondary px-2 text-xs"
                disabled={ci === 0}
                onClick={() => setGroups(moveIn(groups, ci, -1))}
                aria-label="Выше"
              >
                ↑
              </button>
              <button
                type="button"
                className="btn-secondary px-2 text-xs"
                disabled={ci === groups.length - 1}
                onClick={() => setGroups(moveIn(groups, ci, 1))}
                aria-label="Ниже"
              >
                ↓
              </button>
              <button
                type="button"
                className="btn-danger text-xs"
                onClick={() =>
                  confirmRemove(d(cat.title)) &&
                  setGroups(groups.filter((c) => c.id !== cat.id))
                }
              >
                Удалить группу
              </button>
            </div>

            <div className="space-y-3">
              {cat.items.map((doc, di) => (
                <div
                  key={doc.id}
                  className="grid gap-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60 lg:grid-cols-[1.2fr_1fr_auto]"
                >
                  <LocalizedInput
                    label="Название документа"
                    value={doc.title}
                    onChange={(title) => patchDoc(cat, doc.id, { title })}
                  />
                  <FileField
                    label="Файл или ссылка"
                    value={doc.href}
                    onChange={(href) => patchDoc(cat, doc.id, { href })}
                  />
                  <div className="flex items-start gap-1 pt-6">
                    <button
                      type="button"
                      className="btn-secondary px-2 text-xs"
                      disabled={di === 0}
                      onClick={() =>
                        patchCategory(cat.id, {
                          items: moveIn(cat.items, di, -1),
                        })
                      }
                      aria-label="Выше"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="btn-secondary px-2 text-xs"
                      disabled={di === cat.items.length - 1}
                      onClick={() =>
                        patchCategory(cat.id, {
                          items: moveIn(cat.items, di, 1),
                        })
                      }
                      aria-label="Ниже"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="btn-danger text-xs"
                      onClick={() =>
                        confirmRemove(d(doc.title)) &&
                        patchCategory(cat.id, {
                          items: cat.items.filter((x) => x.id !== doc.id),
                        })
                      }
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="btn-secondary text-xs"
                onClick={() =>
                  patchCategory(cat.id, {
                    items: [
                      ...cat.items,
                      { id: createItemId("doc"), title: emptyL(), href: "" },
                    ],
                  })
                }
              >
                + Документ
              </button>
            </div>
          </div>
        ))}
      </div>

      {tab === "categories" ? (
        <>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Открытые данные (Ochiq ma’lumotlar)
          </h3>
          <div className="space-y-3">
            {data.openData.map((set, si) => (
              <div
                key={set.id}
                className="grid gap-3 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700 lg:grid-cols-[1.2fr_140px_1fr_auto]"
              >
                <LocalizedInput
                  label="Набор данных"
                  value={set.title}
                  onChange={(title) => patchSet(set.id, { title })}
                />
                <DynamicField label="Форматы">
                  <input
                    className="field text-sm"
                    value={set.formats}
                    placeholder="XML / CSV"
                    onChange={(e) =>
                      patchSet(set.id, { formats: e.target.value })
                    }
                  />
                </DynamicField>
                <FileField
                  label="Файл или ссылка"
                  value={set.href}
                  onChange={(href) => patchSet(set.id, { href })}
                />
                <div className="flex items-start gap-1 pt-6">
                  <button
                    type="button"
                    className="btn-secondary px-2 text-xs"
                    disabled={si === 0}
                    onClick={() =>
                      patch({ openData: moveIn(data.openData, si, -1) })
                    }
                    aria-label="Выше"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="btn-secondary px-2 text-xs"
                    disabled={si === data.openData.length - 1}
                    onClick={() =>
                      patch({ openData: moveIn(data.openData, si, 1) })
                    }
                    aria-label="Ниже"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="btn-danger text-xs"
                    onClick={() =>
                      confirmRemove(d(set.title)) &&
                      patch({
                        openData: data.openData.filter((s) => s.id !== set.id),
                      })
                    }
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn-secondary text-xs"
              onClick={() =>
                patch({
                  openData: [
                    ...data.openData,
                    {
                      id: createItemId("od"),
                      title: emptyL(),
                      formats: "XML / CSV",
                      href: "",
                    },
                  ],
                })
              }
            >
              + Набор данных
            </button>
          </div>
        </>
      ) : null}
    </SectionFrame>
  );
}
