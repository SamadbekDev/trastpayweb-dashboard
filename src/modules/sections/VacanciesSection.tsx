"use client";

import { useState } from "react";
import {
  useContent,
  useDisplayL,
  emptyL,
  type Vacancy,
  type VacanciesContent,
} from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { FileField, SectionFrame } from "./primitives";

/**
 * /vakansii and «О банке → Вакансии». With no active vacancy the site shows «Сейчас открытых
 * вакансий нет» and the CV form; every active vacancy is a card with its requirements.
 */
export function VacanciesSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const data = content.vacancies;
  const [open, setOpen] = useState<string | null>(null);

  const patch = (p: Partial<VacanciesContent>) =>
    setContent({ ...content, vacancies: { ...data, ...p } });

  const patchItem = (id: string, p: Partial<Vacancy>) =>
    patch({ items: data.items.map((v) => (v.id === id ? { ...v, ...p } : v)) });

  function add() {
    const id = createItemId("vac");
    patch({
      items: [
        {
          id,
          title: emptyL(),
          department: emptyL(),
          location: { ru: "Ташкент", uz: "Toshkent", en: "Tashkent" },
          employment: { ru: "Полная занятость", uz: "To‘liq bandlik", en: "Full-time" },
          description: emptyL(),
          requirements: emptyL(),
          active: true,
        },
        ...data.items,
      ],
    });
    setOpen(id);
  }

  function remove(v: Vacancy) {
    if (!window.confirm(`Удалить вакансию «${d(v.title) || "без названия"}»?`)) return;
    patch({ items: data.items.filter((x) => x.id !== v.id) });
  }

  function move(index: number, delta: -1 | 1) {
    const next = [...data.items];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    patch({ items: next });
  }

  const activeCount = data.items.filter((v) => v.active).length;

  return (
    <SectionFrame title="Вакансии">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <p className="flex-1 text-sm text-slate-500">
          Открыто на сайте: <b>{activeCount}</b> из {data.items.length}. Если открытых нет — сайт
          покажет «Сейчас открытых вакансий нет» и форму для резюме.
        </p>
        <button type="button" className="btn-primary" onClick={add}>
          + Добавить вакансию
        </button>
      </div>

      <div className="mb-6 space-y-2">
        {data.items.map((v, index) => {
          const isOpen = open === v.id;
          return (
            <div
              key={v.id}
              className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
            >
              <div className="flex flex-wrap items-center gap-2 p-3">
                <button
                  type="button"
                  className="min-w-0 flex-1 text-left"
                  onClick={() => setOpen(isOpen ? null : v.id)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={`mr-2 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                      v.active
                        ? "bg-green-50 text-green-700 dark:bg-green-950"
                        : "bg-slate-100 text-slate-500 dark:bg-slate-800"
                    }`}
                  >
                    {v.active ? "Открыта" : "Скрыта"}
                  </span>
                  <span className="text-xs text-slate-400">{d(v.location)}</span>
                  <span className="mt-1 block truncate font-medium">
                    {d(v.title) || "Без названия"}
                  </span>
                </button>
                <button type="button" className="btn-secondary px-2 text-xs" disabled={index === 0} onClick={() => move(index, -1)} aria-label="Выше">
                  ↑
                </button>
                <button
                  type="button"
                  className="btn-secondary px-2 text-xs"
                  disabled={index === data.items.length - 1}
                  onClick={() => move(index, 1)}
                  aria-label="Ниже"
                >
                  ↓
                </button>
                <button type="button" className="btn-secondary text-xs" onClick={() => setOpen(isOpen ? null : v.id)}>
                  {isOpen ? "Свернуть" : "Редактировать"}
                </button>
              </div>

              {isOpen ? (
                <div className="grid gap-4 border-t border-slate-100 p-4 dark:border-slate-800 lg:grid-cols-2">
                  <div className="flex flex-col gap-3">
                    <LocalizedInput label="Должность" value={v.title} onChange={(title) => patchItem(v.id, { title })} />
                    <LocalizedInput label="Подразделение" value={v.department} onChange={(department) => patchItem(v.id, { department })} />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <LocalizedInput label="Город" value={v.location} onChange={(location) => patchItem(v.id, { location })} />
                      <LocalizedInput label="Занятость" value={v.employment} onChange={(employment) => patchItem(v.id, { employment })} />
                    </div>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" checked={v.active} onChange={(e) => patchItem(v.id, { active: e.target.checked })} />
                      Показывать на сайте
                    </label>
                  </div>
                  <div className="flex flex-col gap-3">
                    <LocalizedInput
                      label="Описание и обязанности"
                      multiline
                      rows={5}
                      value={v.description}
                      onChange={(description) => patchItem(v.id, { description })}
                    />
                    <LocalizedInput
                      label="Требования (каждое с новой строки)"
                      multiline
                      rows={5}
                      value={v.requirements}
                      onChange={(requirements) => patchItem(v.id, { requirements })}
                    />
                    <button type="button" className="btn-danger ml-auto" onClick={() => remove(v)}>
                      Удалить
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
        {data.items.length === 0 ? (
          <p className="rounded-xl bg-white p-4 text-sm text-slate-500 ring-1 ring-slate-200">
            Вакансий пока нет — нажмите «Добавить вакансию».
          </p>
        ) : null}
      </div>

      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Страница вакансий</h3>
      <div className="grid gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <LocalizedInput
            label="Текст под заголовком"
            multiline
            value={data.intro}
            onChange={(intro) => patch({ intro })}
          />
          <FileField
            label="Анкета банка (файл для скачивания)"
            value={data.formFile}
            onChange={(formFile) => patch({ formFile })}
          />
          <LocalizedInput
            label="Текст кнопки анкеты"
            value={data.formFileLabel}
            onChange={(formFileLabel) => patch({ formFileLabel })}
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300">Основные критерии отбора</p>
          {data.criteria.map((c, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="flex-1">
                <LocalizedInput
                  value={c}
                  onChange={(next) => patch({ criteria: data.criteria.map((x, j) => (j === i ? next : x)) })}
                />
              </div>
              <button
                type="button"
                className="btn-danger mt-7 text-xs"
                onClick={() => patch({ criteria: data.criteria.filter((_, j) => j !== i) })}
              >
                ✕
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-secondary self-start text-xs"
            onClick={() => patch({ criteria: [...data.criteria, emptyL()] })}
          >
            + Критерий
          </button>
        </div>
      </div>
    </SectionFrame>
  );
}
