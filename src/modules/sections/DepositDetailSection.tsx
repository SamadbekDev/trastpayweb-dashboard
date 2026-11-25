"use client";

import { useState, type ReactNode } from "react";
import {
  useContent,
  useDisplayL,
  fromPlain,
  emptyL,
  createDepositDetailsFromProduct,
  type DepositDetails,
} from "@/modules/content";
import { useI18n } from "@/i18n/useI18n";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionImage, SectionTabs } from "./primitives";

type DepositTab = "hero" | "benefits" | "calculator" | "info" | "offices";

const DEPOSIT_TABS: ReadonlyArray<{ id: DepositTab; label: string }> = [
  { id: "hero", label: "Hero и условия" },
  { id: "benefits", label: "Преимущества и шаги" },
  { id: "calculator", label: "Калькулятор" },
  { id: "info", label: "Информация и документы" },
  { id: "offices", label: "Офисы и FAQ" },
];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-3 rounded-xl bg-white p-4 ring-1 ring-slate-200">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </h3>
      {children}
    </div>
  );
}

type Props = { productId: string };

export function DepositDetailSection({ productId }: Props) {
  const { content, setContent } = useContent();
  const { t } = useI18n();
  const d = useDisplayL();
  const [tab, setTab] = useState<DepositTab>("hero");
  const section = content.deposits;
  const product = section.products.find((item) => item.id === productId);

  if (!product) return null;

  const details = product.details ?? createDepositDetailsFromProduct(product);

  function patchDetails(next: Partial<DepositDetails>) {
    const merged = { ...details, ...next };
    setContent({
      ...content,
      deposits: {
        ...section,
        products: section.products.map((item) => {
          if (item.id !== productId) return item;
          // Hero image is the product card image on the catalog too
          const image =
            typeof next.heroImage === "string" ? next.heroImage : item.image;
          return { ...item, image, details: merged };
        }),
      },
    });
  }

  const infoTabs = details.infoTabs ?? [];
  const infoTabContent = details.infoTabContent ?? [];
  const calculatorChannels = details.calculatorChannels ?? [];

  return (
    <SectionFrame title={d(product.title) || "Страница вклада"}>
      <SectionTabs tabs={DEPOSIT_TABS} active={tab} onChange={setTab} />
      <div className="space-y-4">
        {tab === "hero" && (
          <>
        {/* 1. Hero */}
        <Block title={t("depositBlockHero")}>
          <LocalizedInput
            label="Заголовок"
            className="field text-xl font-bold"
            value={details.heroTitle}
            onChange={(heroTitle) => patchDetails({ heroTitle })}
          />
          <LocalizedInput
            label="Подзаголовок"
            multiline
            value={details.heroSubtitle}
            onChange={(heroSubtitle) => patchDetails({ heroSubtitle })}
          />
          <SectionImage
            className="h-40"
            label="Изображение"
            src={details.heroImage}
            onChange={(heroImage) => patchDetails({ heroImage })}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <LocalizedInput
              label="Основная кнопка"
              value={details.heroPrimaryCta}
              onChange={(heroPrimaryCta) => patchDetails({ heroPrimaryCta })}
            />
            <DynamicField label="Ссылка основной кнопки">
              <input
                className="field"
                value={details.heroPrimaryHref ?? ""}
                onChange={(e) =>
                  patchDetails({ heroPrimaryHref: e.target.value })
                }
              />
            </DynamicField>
            <LocalizedInput
              label="Вторая кнопка"
              value={details.heroSecondaryCta}
              onChange={(heroSecondaryCta) =>
                patchDetails({ heroSecondaryCta })
              }
            />
            <DynamicField label="Ссылка второй кнопки">
              <input
                className="field"
                value={details.heroSecondaryHref ?? ""}
                onChange={(e) =>
                  patchDetails({ heroSecondaryHref: e.target.value })
                }
              />
            </DynamicField>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] font-semibold uppercase text-slate-400">
              Буллеты
            </p>
            {details.heroBullets.map((bullet, index) => (
              <div key={index} className="flex items-end gap-2">
                <div className="flex-1">
                  <LocalizedInput
                    label={`Буллет ${index + 1}`}
                    value={bullet}
                    onChange={(next) =>
                      patchDetails({
                        heroBullets: details.heroBullets.map((item, i) =>
                          i === index ? next : item
                        ),
                      })
                    }
                  />
                </div>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() =>
                    patchDetails({
                      heroBullets: details.heroBullets.filter(
                        (_, i) => i !== index
                      ),
                    })
                  }
                >
                  Удалить
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                patchDetails({
                  heroBullets: [...details.heroBullets, fromPlain("")],
                })
              }
            >
              + Буллет
            </button>
          </div>
        </Block>

        {/* 2. Highlights */}
        <Block title={t("depositBlockHighlights")}>
          <LocalizedInput
            label="Заголовок секции"
            value={details.highlightsTitle ?? emptyL()}
            onChange={(highlightsTitle) => patchDetails({ highlightsTitle })}
          />
          {details.highlights.map((item, index) => (
            <div
              key={item.id}
              className="grid gap-2 rounded-lg bg-slate-50 p-3 sm:grid-cols-2"
            >
              <DynamicField label="Иконка">
                <input
                  className="field text-sm"
                  value={item.icon}
                  onChange={(e) =>
                    patchDetails({
                      highlights: details.highlights.map((h) =>
                        h.id === item.id ? { ...h, icon: e.target.value } : h
                      ),
                    })
                  }
                />
              </DynamicField>
              <LocalizedInput
                label={`Значение ${index + 1}`}
                value={item.value}
                onChange={(value) =>
                  patchDetails({
                    highlights: details.highlights.map((h) =>
                      h.id === item.id ? { ...h, value } : h
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Подпись"
                value={item.label}
                onChange={(label) =>
                  patchDetails({
                    highlights: details.highlights.map((h) =>
                      h.id === item.id ? { ...h, label } : h
                    ),
                  })
                }
              />
              <button
                type="button"
                className="btn-danger self-end"
                onClick={() =>
                  patchDetails({
                    highlights: details.highlights.filter(
                      (h) => h.id !== item.id
                    ),
                  })
                }
              >
                Удалить
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              patchDetails({
                highlights: [
                  ...details.highlights,
                  {
                    id: createItemId("hl"),
                    icon: "",
                    value: fromPlain(""),
                    label: fromPlain(""),
                  },
                ],
              })
            }
          >
            {t("depositAddHighlight")}
          </button>
        </Block>
          </>
        )}

        {tab === "benefits" && (
          <>
        {/* 3. Benefits */}
        <Block title={t("depositBlockBenefits")}>
          {details.benefits.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
              <LocalizedInput
                label={`Заголовок ${index + 1}`}
                value={item.title}
                onChange={(title) =>
                  patchDetails({
                    benefits: details.benefits.map((b) =>
                      b.id === item.id ? { ...b, title } : b
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Описание"
                multiline
                value={item.description}
                onChange={(description) =>
                  patchDetails({
                    benefits: details.benefits.map((b) =>
                      b.id === item.id ? { ...b, description } : b
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Доп. текст"
                value={item.extra ?? fromPlain("")}
                onChange={(extra) =>
                  patchDetails({
                    benefits: details.benefits.map((b) =>
                      b.id === item.id ? { ...b, extra } : b
                    ),
                  })
                }
              />
              <div className="grid gap-2 sm:grid-cols-2">
                <DynamicField label="Ссылка доп. текста">
                  <input
                    className="field text-sm"
                    value={item.extraHref ?? ""}
                    onChange={(e) =>
                      patchDetails({
                        benefits: details.benefits.map((b) =>
                          b.id === item.id
                            ? { ...b, extraHref: e.target.value }
                            : b
                        ),
                      })
                    }
                  />
                </DynamicField>
                <DynamicField label="Вариант">
                  <select
                    className="field text-sm"
                    value={item.variant}
                    onChange={(e) =>
                      patchDetails({
                        benefits: details.benefits.map((b) =>
                          b.id === item.id
                            ? {
                                ...b,
                                variant: e.target.value as "blue" | "white",
                              }
                            : b
                        ),
                      })
                    }
                  >
                    <option value="white">white</option>
                    <option value="blue">blue</option>
                  </select>
                </DynamicField>
              </div>
              <SectionImage
                className="h-28 w-40"
                label="Изображение"
                src={item.image}
                onChange={(image) =>
                  patchDetails({
                    benefits: details.benefits.map((b) =>
                      b.id === item.id ? { ...b, image } : b
                    ),
                  })
                }
              />
              <button
                type="button"
                className="btn-danger"
                onClick={() =>
                  patchDetails({
                    benefits: details.benefits.filter((b) => b.id !== item.id),
                  })
                }
              >
                Удалить
              </button>
            </div>
          ))}
          {details.benefits.length < 5 ? (
            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                patchDetails({
                  benefits: [
                    ...details.benefits,
                    {
                      id: createItemId("bn"),
                      title: fromPlain(""),
                      description: fromPlain(""),
                      extra: fromPlain(""),
                      extraHref: "",
                      image: "",
                      variant: "white" as const,
                    },
                  ].slice(0, 5),
                })
              }
            >
              {t("depositAddBenefit")}
            </button>
          ) : (
            <p className="text-sm text-slate-500">
              {t("depositBenefitsMaxHint")}
            </p>
          )}
        </Block>

        {/* 4. Steps */}
        <Block title={t("depositBlockSteps")}>
          <LocalizedInput
            label="Заголовок"
            value={details.stepsTitle}
            onChange={(stepsTitle) => patchDetails({ stepsTitle })}
          />
          <LocalizedInput
            label="Подзаголовок"
            multiline
            value={details.stepsSubtitle ?? emptyL()}
            onChange={(stepsSubtitle) => patchDetails({ stepsSubtitle })}
          />
          <LocalizedInput
            label="Текст кнопки"
            value={details.stepsCta ?? emptyL()}
            onChange={(stepsCta) => patchDetails({ stepsCta })}
          />
          <DynamicField label="Ссылка кнопки">
            <input
              className="field"
              value={details.stepsCtaHref ?? ""}
              onChange={(e) => patchDetails({ stepsCtaHref: e.target.value })}
            />
          </DynamicField>
          <SectionImage
            className="h-36"
            label="Баннер справа"
            src={details.stepsBannerImage ?? ""}
            onChange={(stepsBannerImage) => patchDetails({ stepsBannerImage })}
          />
          {details.steps.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
              <div className="grid gap-2 sm:grid-cols-2">
                <DynamicField label="Номер">
                  <input
                    className="field text-sm"
                    value={item.number}
                    onChange={(e) =>
                      patchDetails({
                        steps: details.steps.map((s) =>
                          s.id === item.id
                            ? { ...s, number: e.target.value }
                            : s
                        ),
                      })
                    }
                  />
                </DynamicField>
                <LocalizedInput
                  label={`Шаг ${index + 1}`}
                  value={item.title}
                  onChange={(title) =>
                    patchDetails({
                      steps: details.steps.map((s) =>
                        s.id === item.id ? { ...s, title } : s
                      ),
                    })
                  }
                />
              </div>
              <LocalizedInput
                label="Описание"
                multiline
                value={item.description}
                onChange={(description) =>
                  patchDetails({
                    steps: details.steps.map((s) =>
                      s.id === item.id ? { ...s, description } : s
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Текст ссылки"
                value={item.linkText}
                onChange={(linkText) =>
                  patchDetails({
                    steps: details.steps.map((s) =>
                      s.id === item.id ? { ...s, linkText } : s
                    ),
                  })
                }
              />
              <DynamicField label="Адрес ссылки">
                <input
                  className="field text-sm"
                  value={item.href ?? ""}
                  onChange={(e) =>
                    patchDetails({
                      steps: details.steps.map((s) =>
                        s.id === item.id ? { ...s, href: e.target.value } : s
                      ),
                    })
                  }
                />
              </DynamicField>
              <button
                type="button"
                className="btn-danger"
                onClick={() =>
                  patchDetails({
                    steps: details.steps.filter((s) => s.id !== item.id),
                  })
                }
              >
                Удалить
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              patchDetails({
                steps: [
                  ...details.steps,
                  {
                    id: createItemId("st"),
                    number: String(details.steps.length + 1),
                    title: fromPlain(""),
                    description: fromPlain(""),
                    linkText: fromPlain(""),
                    href: "",
                  },
                ],
              })
            }
          >
            {t("depositAddStep")}
          </button>
        </Block>
          </>
        )}

        {tab === "calculator" && (
          <>
        {/* 5. Calculator */}
        <Block title={t("depositBlockCalculator")}>
          <SectionImage
            className="h-36"
            label="Фон (монеты)"
            src={details.calculatorImage}
            onChange={(calculatorImage) => patchDetails({ calculatorImage })}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(
              [
                ["calculatorRate", "Ставка %"],
                ["calculatorMin", "Мин. сумма"],
                ["calculatorMax", "Макс. сумма"],
                ["calculatorDefault", "Сумма по умолчанию"],
              ] as const
            ).map(([key, label]) => (
              <DynamicField key={key} label={label}>
                <input
                  type="number"
                  className="field"
                  value={details[key]}
                  onChange={(e) =>
                    patchDetails({ [key]: Number(e.target.value) || 0 })
                  }
                />
              </DynamicField>
            ))}
            <DynamicField label="Валюта">
              <select
                className="field"
                value={details.calculatorCurrency}
                onChange={(e) =>
                  patchDetails({
                    calculatorCurrency: e.target.value as "UZS" | "USD",
                  })
                }
              >
                <option value="UZS">UZS</option>
                <option value="USD">USD</option>
              </select>
            </DynamicField>
          </div>
          <p className="text-[10px] font-semibold uppercase text-slate-400">
            Каналы (табы)
          </p>
          {calculatorChannels.map((channel) => (
            <div
              key={channel.id}
              className="grid gap-2 rounded-lg bg-slate-50 p-3 sm:grid-cols-[120px_1fr]"
            >
              <DynamicField label="ID">
                <input className="field text-sm" value={channel.id} disabled />
              </DynamicField>
              <LocalizedInput
                label="Подпись"
                value={channel.label}
                onChange={(label) =>
                  patchDetails({
                    calculatorChannels: calculatorChannels.map((c) =>
                      c.id === channel.id ? { ...c, label } : c
                    ),
                  })
                }
              />
            </div>
          ))}
          {calculatorChannels.length === 0 ? (
            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                patchDetails({
                  calculatorChannels: [
                    {
                      id: "online",
                      label: fromPlain("Онлайн вклад"),
                    },
                    {
                      id: "office",
                      label: fromPlain("В отделении офиса"),
                    },
                  ],
                })
              }
            >
              {t("depositAddChannels")}
            </button>
          ) : null}
          <p className="pt-2 text-[10px] font-semibold uppercase text-slate-400">
            Сроки и ставки
          </p>
          {details.calculatorTerms.map((term) => (
            <div
              key={term.id}
              className="grid gap-2 rounded-lg bg-slate-50 p-3 sm:grid-cols-[1fr_1fr_auto]"
            >
              <DynamicField label="Месяцы">
                <input
                  type="number"
                  className="field text-sm"
                  value={term.months}
                  onChange={(e) =>
                    patchDetails({
                      calculatorTerms: details.calculatorTerms.map((row) =>
                        row.id === term.id
                          ? { ...row, months: Number(e.target.value) || 0 }
                          : row
                      ),
                    })
                  }
                />
              </DynamicField>
              <DynamicField label="Ставка %">
                <input
                  type="number"
                  className="field text-sm"
                  value={term.rate}
                  onChange={(e) =>
                    patchDetails({
                      calculatorTerms: details.calculatorTerms.map((row) =>
                        row.id === term.id
                          ? { ...row, rate: Number(e.target.value) || 0 }
                          : row
                      ),
                    })
                  }
                />
              </DynamicField>
              <button
                type="button"
                className="btn-danger self-end"
                onClick={() =>
                  patchDetails({
                    calculatorTerms: details.calculatorTerms.filter(
                      (row) => row.id !== term.id
                    ),
                  })
                }
              >
                Удалить
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              patchDetails({
                calculatorTerms: [
                  ...details.calculatorTerms,
                  { id: createItemId("tm"), months: 12, rate: 0 },
                ],
              })
            }
          >
            {t("depositAddTerm")}
          </button>
        </Block>
          </>
        )}

        {tab === "info" && (
          <>
        {/* 6. Useful info */}
        <Block title={t("depositBlockInfo")}>
          <LocalizedInput
            label="Заголовок секции"
            value={details.infoTitle ?? emptyL()}
            onChange={(infoTitle) => patchDetails({ infoTitle })}
          />
          <SectionImage
            className="h-40"
            label="Фото справа"
            src={details.infoImage ?? ""}
            onChange={(infoImage) => patchDetails({ infoImage })}
          />
          <p className="text-[10px] font-semibold uppercase text-slate-400">
            Вкладки
          </p>
          {infoTabs.map((tab) => {
            const contentBlock =
              infoTabContent.find((item) => item.id === tab.id) || {
                id: tab.id,
                title: fromPlain(""),
                items: [] as ReturnType<typeof fromPlain>[],
              };
            return (
              <div
                key={tab.id}
                className="space-y-2 rounded-lg bg-slate-50 p-3"
              >
                <div className="grid gap-2 sm:grid-cols-2">
                  <DynamicField label="ID вкладки">
                    <input className="field text-sm" value={tab.id} disabled />
                  </DynamicField>
                  <LocalizedInput
                    label="Название вкладки"
                    value={tab.label}
                    onChange={(label) =>
                      patchDetails({
                        infoTabs: infoTabs.map((item) =>
                          item.id === tab.id ? { ...item, label } : item
                        ),
                      })
                    }
                  />
                </div>
                <LocalizedInput
                  label="Заголовок контента"
                  value={contentBlock.title}
                  onChange={(title) => {
                    const exists = infoTabContent.some(
                      (item) => item.id === tab.id
                    );
                    patchDetails({
                      infoTabContent: exists
                        ? infoTabContent.map((item) =>
                            item.id === tab.id ? { ...item, title } : item
                          )
                        : [
                            ...infoTabContent,
                            { id: tab.id, title, items: [] },
                          ],
                    });
                  }}
                />
                {contentBlock.items.map((line, index) => (
                  <div key={`${tab.id}-${index}`} className="flex items-end gap-2">
                    <div className="flex-1">
                      <LocalizedInput
                        label={`Пункт ${index + 1}`}
                        value={line}
                        onChange={(next) =>
                          patchDetails({
                            infoTabContent: infoTabContent.map((item) =>
                              item.id === tab.id
                                ? {
                                    ...item,
                                    items: item.items.map((row, i) =>
                                      i === index ? next : row
                                    ),
                                  }
                                : item
                            ),
                          })
                        }
                      />
                    </div>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() =>
                        patchDetails({
                          infoTabContent: infoTabContent.map((item) =>
                            item.id === tab.id
                              ? {
                                  ...item,
                                  items: item.items.filter(
                                    (_, i) => i !== index
                                  ),
                                }
                              : item
                          ),
                        })
                      }
                    >
                      Удалить
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    const exists = infoTabContent.some(
                      (item) => item.id === tab.id
                    );
                    patchDetails({
                      infoTabContent: exists
                        ? infoTabContent.map((item) =>
                            item.id === tab.id
                              ? {
                                  ...item,
                                  items: [...item.items, fromPlain("")],
                                }
                              : item
                          )
                        : [
                            ...infoTabContent,
                            {
                              id: tab.id,
                              title: fromPlain(""),
                              items: [fromPlain("")],
                            },
                          ],
                    });
                  }}
                >
                  {t("depositAddInfoItem")}
                </button>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() =>
                    patchDetails({
                      infoTabs: infoTabs.filter((item) => item.id !== tab.id),
                      infoTabContent: infoTabContent.filter(
                        (item) => item.id !== tab.id
                      ),
                    })
                  }
                >
                  Удалить вкладку
                </button>
              </div>
            );
          })}
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              const id = createItemId("tab");
              patchDetails({
                infoTabs: [
                  ...infoTabs,
                  { id, label: fromPlain("Новая вкладка") },
                ],
                infoTabContent: [
                  ...infoTabContent,
                  {
                    id,
                    title: fromPlain(""),
                    items: [fromPlain("")],
                  },
                ],
              });
            }}
          >
            {t("depositAddInfoTab")}
          </button>
        </Block>

        {/* 7. Documents */}
        <Block title={t("depositBlockDocuments")}>
          <LocalizedInput
            label="Заголовок секции"
            value={details.documentsTitle}
            onChange={(documentsTitle) => patchDetails({ documentsTitle })}
          />
          {details.documents.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
              <LocalizedInput
                label={`Документ ${index + 1}`}
                value={item.title}
                onChange={(title) =>
                  patchDetails({
                    documents: details.documents.map((doc) =>
                      doc.id === item.id ? { ...doc, title } : doc
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Подпись (PDF · скачать)"
                value={item.date}
                onChange={(date) =>
                  patchDetails({
                    documents: details.documents.map((doc) =>
                      doc.id === item.id ? { ...doc, date } : doc
                    ),
                  })
                }
              />
              <DynamicField label="Ссылка на файл">
                <input
                  className="field text-sm"
                  value={item.href ?? ""}
                  onChange={(e) =>
                    patchDetails({
                      documents: details.documents.map((doc) =>
                        doc.id === item.id
                          ? { ...doc, href: e.target.value }
                          : doc
                      ),
                    })
                  }
                />
              </DynamicField>
              <button
                type="button"
                className="btn-danger"
                onClick={() =>
                  patchDetails({
                    documents: details.documents.filter(
                      (doc) => doc.id !== item.id
                    ),
                  })
                }
              >
                Удалить
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              patchDetails({
                documents: [
                  ...details.documents,
                  {
                    id: createItemId("dc"),
                    title: fromPlain(""),
                    date: fromPlain("PDF · скачать"),
                    href: "",
                  },
                ],
              })
            }
          >
            {t("depositAddDocument")}
          </button>
        </Block>
          </>
        )}

        {tab === "offices" && (
          <>
        {/* 8. Offices */}
        <Block title={t("depositBlockOffices")}>
          <LocalizedInput
            label="Заголовок"
            value={details.officesTitle}
            onChange={(officesTitle) => patchDetails({ officesTitle })}
          />
          <LocalizedInput
            label="Город"
            value={details.city}
            onChange={(city) => patchDetails({ city })}
          />
          <DynamicField label="Ссылка на карту (embed)">
            <input
              className="field"
              value={details.mapEmbedUrl}
              onChange={(e) => patchDetails({ mapEmbedUrl: e.target.value })}
            />
          </DynamicField>
          <p className="text-[10px] font-semibold uppercase text-slate-400">
            Отделения
          </p>
          {details.offices.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
              <LocalizedInput
                label={`Название ${index + 1}`}
                value={item.name}
                onChange={(name) =>
                  patchDetails({
                    offices: details.offices.map((office) =>
                      office.id === item.id ? { ...office, name } : office
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Адрес"
                value={item.address}
                onChange={(address) =>
                  patchDetails({
                    offices: details.offices.map((office) =>
                      office.id === item.id ? { ...office, address } : office
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Часы работы"
                value={item.hours}
                onChange={(hours) =>
                  patchDetails({
                    offices: details.offices.map((office) =>
                      office.id === item.id ? { ...office, hours } : office
                    ),
                  })
                }
              />
              <button
                type="button"
                className="btn-danger"
                onClick={() =>
                  patchDetails({
                    offices: details.offices.filter(
                      (office) => office.id !== item.id
                    ),
                  })
                }
              >
                Удалить
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              patchDetails({
                offices: [
                  ...details.offices,
                  {
                    id: createItemId("of"),
                    name: fromPlain(""),
                    address: fromPlain(""),
                    hours: fromPlain(""),
                  },
                ],
              })
            }
          >
            {t("depositAddOffice")}
          </button>
          <p className="pt-2 text-[10px] font-semibold uppercase text-slate-400">
            Банкоматы
          </p>
          {details.atms.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
              <LocalizedInput
                label={`Банкомат ${index + 1}`}
                value={item.name}
                onChange={(name) =>
                  patchDetails({
                    atms: details.atms.map((atm) =>
                      atm.id === item.id ? { ...atm, name } : atm
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Адрес"
                value={item.address}
                onChange={(address) =>
                  patchDetails({
                    atms: details.atms.map((atm) =>
                      atm.id === item.id ? { ...atm, address } : atm
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Часы работы"
                value={item.hours}
                onChange={(hours) =>
                  patchDetails({
                    atms: details.atms.map((atm) =>
                      atm.id === item.id ? { ...atm, hours } : atm
                    ),
                  })
                }
              />
              <button
                type="button"
                className="btn-danger"
                onClick={() =>
                  patchDetails({
                    atms: details.atms.filter((atm) => atm.id !== item.id),
                  })
                }
              >
                Удалить
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              patchDetails({
                atms: [
                  ...details.atms,
                  {
                    id: createItemId("atm"),
                    name: fromPlain(""),
                    address: fromPlain(""),
                    hours: fromPlain(""),
                  },
                ],
              })
            }
          >
            {t("depositAddAtm")}
          </button>
        </Block>

        {/* 9. FAQ */}
        <Block title={t("depositBlockFaq")}>
          <LocalizedInput
            label="Заголовок"
            value={details.faqTitle}
            onChange={(faqTitle) => patchDetails({ faqTitle })}
          />
          <LocalizedInput
            label="Кнопка «ещё»"
            value={details.faqMoreText}
            onChange={(faqMoreText) => patchDetails({ faqMoreText })}
          />
          {details.faq.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
              <LocalizedInput
                label={`Вопрос ${index + 1}`}
                value={item.question}
                onChange={(question) =>
                  patchDetails({
                    faq: details.faq.map((q) =>
                      q.id === item.id ? { ...q, question } : q
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Ответ"
                multiline
                value={item.answer}
                onChange={(answer) =>
                  patchDetails({
                    faq: details.faq.map((q) =>
                      q.id === item.id ? { ...q, answer } : q
                    ),
                  })
                }
              />
              <button
                type="button"
                className="btn-danger"
                onClick={() =>
                  patchDetails({
                    faq: details.faq.filter((q) => q.id !== item.id),
                  })
                }
              >
                Удалить
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              patchDetails({
                faq: [
                  ...details.faq,
                  {
                    id: createItemId("faq"),
                    question: fromPlain(""),
                    answer: fromPlain(""),
                  },
                ],
              })
            }
          >
            {t("depositAddFaq")}
          </button>
        </Block>
          </>
        )}
      </div>
    </SectionFrame>
  );
}