"use client";

import { useState } from "react";
import {
  useContent,
  useDisplayL,
  emptyL,
  type LocalizedString,
  type NewsItem,
  type NewsType,
} from "@/modules/content";
import { siteHref } from "@/shared/site-url";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

const TYPES: { id: NewsType; label: string; category: LocalizedString }[] = [
  {
    id: "news",
    label: "Новость",
    category: { ru: "Новости", uz: "Yangiliklar", en: "News" },
  },
  {
    id: "announcement",
    label: "Объявление / тендер",
    category: { ru: "Объявления", uz: "E’lonlar", en: "Announcements" },
  },
  {
    id: "property",
    label: "Продажа имущества",
    category: {
      ru: "Продажа имущества",
      uz: "Sotuvdagi mulklar",
      en: "Property for sale",
    },
  },
];

const typeOf = (id: NewsType) => TYPES.find((x) => x.id === id) ?? TYPES[0];

/** Stored as «dd.mm.yyyy» (what the site expects); the date input works with «yyyy-mm-dd». */
function toInputDate(value: string): string {
  const m = value.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : "";
}
function fromInputDate(value: string): string {
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}.${m[2]}.${m[1]}` : "";
}
function today(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`;
}

const sameL = (a: LocalizedString, b: LocalizedString) =>
  a.ru === b.ru && a.uz === b.uz && a.en === b.en;

/**
 * All news of the site in one list: the home page slider («Новости банка») and the press
 * centre (/press-tsentr) with its filters, plus a page of its own for every item
 * (/press-tsentr/novosti/<id>). Order here = order on the site (newest on top).
 */
export function NewsSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.news;
  const [open, setOpen] = useState<string | null>(null);

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, news: { ...section, ...p } });
  }

  function patchItem(id: string, p: Partial<NewsItem>) {
    patch({
      items: section.items.map((n) => (n.id === id ? { ...n, ...p } : n)),
    });
  }

  function setType(item: NewsItem, type: NewsType) {
    // keep a custom category label; replace the default one of the old type
    const category = sameL(item.category, typeOf(item.type).category)
      ? typeOf(type).category
      : item.category;
    patchItem(item.id, { type, category });
  }

  function move(index: number, delta: -1 | 1) {
    const next = [...section.items];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    patch({ items: next });
  }

  function add() {
    const id = createItemId("n");
    patch({
      items: [
        {
          id,
          type: "news",
          title: emptyL(),
          category: typeOf("news").category,
          date: today(),
          summary: emptyL(),
          body: emptyL(),
          href: "",
          image: "",
          showOnHome: true,
        },
        ...section.items,
      ],
    });
    setOpen(id);
  }

  function remove(item: NewsItem) {
    const name = d(item.title) || "без заголовка";
    if (!window.confirm(`Удалить новость «${name}»?`)) return;
    patch({ items: section.items.filter((n) => n.id !== item.id) });
  }

  const homeCount = section.items.filter((n) => n.showOnHome).length;

  return (
    <SectionFrame title={d(section.title) || "Новости"}>
      <div className="mb-4 grid gap-3 lg:grid-cols-[1fr_auto] lg:items-end">
        <LocalizedInput
          label="Заголовок блока новостей на главной"
          className="field text-xl font-bold"
          value={section.title}
          onChange={(title) => patch({ title })}
        />
        <button type="button" className="btn-primary" onClick={add}>
          + Добавить новость
        </button>
      </div>
      <p className="mb-4 text-xs text-slate-500">
        Всего: {section.items.length} · на главной: {homeCount}. Новости
        показываются на сайте в этом порядке — новые добавляются сверху.
        Пресс-центр: <code>/press-tsentr</code>, страница новости:{" "}
        <code>/press-tsentr/novosti/…</code>
      </p>

      <div className="mb-6 space-y-2">
        {section.items.map((item, index) => {
          const isOpen = open === item.id;
          const page = siteHref(`/press-tsentr/novosti/${item.id}`);
          return (
            <div
              key={item.id}
              className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
            >
              <div className="flex flex-wrap items-center gap-2 p-3">
                <button
                  type="button"
                  className="min-w-0 flex-1 text-left"
                  onClick={() => setOpen(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                >
                  <span className="mr-2 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-500 dark:bg-slate-800">
                    {typeOf(item.type).label}
                  </span>
                  {item.showOnHome ? (
                    <span className="mr-2 inline-block rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-blue-600 dark:bg-blue-950">
                      На главной
                    </span>
                  ) : null}
                  <span className="text-xs text-slate-400">{item.date}</span>
                  <span className="mt-1 block truncate font-medium">
                    {d(item.title) || "Без заголовка"}
                  </span>
                </button>
                <button
                  type="button"
                  className="btn-secondary px-2 text-xs"
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                  aria-label="Выше"
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="btn-secondary px-2 text-xs"
                  disabled={index === section.items.length - 1}
                  onClick={() => move(index, 1)}
                  aria-label="Ниже"
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="btn-secondary text-xs"
                  onClick={() => setOpen(isOpen ? null : item.id)}
                >
                  {isOpen ? "Свернуть" : "Редактировать"}
                </button>
              </div>

              {isOpen ? (
                <div className="grid gap-4 border-t border-slate-100 p-4 dark:border-slate-800 lg:grid-cols-[1.4fr_1fr]">
                  <div className="flex flex-col gap-3">
                    <LocalizedInput
                      label="Заголовок"
                      multiline
                      rows={2}
                      value={item.title}
                      onChange={(title) => patchItem(item.id, { title })}
                    />
                    <LocalizedInput
                      label="Краткое описание (на карточке)"
                      multiline
                      rows={3}
                      value={item.summary}
                      onChange={(summary) => patchItem(item.id, { summary })}
                    />
                    <LocalizedInput
                      label="Полный текст (пустая строка — новый абзац)"
                      multiline
                      rows={10}
                      value={item.body}
                      onChange={(body) => patchItem(item.id, { body })}
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <DynamicField label="Раздел пресс-центра">
                        <select
                          className="field"
                          value={item.type}
                          onChange={(e) =>
                            setType(item, e.target.value as NewsType)
                          }
                        >
                          {TYPES.map((x) => (
                            <option key={x.id} value={x.id}>
                              {x.label}
                            </option>
                          ))}
                        </select>
                      </DynamicField>
                      <DynamicField label="Дата">
                        <input
                          type="date"
                          className="field"
                          value={toInputDate(item.date)}
                          onChange={(e) =>
                            patchItem(item.id, {
                              date: fromInputDate(e.target.value),
                            })
                          }
                        />
                      </DynamicField>
                    </div>
                    <LocalizedInput
                      label="Метка на карточке"
                      value={item.category}
                      onChange={(category) => patchItem(item.id, { category })}
                    />
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={item.showOnHome}
                        onChange={(e) =>
                          patchItem(item.id, { showOnHome: e.target.checked })
                        }
                      />
                      Показывать на главной странице
                    </label>
                    <SectionImage
                      className="h-40"
                      fit="cover"
                      label="Картинка"
                      src={item.image}
                      onChange={(image) => patchItem(item.id, { image })}
                    />
                    <DynamicField label="Внешняя ссылка (необязательно)">
                      <input
                        className="field text-sm"
                        value={item.href || ""}
                        placeholder="Пусто — откроется страница новости на сайте"
                        onChange={(e) =>
                          patchItem(item.id, { href: e.target.value })
                        }
                      />
                    </DynamicField>
                    <div className="flex flex-wrap items-center gap-3">
                      {page ? (
                        <a
                          className="text-xs text-blue-600 underline"
                          href={page}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Открыть на сайте (после публикации)
                        </a>
                      ) : null}
                      <button
                        type="button"
                        className="btn-danger ml-auto"
                        onClick={() => remove(item)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
        {section.items.length === 0 ? (
          <p className="rounded-xl bg-white p-4 text-sm text-slate-500 ring-1 ring-slate-200">
            Новостей пока нет — нажмите «Добавить новость».
          </p>
        ) : null}
      </div>

      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Последний слайд на главной (Telegram)
      </h3>
      <div className="grid gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 lg:grid-cols-2">
        <div className="space-y-3">
          <LocalizedInput
            label="Заголовок промо"
            value={section.promo.title}
            onChange={(title) => patch({ promo: { ...section.promo, title } })}
          />
          <LocalizedInput
            label="Подзаголовок промо"
            multiline
            value={section.promo.subtitle}
            onChange={(subtitle) =>
              patch({ promo: { ...section.promo, subtitle } })
            }
          />
          <LocalizedInput
            label="Текст кнопки"
            value={section.promo.ctaText}
            onChange={(ctaText) =>
              patch({ promo: { ...section.promo, ctaText } })
            }
          />
          <DynamicField label="Ссылка">
            <input
              className="field"
              value={section.promo.href || ""}
              placeholder="https://t.me/…"
              onChange={(e) =>
                patch({ promo: { ...section.promo, href: e.target.value } })
              }
            />
          </DynamicField>
        </div>
        <SectionImage
          className="min-h-[180px]"
          label="Картинка промо"
          src={section.promo.image}
          onChange={(image) => patch({ promo: { ...section.promo, image } })}
        />
      </div>
    </SectionFrame>
  );
}
