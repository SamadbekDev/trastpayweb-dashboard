"use client";

import { useState } from "react";
import { useContent } from "@/modules/content";
import {
  createDefaultTransfers,
  type TransferSystemFilter,
  type TransferSystemItem,
  type TransfersContent,
} from "@/modules/content/defaultTransfers";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionImage, SectionTabs } from "./primitives";

type TabId = "hero" | "howto" | "systems" | "tariffs" | "faq";

const TABS: ReadonlyArray<{ id: TabId; label: string }> = [
  { id: "hero", label: "Hero и условия" },
  { id: "howto", label: "Преимущества и шаги" },
  { id: "systems", label: "Системы переводов" },
  { id: "tariffs", label: "Таблица тарифов" },
  { id: "faq", label: "FAQ и приложение" },
];

function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <DynamicField label={label}>
      <input
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </DynamicField>
  );
}

export function TransfersSection() {
  const { content, setContent } = useContent();
  const [tab, setTab] = useState<TabId>("hero");

  const defaults = createDefaultTransfers();
  const raw = (content.transfers ?? {}) as Partial<TransfersContent>;
  const data: TransfersContent = {
    ...defaults,
    ...raw,
    hero: { ...defaults.hero, ...(raw.hero ?? {}) },
    conditions: { ...defaults.conditions, ...(raw.conditions ?? {}) },
    benefits: { ...defaults.benefits, ...(raw.benefits ?? {}) },
    howToSend: { ...defaults.howToSend, ...(raw.howToSend ?? {}) },
    tariffs: { ...defaults.tariffs, ...(raw.tariffs ?? {}) },
    faq: { ...defaults.faq, ...(raw.faq ?? {}) },
    appBanner: { ...defaults.appBanner, ...(raw.appBanner ?? {}) },
  };

  const setTransfers = (next: TransfersContent) => {
    setContent({ ...content, transfers: next });
  };

  const toggleFilter = (
    system: TransferSystemItem,
    f: TransferSystemFilter
  ): TransferSystemFilter[] => {
    const current = system.filter || ["all"];
    if (f === "all") return current.includes("all") ? current : ["all", ...current];
    const has = current.includes(f);
    const next = has ? current.filter((x) => x !== f) : [...current, f];
    return next.includes("all") ? next : ["all", ...next];
  };

  return (
    <SectionFrame title="Международные переводы (/perevody)">
      <SectionTabs tabs={TABS} active={tab} onChange={setTab} />

      {tab === "hero" && (
        <div className="space-y-6">
          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <h3 className="mb-3 text-sm font-semibold text-slate-800">
              Hero-блок и баннер
            </h3>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="grid gap-3">
                <LocalizedInput
                  label="Заголовок"
                  value={data.hero.title}
                  onChange={(title) =>
                    setTransfers({ ...data, hero: { ...data.hero, title } })
                  }
                />
                <LocalizedInput
                  label="Подзаголовок"
                  multiline
                  rows={3}
                  value={data.hero.subtitle}
                  onChange={(subtitle) =>
                    setTransfers({ ...data, hero: { ...data.hero, subtitle } })
                  }
                />
                <LocalizedInput
                  label="Текст кнопки"
                  value={data.hero.cta}
                  onChange={(cta) =>
                    setTransfers({ ...data, hero: { ...data.hero, cta } })
                  }
                />
                <TextField
                  label="Ссылка кнопки"
                  value={data.hero.ctaHref}
                  onChange={(ctaHref) =>
                    setTransfers({ ...data, hero: { ...data.hero, ctaHref } })
                  }
                />
              </div>
              <div>
                <SectionImage
                  label="Картинка Hero (самолёт с монетой)"
                  src={data.hero.visualImage}
                  fit="cover"
                  className="h-56 w-full"
                  onChange={(visualImage) =>
                    setTransfers({
                      ...data,
                      hero: { ...data.hero, visualImage },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">
                Условия переводов (4 карточки)
              </h3>
              <button
                type="button"
                onClick={() =>
                  setTransfers({
                    ...data,
                    conditions: {
                      ...data.conditions,
                      facts: [
                        ...data.conditions.facts,
                        {
                          id: createItemId("fact"),
                          value: { ru: "Новое значение", uz: "", en: "" },
                          label: { ru: "Описание", uz: "", en: "" },
                        },
                      ],
                    },
                  })
                }
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200"
              >
                + Добавить факт
              </button>
            </div>
            <div className="mb-4">
              <LocalizedInput
                label="Заголовок блока условий"
                value={data.conditions.title}
                onChange={(title) =>
                  setTransfers({
                    ...data,
                    conditions: { ...data.conditions, title },
                  })
                }
              />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {data.conditions.facts.map((fact, idx) => (
                <div
                  key={fact.id || idx}
                  className="rounded-lg border border-slate-200 p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Факт #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setTransfers({
                          ...data,
                          conditions: {
                            ...data.conditions,
                            facts: data.conditions.facts.filter(
                              (_, i) => i !== idx
                            ),
                          },
                        })
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Удалить
                    </button>
                  </div>
                  <div className="grid gap-2">
                    <LocalizedInput
                      label="Значение"
                      value={fact.value}
                      onChange={(value) =>
                        setTransfers({
                          ...data,
                          conditions: {
                            ...data.conditions,
                            facts: data.conditions.facts.map((f, i) =>
                              i === idx ? { ...f, value } : f
                            ),
                          },
                        })
                      }
                    />
                    <LocalizedInput
                      label="Подпись"
                      value={fact.label}
                      onChange={(label) =>
                        setTransfers({
                          ...data,
                          conditions: {
                            ...data.conditions,
                            facts: data.conditions.facts.map((f, i) =>
                              i === idx ? { ...f, label } : f
                            ),
                          },
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "howto" && (
        <div className="space-y-6">
          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">
                Преимущества и примечание
              </h3>
              <button
                type="button"
                onClick={() =>
                  setTransfers({
                    ...data,
                    benefits: {
                      ...data.benefits,
                      items: [
                        ...data.benefits.items,
                        {
                          id: createItemId("benefit"),
                          title: { ru: "Новое преимущество", uz: "", en: "" },
                          text: { ru: "Описание", uz: "", en: "" },
                        },
                      ],
                    },
                  })
                }
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200"
              >
                + Добавить преимущество
              </button>
            </div>
            <div className="mb-4 grid gap-3">
              <LocalizedInput
                label="Заголовок блока преимуществ"
                value={data.benefits.title}
                onChange={(title) =>
                  setTransfers({
                    ...data,
                    benefits: { ...data.benefits, title },
                  })
                }
              />
              <LocalizedInput
                label="Синяя плашка с примечанием"
                multiline
                rows={2}
                value={data.note}
                onChange={(note) => setTransfers({ ...data, note })}
              />
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {data.benefits.items.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="rounded-lg border border-slate-200 p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Карточка #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setTransfers({
                          ...data,
                          benefits: {
                            ...data.benefits,
                            items: data.benefits.items.filter(
                              (_, i) => i !== idx
                            ),
                          },
                        })
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Удалить
                    </button>
                  </div>
                  <div className="grid gap-2">
                    <LocalizedInput
                      label="Заголовок"
                      value={item.title}
                      onChange={(title) =>
                        setTransfers({
                          ...data,
                          benefits: {
                            ...data.benefits,
                            items: data.benefits.items.map((b, i) =>
                              i === idx ? { ...b, title } : b
                            ),
                          },
                        })
                      }
                    />
                    <LocalizedInput
                      label="Текст"
                      multiline
                      rows={2}
                      value={item.text}
                      onChange={(text) =>
                        setTransfers({
                          ...data,
                          benefits: {
                            ...data.benefits,
                            items: data.benefits.items.map((b, i) =>
                              i === idx ? { ...b, text } : b
                            ),
                          },
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <h3 className="mb-3 text-sm font-semibold text-slate-800">
              Блок «Как отправить перевод»
            </h3>
            <div className="mb-4 grid gap-4 lg:grid-cols-2">
              <div className="grid gap-3">
                <LocalizedInput
                  label="Заголовок"
                  value={data.howToSend.title}
                  onChange={(title) =>
                    setTransfers({
                      ...data,
                      howToSend: { ...data.howToSend, title },
                    })
                  }
                />
                <LocalizedInput
                  label="Подзаголовок"
                  value={data.howToSend.subtitle}
                  onChange={(subtitle) =>
                    setTransfers({
                      ...data,
                      howToSend: { ...data.howToSend, subtitle },
                    })
                  }
                />
                <LocalizedInput
                  label="Текст кнопки"
                  value={data.howToSend.cta}
                  onChange={(cta) =>
                    setTransfers({
                      ...data,
                      howToSend: { ...data.howToSend, cta },
                    })
                  }
                />
                <TextField
                  label="Ссылка кнопки"
                  value={data.howToSend.ctaHref}
                  onChange={(ctaHref) =>
                    setTransfers({
                      ...data,
                      howToSend: { ...data.howToSend, ctaHref },
                    })
                  }
                />
              </div>
              <div>
                <SectionImage
                  label="Картинка справа (глобус, карты и монеты)"
                  src={data.howToSend.image}
                  fit="contain"
                  className="h-56 w-full"
                  onChange={(image) =>
                    setTransfers({
                      ...data,
                      howToSend: { ...data.howToSend, image },
                    })
                  }
                />
              </div>
            </div>

            <div className="mb-2 flex items-center justify-between">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Шаги
              </h4>
              <button
                type="button"
                onClick={() =>
                  setTransfers({
                    ...data,
                    howToSend: {
                      ...data.howToSend,
                      steps: [
                        ...data.howToSend.steps,
                        {
                          id: createItemId("step"),
                          number: String(data.howToSend.steps.length + 1),
                          title: { ru: "Новый шаг", uz: "", en: "" },
                          text: { ru: "Описание шага", uz: "", en: "" },
                          link: { ru: "Подробнее", uz: "", en: "" },
                          href: "#systems",
                        },
                      ],
                    },
                  })
                }
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200"
              >
                + Добавить шаг
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {data.howToSend.steps.map((step, idx) => (
                <div
                  key={step.id || idx}
                  className="rounded-lg border border-slate-200 p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Шаг {step.number}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setTransfers({
                          ...data,
                          howToSend: {
                            ...data.howToSend,
                            steps: data.howToSend.steps.filter(
                              (_, i) => i !== idx
                            ),
                          },
                        })
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Удалить
                    </button>
                  </div>
                  <div className="grid gap-2">
                    <TextField
                      label="Номер"
                      value={step.number}
                      onChange={(number) =>
                        setTransfers({
                          ...data,
                          howToSend: {
                            ...data.howToSend,
                            steps: data.howToSend.steps.map((s, i) =>
                              i === idx ? { ...s, number } : s
                            ),
                          },
                        })
                      }
                    />
                    <LocalizedInput
                      label="Заголовок"
                      value={step.title}
                      onChange={(title) =>
                        setTransfers({
                          ...data,
                          howToSend: {
                            ...data.howToSend,
                            steps: data.howToSend.steps.map((s, i) =>
                              i === idx ? { ...s, title } : s
                            ),
                          },
                        })
                      }
                    />
                    <LocalizedInput
                      label="Описание"
                      value={step.text}
                      onChange={(text) =>
                        setTransfers({
                          ...data,
                          howToSend: {
                            ...data.howToSend,
                            steps: data.howToSend.steps.map((s, i) =>
                              i === idx ? { ...s, text } : s
                            ),
                          },
                        })
                      }
                    />
                    <LocalizedInput
                      label="Текст ссылки"
                      value={step.link}
                      onChange={(link) =>
                        setTransfers({
                          ...data,
                          howToSend: {
                            ...data.howToSend,
                            steps: data.howToSend.steps.map((s, i) =>
                              i === idx ? { ...s, link } : s
                            ),
                          },
                        })
                      }
                    />
                    <TextField
                      label="URL ссылки"
                      value={step.href}
                      onChange={(href) =>
                        setTransfers({
                          ...data,
                          howToSend: {
                            ...data.howToSend,
                            steps: data.howToSend.steps.map((s, i) =>
                              i === idx ? { ...s, href } : s
                            ),
                          },
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "systems" && (
        <div className="space-y-4">
          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">
                Системы переводов
              </h3>
              <button
                type="button"
                onClick={() =>
                  setTransfers({
                    ...data,
                    systems: [
                      ...data.systems,
                      {
                        id: createItemId("sys"),
                        name: "Новая система",
                        initials: "NS",
                        logoBg: "#1F3F8F",
                        logoColor: "#FFFFFF",
                        tag: { ru: "Весь мир", uz: "Butun dunyo", en: "World" },
                        tagTone: "muted",
                        filter: ["all", "world"],
                        speed: { ru: "1–2 минуты", uz: "1–2 daqiqa", en: "1–2 min" },
                        currency: { ru: "USD", uz: "USD", en: "USD" },
                        geography: { ru: "200+ стран", uz: "200+ mamlakat", en: "200+ countries" },
                        commission: { ru: "от 1%", uz: "1% dan", en: "from 1%" },
                        href: "#tariffs",
                      },
                    ],
                  })
                }
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200"
              >
                + Добавить систему
              </button>
            </div>
            <div className="mb-4 grid gap-3 md:grid-cols-2">
              <LocalizedInput
                label="Заголовок раздела"
                value={data.systemsTitle}
                onChange={(systemsTitle) =>
                  setTransfers({ ...data, systemsTitle })
                }
              />
              <LocalizedInput
                label="Подзаголовок раздела"
                value={data.systemsSubtitle}
                onChange={(systemsSubtitle) =>
                  setTransfers({ ...data, systemsSubtitle })
                }
              />
              <div className="md:col-span-2">
                <SectionImage
                  label="Фоновое изображение раздела (Системы переводов)"
                  src={data.systemsBgImage}
                  fit="cover"
                  className="h-44 w-full"
                  onChange={(systemsBgImage) =>
                    setTransfers({ ...data, systemsBgImage })
                  }
                />
              </div>
            </div>

            <div className="space-y-4">
              {data.systems.map((sys, idx) => (
                <div
                  key={sys.id || idx}
                  className="rounded-lg border border-slate-200 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-800">
                      {sys.name || `Система #${idx + 1}`}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setTransfers({
                          ...data,
                          systems: data.systems.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Удалить
                    </button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    <TextField
                      label="Название"
                      value={sys.name}
                      onChange={(name) =>
                        setTransfers({
                          ...data,
                          systems: data.systems.map((s, i) =>
                            i === idx ? { ...s, name } : s
                          ),
                        })
                      }
                    />
                    <TextField
                      label="Инициалы лого"
                      value={sys.initials}
                      onChange={(initials) =>
                        setTransfers({
                          ...data,
                          systems: data.systems.map((s, i) =>
                            i === idx ? { ...s, initials } : s
                          ),
                        })
                      }
                    />
                    <TextField
                      label="Ссылка"
                      value={sys.href}
                      onChange={(href) =>
                        setTransfers({
                          ...data,
                          systems: data.systems.map((s, i) =>
                            i === idx ? { ...s, href } : s
                          ),
                        })
                      }
                    />
                    <TextField
                      label="Цвет фона лого"
                      value={sys.logoBg}
                      onChange={(logoBg) =>
                        setTransfers({
                          ...data,
                          systems: data.systems.map((s, i) =>
                            i === idx ? { ...s, logoBg } : s
                          ),
                        })
                      }
                    />
                    <TextField
                      label="Цвет текста лого"
                      value={sys.logoColor}
                      onChange={(logoColor) =>
                        setTransfers({
                          ...data,
                          systems: data.systems.map((s, i) =>
                            i === idx ? { ...s, logoColor } : s
                          ),
                        })
                      }
                    />
                    <div>
                      <span className="mb-1 block text-xs font-medium text-slate-600">
                        Фильтр
                      </span>
                      <div className="flex gap-2">
                        {(["cis", "world"] as const).map((f) => {
                          const active = sys.filter?.includes(f);
                          return (
                            <button
                              key={f}
                              type="button"
                              onClick={() =>
                                setTransfers({
                                  ...data,
                                  systems: data.systems.map((s, i) =>
                                    i === idx
                                      ? { ...s, filter: toggleFilter(s, f) }
                                      : s
                                  ),
                                })
                              }
                              className={`rounded px-2.5 py-1 text-xs font-medium ${
                                active
                                  ? "bg-brand-blue text-white"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {f === "cis" ? "СНГ" : "Весь мир"}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    <LocalizedInput
                      label="Тег (Весь мир / СНГ)"
                      value={sys.tag}
                      onChange={(tag) =>
                        setTransfers({
                          ...data,
                          systems: data.systems.map((s, i) =>
                            i === idx ? { ...s, tag } : s
                          ),
                        })
                      }
                    />
                    <LocalizedInput
                      label="Скорость"
                      value={sys.speed}
                      onChange={(speed) =>
                        setTransfers({
                          ...data,
                          systems: data.systems.map((s, i) =>
                            i === idx ? { ...s, speed } : s
                          ),
                        })
                      }
                    />
                    <LocalizedInput
                      label="Валюта / отправка"
                      value={sys.currency}
                      onChange={(currency) =>
                        setTransfers({
                          ...data,
                          systems: data.systems.map((s, i) =>
                            i === idx ? { ...s, currency } : s
                          ),
                        })
                      }
                    />
                    <LocalizedInput
                      label="География"
                      value={sys.geography}
                      onChange={(geography) =>
                        setTransfers({
                          ...data,
                          systems: data.systems.map((s, i) =>
                            i === idx ? { ...s, geography } : s
                          ),
                        })
                      }
                    />
                    <LocalizedInput
                      label="Комиссия"
                      value={sys.commission}
                      onChange={(commission) =>
                        setTransfers({
                          ...data,
                          systems: data.systems.map((s, i) =>
                            i === idx ? { ...s, commission } : s
                          ),
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "tariffs" && (
        <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
          <h3 className="mb-3 text-sm font-semibold text-slate-800">
            Таблица тарифов систем переводов
          </h3>
          <div className="mb-4 grid gap-3 md:grid-cols-2">
            <LocalizedInput
              label="Заголовок раздела"
              value={data.tariffs.title}
              onChange={(title) =>
                setTransfers({
                  ...data,
                  tariffs: { ...data.tariffs, title },
                })
              }
            />
            <LocalizedInput
              label="Подзаголовок раздела"
              value={data.tariffs.subtitle}
              onChange={(subtitle) =>
                setTransfers({
                  ...data,
                  tariffs: { ...data.tariffs, subtitle },
                })
              }
            />
            <LocalizedInput
              label="Заголовок карточки таблицы"
              value={data.tariffs.cardTitle}
              onChange={(cardTitle) =>
                setTransfers({
                  ...data,
                  tariffs: { ...data.tariffs, cardTitle },
                })
              }
            />
            <LocalizedInput
              label="Подзаголовок карточки таблицы"
              value={data.tariffs.cardSubtitle}
              onChange={(cardSubtitle) =>
                setTransfers({
                  ...data,
                  tariffs: { ...data.tariffs, cardSubtitle },
                })
              }
            />
          </div>

          <div className="mb-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Строки таблицы
              </span>
              <button
                type="button"
                onClick={() =>
                  setTransfers({
                    ...data,
                    tariffs: {
                      ...data.tariffs,
                      rows: [
                        ...data.tariffs.rows,
                        {
                          id: createItemId("row"),
                          cells: ["Новая система", "—", "—", "—"],
                        },
                      ],
                    },
                  })
                }
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200"
              >
                + Добавить строку
              </button>
            </div>
            <div className="space-y-2">
              {data.tariffs.rows.map((row, rIdx) => {
                const cells = Array.isArray(row) ? row : row.cells || [];
                const rowId = Array.isArray(row)
                  ? `row-${rIdx}`
                  : row.id || `row-${rIdx}`;
                return (
                  <div
                    key={rowId}
                    className="grid items-center gap-2 rounded-lg border border-slate-200 p-2 md:grid-cols-5"
                  >
                    {[0, 1, 2, 3].map((cIdx) => (
                      <input
                        key={cIdx}
                        type="text"
                        value={cells[cIdx] ?? ""}
                        onChange={(e) => {
                          const nextCells = [...cells];
                          nextCells[cIdx] = e.target.value;
                          setTransfers({
                            ...data,
                            tariffs: {
                              ...data.tariffs,
                              rows: data.tariffs.rows.map((r, i) =>
                                i === rIdx
                                  ? { id: rowId, cells: nextCells }
                                  : r
                              ),
                            },
                          });
                        }}
                        className="rounded border border-slate-200 px-2.5 py-1.5 text-sm"
                        placeholder={`Колонка ${cIdx + 1}`}
                      />
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        setTransfers({
                          ...data,
                          tariffs: {
                            ...data.tariffs,
                            rows: data.tariffs.rows.filter((_, i) => i !== rIdx),
                          },
                        })
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Удалить
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <LocalizedInput
            label="Сноска под таблицей"
            multiline
            rows={2}
            value={data.tariffs.footnote}
            onChange={(footnote) =>
              setTransfers({
                ...data,
                tariffs: { ...data.tariffs, footnote },
              })
            }
          />
        </div>
      )}

      {tab === "faq" && (
        <div className="space-y-6">
          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">
                Частые вопросы (FAQ)
              </h3>
              <button
                type="button"
                onClick={() =>
                  setTransfers({
                    ...data,
                    faq: {
                      ...data.faq,
                      items: [
                        ...data.faq.items,
                        {
                          id: createItemId("faq"),
                          q: { ru: "Новый вопрос?", uz: "", en: "" },
                          a: { ru: "Ответ на вопрос", uz: "", en: "" },
                        },
                      ],
                    },
                  })
                }
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200"
              >
                + Добавить вопрос
              </button>
            </div>
            <div className="mb-4 grid gap-3 md:grid-cols-2">
              <LocalizedInput
                label="Заголовок FAQ"
                value={data.faq.title}
                onChange={(title) =>
                  setTransfers({ ...data, faq: { ...data.faq, title } })
                }
              />
              <LocalizedInput
                label="Текст кнопки «Все вопросы»"
                value={data.faq.more}
                onChange={(more) =>
                  setTransfers({ ...data, faq: { ...data.faq, more } })
                }
              />
            </div>
            <div className="space-y-3">
              {data.faq.items.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="rounded-lg border border-slate-200 p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Вопрос #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setTransfers({
                          ...data,
                          faq: {
                            ...data.faq,
                            items: data.faq.items.filter((_, i) => i !== idx),
                          },
                        })
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Удалить
                    </button>
                  </div>
                  <div className="grid gap-2">
                    <LocalizedInput
                      label="Вопрос"
                      value={item.q}
                      onChange={(q) =>
                        setTransfers({
                          ...data,
                          faq: {
                            ...data.faq,
                            items: data.faq.items.map((f, i) =>
                              i === idx ? { ...f, q } : f
                            ),
                          },
                        })
                      }
                    />
                    <LocalizedInput
                      label="Ответ"
                      multiline
                      rows={2}
                      value={item.a}
                      onChange={(a) =>
                        setTransfers({
                          ...data,
                          faq: {
                            ...data.faq,
                            items: data.faq.items.map((f, i) =>
                              i === idx ? { ...f, a } : f
                            ),
                          },
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <h3 className="mb-3 text-sm font-semibold text-slate-800">
              Нижний баннер мобильного приложения
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              <LocalizedInput
                label="Заголовок"
                value={data.appBanner.title}
                onChange={(title) =>
                  setTransfers({
                    ...data,
                    appBanner: { ...data.appBanner, title },
                  })
                }
              />
              <LocalizedInput
                label="Описание"
                value={data.appBanner.text}
                onChange={(text) =>
                  setTransfers({
                    ...data,
                    appBanner: { ...data.appBanner, text },
                  })
                }
              />
              <LocalizedInput
                label="Основная кнопка"
                value={data.appBanner.primary}
                onChange={(primary) =>
                  setTransfers({
                    ...data,
                    appBanner: { ...data.appBanner, primary },
                  })
                }
              />
              <TextField
                label="Ссылка основной кнопки"
                value={data.appBanner.primaryHref}
                onChange={(primaryHref) =>
                  setTransfers({
                    ...data,
                    appBanner: { ...data.appBanner, primaryHref },
                  })
                }
              />
              <LocalizedInput
                label="Вторая кнопка"
                value={data.appBanner.secondary}
                onChange={(secondary) =>
                  setTransfers({
                    ...data,
                    appBanner: { ...data.appBanner, secondary },
                  })
                }
              />
              <TextField
                label="Ссылка второй кнопки"
                value={data.appBanner.secondaryHref}
                onChange={(secondaryHref) =>
                  setTransfers({
                    ...data,
                    appBanner: { ...data.appBanner, secondaryHref },
                  })
                }
              />
            </div>
          </div>
        </div>
      )}
    </SectionFrame>
  );
}
