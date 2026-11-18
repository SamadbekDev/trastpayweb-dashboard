"use client";

import { useState } from "react";
import { useContent, fromPlain } from "@/modules/content";
import type { CreditsContent } from "@/modules/content/defaultCredits";
import { createDefaultCredits } from "@/modules/content/defaultCredits";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionImage, SectionTabs } from "./primitives";

type CreditTab = "card" | "calculator" | "info" | "app" | "faq";

const CREDIT_TABS: ReadonlyArray<{ id: CreditTab; label: string }> = [
  { id: "card", label: "Карточка и шапка" },
  { id: "calculator", label: "Калькулятор" },
  { id: "info", label: "Информация и условия" },
  { id: "app", label: "Приложение" },
  { id: "faq", label: "Вопросы" },
];

type CreditsPage = CreditsContent["pages"]["mortgage"];
type MicroPage = CreditsContent["pages"]["micro"];
type TextItem = CreditsPage["highlights"][number];
type PhotoItem = TextItem & { image?: string };
type StepItem = TextItem & { link?: TextItem["title"]; href?: string };
type RequirementBlock = CreditsPage["requirements"][number];
type CalcBrand = CreditsContent["pages"]["auto"]["calculator"]["brands"][number] & {
  maxLoan?: number;
};
type RateTable = MicroPage["rateTables"][number];
type CreditDoc = MicroPage["documents"][number];
type EditablePage = Omit<
  CreditsPage,
  | "dealers"
  | "related"
  | "benefits"
  | "steps"
  | "rateTables"
  | "documents"
  | "calloutTitle"
  | "calloutText"
> & {
  benefits: PhotoItem[];
  heroImage?: string;
  stepsBannerImage?: string;
  infoImage?: string;
  requirementsImage?: string;
  appImage?: string;
  dealers: PhotoItem[];
  related: PhotoItem[];
  steps: StepItem[];
  rateTables: RateTable[];
  documents: CreditDoc[];
  calloutTitle: MicroPage["calloutTitle"];
  calloutText: MicroPage["calloutText"];
};

export function CreditDetailSection({ productId }: { productId: string }) {
  const { content, setContent } = useContent();
  const section = (content.credits ?? createDefaultCredits()) as CreditsContent;
  const product = section.products.find((item) => item.id === productId);
  if (!product) return null;

  const template = product.template;
  const isAuto = template === "auto";
  const isMicro = template === "micro";
  const page = (section.pages[template as keyof typeof section.pages] ??
    section.pages.standard) as unknown as EditablePage;

  function save(nextPage: EditablePage, nextProduct = product) {
    setContent({
      ...content,
      credits: {
        ...section,
        products: section.products.map((item) =>
          item.id === productId ? nextProduct! : item
        ),
        pages: { ...section.pages, [template]: nextPage },
      } as CreditsContent,
    });
  }

  function updateItems(
    key: "highlights" | "benefits" | "conditions" | "steps",
    id: string,
    next: Partial<TextItem & { image?: string; href?: string; link?: TextItem["title"] }>
  ) {
    save({
      ...page,
      [key]: page[key].map((item) => (item.id === id ? { ...item, ...next } : item)),
    });
  }

  const [tab, setTab] = useState<CreditTab>("card");

  return (
    <SectionFrame title="Страница кредита">
      <SectionTabs tabs={CREDIT_TABS} active={tab} onChange={setTab} />
      {tab === "card" && (
        <>
      <p className="mb-4 text-sm text-slate-500">
        Текст ниже общий для всех продуктов с шаблоном «{template}». Поля карточки относятся только к этому кредиту.
      </p>
      <div className="mb-6 grid gap-3 md:grid-cols-2">
        <LocalizedInput label="Название в каталоге" value={product.title} onChange={(title) => save(page, { ...product, title })} />
        <LocalizedInput label="Описание в каталоге" value={product.description} onChange={(description) => save(page, { ...product, description })} />
        {!isAuto && (
          <>
            <LocalizedInput label="Ставка в каталоге" value={product.rate} onChange={(rate) => save(page, { ...product, rate })} />
            <LocalizedInput label="Сумма в каталоге" value={product.amount} onChange={(amount) => save(page, { ...product, amount })} />
            <LocalizedInput label="Срок в каталоге" value={product.term} onChange={(term) => save(page, { ...product, term })} />
          </>
        )}
        {isMicro && (
          <LocalizedInput
            label="Заголовок синей шапки (условия)"
            value={product.statsTitle ?? fromPlain("")}
            onChange={(statsTitle) => save(page, { ...product, statsTitle })}
          />
        )}
        <SectionImage
          className="h-36 md:col-span-2"
          label="Изображение карточки"
          src={product.image || ""}
          onChange={(image) => save(page, { ...product, image })}
        />
      </div>

      {isAuto && (
        <>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Блок условий (синяя шапка)
          </h3>
          <p className="mb-3 text-sm text-slate-500">
            Заголовок и три показателя на странице продукта. Подписи общие для всего каталога кредитов.
          </p>
          <div className="mb-6 grid gap-3 md:grid-cols-2">
            <LocalizedInput
              label="Заголовок синей шапки"
              value={product.statsTitle ?? fromPlain("")}
              onChange={(statsTitle) => save(page, { ...product, statsTitle })}
            />
            <LocalizedInput
              label="Сумма — значение"
              value={product.amount}
              onChange={(amount) => save(page, { ...product, amount })}
            />
            <LocalizedInput
              label="Срок — значение"
              value={product.term}
              onChange={(term) => save(page, { ...product, term })}
            />
            <LocalizedInput
              label="Ставка — значение"
              value={product.rate}
              onChange={(rate) => save(page, { ...product, rate })}
            />
            <LocalizedInput
              label="Подпись «Сумма»"
              value={section.statLabels.amount}
              onChange={(amount) =>
                setContent({
                  ...content,
                  credits: {
                    ...section,
                    statLabels: { ...section.statLabels, amount },
                  } as CreditsContent,
                })
              }
            />
            <LocalizedInput
              label="Подпись «Срок»"
              value={section.statLabels.term}
              onChange={(term) =>
                setContent({
                  ...content,
                  credits: {
                    ...section,
                    statLabels: { ...section.statLabels, term },
                  } as CreditsContent,
                })
              }
            />
            <LocalizedInput
              label="Подпись «Ставка»"
              value={section.statLabels.rate}
              onChange={(rate) =>
                setContent({
                  ...content,
                  credits: {
                    ...section,
                    statLabels: { ...section.statLabels, rate },
                  } as CreditsContent,
                })
              }
            />
          </div>
        </>
      )}

      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Шапка</h3>
      <div className="mb-6 grid gap-3 md:grid-cols-2">
        {!isAuto && (
          <>
            <LocalizedInput label="Заголовок" value={page.heroTitle} onChange={(heroTitle) => save({ ...page, heroTitle })} />
            <LocalizedInput label="Подзаголовок" multiline value={page.heroSubtitle} onChange={(heroSubtitle) => save({ ...page, heroSubtitle })} />
          </>
        )}
        {isAuto && (
          <p className="md:col-span-2 text-sm text-slate-500">
            Заголовок и подзаголовок на сайте берутся из карточки продукта (название и описание выше).
          </p>
        )}
        <LocalizedInput label="Основная кнопка" value={page.heroPrimary} onChange={(heroPrimary) => save({ ...page, heroPrimary })} />
        <DynamicField label="Ссылка основной кнопки">
          <input className="field text-sm" value={page.heroPrimaryHref} onChange={(e) => save({ ...page, heroPrimaryHref: e.target.value })} />
        </DynamicField>
        {!isAuto && !isMicro && (
          <>
            <LocalizedInput label="Вторая кнопка" value={page.heroSecondary} onChange={(heroSecondary) => save({ ...page, heroSecondary })} />
            <LocalizedInput label="Хлебная крошка" value={page.breadcrumb} onChange={(breadcrumb) => save({ ...page, breadcrumb })} />
          </>
        )}
        <SectionImage
          className="h-44 md:col-span-2"
          label="Фото в шапке"
          src={page.heroImage || ""}
          onChange={(heroImage) => save({ ...page, heroImage })}
        />
      </div>

      {!isAuto && (
        <ListEditor
          title={isMicro ? "Блок условий — 4 показателя (значение / подпись)" : "Показатели"}
          items={page.highlights}
          onChange={(id, next) => updateItems("highlights", id, next)}
          onRemove={(id) => save({ ...page, highlights: page.highlights.filter((item) => item.id !== id) })}
          onAdd={() =>
            save({
              ...page,
              highlights: [...page.highlights, { id: `h-${Date.now()}`, title: fromPlain(""), text: fromPlain("") }],
            })
          }
        />
      )}

      <LocalizedInput
        label={isMicro ? "Заголовок программ" : "Заголовок «Почему удобно»"}
        value={page.whyTitle}
        onChange={(whyTitle) => save({ ...page, whyTitle })}
      />
      <ListEditor
        title={isMicro ? "Программы микрозайма — карточки" : "Почему удобно — карточки"}
        items={page.benefits}
        withImage
        onChange={(id, next) => updateItems("benefits", id, next)}
        onRemove={(id) => save({ ...page, benefits: page.benefits.filter((item) => item.id !== id) })}
        onAdd={() =>
          save({
            ...page,
            benefits: [...page.benefits, { id: `b-${Date.now()}`, title: fromPlain(""), text: fromPlain(""), image: "" }],
          })
        }
      />

      {isMicro && (
        <div className="mb-6 grid gap-3 md:grid-cols-2">
          <LocalizedInput
            label="Callout — заголовок"
            value={page.calloutTitle ?? fromPlain("")}
            onChange={(calloutTitle) => save({ ...page, calloutTitle })}
          />
          <LocalizedInput
            label="Callout — текст"
            multiline
            value={page.calloutText ?? fromPlain("")}
            onChange={(calloutText) => save({ ...page, calloutText })}
          />
        </div>
      )}

      {!isAuto && !isMicro && (
        <>
          <LocalizedInput label="Заголовок условий" value={page.conditionsTitle} onChange={(conditionsTitle) => save({ ...page, conditionsTitle })} />
          <ListEditor
            title="Условия"
            items={page.conditions}
            max={5}
            onChange={(id, next) => updateItems("conditions", id, next)}
            onRemove={(id) => save({ ...page, conditions: page.conditions.filter((item) => item.id !== id) })}
            onAdd={() =>
              save({
                ...page,
                conditions: [...page.conditions, { id: `c-${Date.now()}`, title: fromPlain(""), text: fromPlain("") }].slice(0, 5),
              })
            }
          />
        </>
      )}

      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Блок условий (карточки + фото)
      </h3>
      <SectionImage
        className="mb-4 h-44"
        label="Фото справа"
        src={page.requirementsImage || ""}
        onChange={(requirementsImage) => save({ ...page, requirementsImage })}
      />
      <RequirementsEditor
        items={page.requirements || []}
        onChange={(requirements) => save({ ...page, requirements })}
      />

      <LocalizedInput label="Заголовок шагов" value={page.stepsBannerTitle} onChange={(stepsBannerTitle) => save({ ...page, stepsBannerTitle })} />
      <LocalizedInput label="Подзаголовок шагов" value={page.stepsBannerSubtitle} onChange={(stepsBannerSubtitle) => save({ ...page, stepsBannerSubtitle })} />
      <LocalizedInput label="Кнопка шагов" value={page.stepsCta} onChange={(stepsCta) => save({ ...page, stepsCta })} />
      <DynamicField label="Ссылка кнопки шагов">
        <input
          className="field text-sm"
          placeholder="#calculator"
          value={page.stepsCtaHref || ""}
          onChange={(e) => save({ ...page, stepsCtaHref: e.target.value })}
        />
      </DynamicField>
      <SectionImage
        className="mb-6 h-40"
        label="Фото в баннере шагов"
        src={page.stepsBannerImage || ""}
        onChange={(stepsBannerImage) => save({ ...page, stepsBannerImage })}
      />
      <ListEditor
        title="Шаги"
        items={page.steps}
        withLink
        onChange={(id, next) => updateItems("steps", id, next)}
        onRemove={(id) => save({ ...page, steps: page.steps.filter((item) => item.id !== id) })}
        onAdd={() =>
          save({
            ...page,
            steps: [...page.steps, { id: `s-${Date.now()}`, title: fromPlain(""), text: fromPlain(""), link: fromPlain(""), href: "" }],
          })
        }
      />
        </>
      )}

      {tab === "calculator" && (
        <>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Калькулятор</h3>
      <div className="mb-6 grid gap-3 md:grid-cols-3">
        <DynamicField label="Ставка (доля, 0.17 = 17%)">
          <input
            className="field text-sm"
            type="number"
            step="0.001"
            value={page.calculator.rate}
            onChange={(e) =>
              save({ ...page, calculator: { ...page.calculator, rate: Number(e.target.value) } })
            }
          />
        </DynamicField>
        <LocalizedInput label="Подпись ставки" value={page.calculator.rateLabel} onChange={(rateLabel) => save({ ...page, calculator: { ...page.calculator, rateLabel } })} />
        <LocalizedInput label="Подпись результата" value={page.calculator.resultLabel} onChange={(resultLabel) => save({ ...page, calculator: { ...page.calculator, resultLabel } })} />
        <LocalizedInput label="Подпись цены" value={page.calculator.priceLabel} onChange={(priceLabel) => save({ ...page, calculator: { ...page.calculator, priceLabel } })} />
        <LocalizedInput label="Подпись взноса" value={page.calculator.downLabel} onChange={(downLabel) => save({ ...page, calculator: { ...page.calculator, downLabel } })} />
        <LocalizedInput label="Вопрос о сроке" value={page.calculator.termQuestion} onChange={(termQuestion) => save({ ...page, calculator: { ...page.calculator, termQuestion } })} />
        <LocalizedInput label="Кнопка заявки" value={page.calculator.submitLabel} onChange={(submitLabel) => save({ ...page, calculator: { ...page.calculator, submitLabel } })} />
        <LocalizedInput label="Дисклеймер" multiline value={page.calculator.disclaimer} onChange={(disclaimer) => save({ ...page, calculator: { ...page.calculator, disclaimer } })} />
        <NumberField label="Цена от" value={page.calculator.priceMin} onChange={(priceMin) => save({ ...page, calculator: { ...page.calculator, priceMin } })} />
        <NumberField label="Цена до" value={page.calculator.priceMax} onChange={(priceMax) => save({ ...page, calculator: { ...page.calculator, priceMax } })} />
        <NumberField label="Цена по умолчанию" value={page.calculator.priceDefault} onChange={(priceDefault) => save({ ...page, calculator: { ...page.calculator, priceDefault } })} />
        <NumberField label="Взнос от, %" value={page.calculator.downMin} onChange={(downMin) => save({ ...page, calculator: { ...page.calculator, downMin } })} />
        <NumberField label="Взнос до, %" value={page.calculator.downMax} onChange={(downMax) => save({ ...page, calculator: { ...page.calculator, downMax } })} />
        <NumberField label="Срок от, мес." value={page.calculator.termMin} onChange={(termMin) => save({ ...page, calculator: { ...page.calculator, termMin } })} />
        <NumberField label="Срок до, мес." value={page.calculator.termMax} onChange={(termMax) => save({ ...page, calculator: { ...page.calculator, termMax } })} />
        {!isAuto && (
          <>
            <NumberField label="Сумма от" value={page.calculator.amountMin} onChange={(amountMin) => save({ ...page, calculator: { ...page.calculator, amountMin } })} />
            <NumberField label="Сумма до" value={page.calculator.amountMax} onChange={(amountMax) => save({ ...page, calculator: { ...page.calculator, amountMax } })} />
          </>
        )}
      </div>

      {isAuto && (
        <BrandsEditor
          brands={(page.calculator.brands || []) as CalcBrand[]}
          onChange={(brands) =>
            save({
              ...page,
              calculator: { ...page.calculator, brands: brands as typeof page.calculator.brands },
            })
          }
        />
      )}
        </>
      )}

      {tab === "info" && (
        <>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Полезная информация</h3>
      <LocalizedInput label="Заголовок секции" value={page.infoTitle} onChange={(infoTitle) => save({ ...page, infoTitle })} />
      <SectionImage
        className="mb-4 h-40"
        label="Фото справа от условий"
        src={page.infoImage || ""}
        onChange={(infoImage) => save({ ...page, infoImage })}
      />
      <div className="mb-6 space-y-3">
        {page.infoTabs.map((tab) => (
          <div key={tab.id} className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
            <LocalizedInput label="Вкладка" value={tab.label} onChange={(label) => save({ ...page, infoTabs: page.infoTabs.map((item) => item.id === tab.id ? { ...item, label } : item) })} />
            <LocalizedInput label="Заголовок" value={tab.title} onChange={(title) => save({ ...page, infoTabs: page.infoTabs.map((item) => item.id === tab.id ? { ...item, title } : item) })} />
            {tab.items.map((item, index) => (
              <LocalizedInput
                key={`${tab.id}-${index}`}
                label={`Пункт ${index + 1}`}
                value={item}
                onChange={(next) =>
                  save({
                    ...page,
                    infoTabs: page.infoTabs.map((current) =>
                      current.id === tab.id
                        ? { ...current, items: current.items.map((line, lineIndex) => lineIndex === index ? next : line) }
                        : current
                    ),
                  })
                }
              />
            ))}
          </div>
        ))}
      </div>

      {isMicro && (
        <>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Таблицы ставок
          </h3>
          <div className="mb-6 space-y-3">
            {(page.rateTables || []).map((table, tableIndex) => (
              <div key={table.id} className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
                <DynamicField label="Вкладка (tabId)">
                  <input
                    className="field text-sm"
                    value={table.tabId}
                    onChange={(e) =>
                      save({
                        ...page,
                        rateTables: page.rateTables.map((row, i) =>
                          i === tableIndex ? { ...row, tabId: e.target.value } : row
                        ),
                      })
                    }
                  />
                </DynamicField>
                <LocalizedInput
                  label="Заголовок таблицы"
                  value={table.title}
                  onChange={(title) =>
                    save({
                      ...page,
                      rateTables: page.rateTables.map((row, i) =>
                        i === tableIndex ? { ...row, title } : row
                      ),
                    })
                  }
                />
                <LocalizedInput
                  label="Подзаголовок"
                  value={table.subtitle ?? fromPlain("")}
                  onChange={(subtitle) =>
                    save({
                      ...page,
                      rateTables: page.rateTables.map((row, i) =>
                        i === tableIndex ? { ...row, subtitle } : row
                      ),
                    })
                  }
                />
                <LocalizedInput
                  label="Сноска"
                  multiline
                  value={table.footnote ?? fromPlain("")}
                  onChange={(footnote) =>
                    save({
                      ...page,
                      rateTables: page.rateTables.map((row, i) =>
                        i === tableIndex ? { ...row, footnote } : row
                      ),
                    })
                  }
                />
                <label className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={!!table.wide}
                    onChange={(e) =>
                      save({
                        ...page,
                        rateTables: page.rateTables.map((row, i) =>
                          i === tableIndex ? { ...row, wide: e.target.checked } : row
                        ),
                      })
                    }
                  />
                  На всю ширину
                </label>
              </div>
            ))}
            <button
              type="button"
              className="btn-secondary text-xs"
              onClick={() =>
                save({
                  ...page,
                  rateTables: [
                    ...(page.rateTables || []),
                    {
                      id: `rt-${Date.now()}`,
                      tabId: "rates",
                      title: fromPlain(""),
                      subtitle: fromPlain(""),
                      columns: [fromPlain("Срок"), fromPlain("Ставка")],
                      rows: [[fromPlain(""), fromPlain("")]],
                      footnote: fromPlain(""),
                      wide: false,
                    },
                  ],
                })
              }
            >
              + таблица ставок
            </button>
          </div>

          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Документы (PDF)
          </h3>
          <div className="mb-6 space-y-3">
            {(page.documents || []).map((doc) => (
              <div key={doc.id} className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
                <LocalizedInput
                  label="Название"
                  value={doc.title}
                  onChange={(title) =>
                    save({
                      ...page,
                      documents: page.documents.map((item) =>
                        item.id === doc.id ? { ...item, title } : item
                      ),
                    })
                  }
                />
                <DynamicField label="Ссылка">
                  <input
                    className="field text-sm"
                    value={doc.href}
                    onChange={(e) =>
                      save({
                        ...page,
                        documents: page.documents.map((item) =>
                          item.id === doc.id ? { ...item, href: e.target.value } : item
                        ),
                      })
                    }
                  />
                </DynamicField>
                <button
                  type="button"
                  className="btn-danger mt-2 text-xs"
                  onClick={() =>
                    save({
                      ...page,
                      documents: page.documents.filter((item) => item.id !== doc.id),
                    })
                  }
                >
                  Удалить
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn-secondary text-xs"
              onClick={() =>
                save({
                  ...page,
                  documents: [
                    ...(page.documents || []),
                    { id: `doc-${Date.now()}`, title: fromPlain(""), href: "#" },
                  ],
                })
              }
            >
              + документ
            </button>
          </div>
        </>
      )}

      {!isAuto && !isMicro && page.dealers.length > 0 && (
        <div className="mb-6">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Производители
          </h3>
          <div className="space-y-3">
            {page.dealers.map((item) => (
              <div key={item.id} className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
                <div className="grid gap-2 md:grid-cols-2">
                  <LocalizedInput
                    label="Название"
                    value={item.title}
                    onChange={(title) =>
                      save({
                        ...page,
                        dealers: page.dealers.map((dealer) =>
                          dealer.id === item.id ? { ...dealer, title } : dealer
                        ),
                      })
                    }
                  />
                  <LocalizedInput
                    label="Описание"
                    multiline
                    value={item.text}
                    onChange={(text) =>
                      save({
                        ...page,
                        dealers: page.dealers.map((dealer) =>
                          dealer.id === item.id ? { ...dealer, text } : dealer
                        ),
                      })
                    }
                  />
                </div>
                <SectionImage
                  className="mt-2 h-36"
                  label="Фото автомобиля"
                  src={item.image || ""}
                  onChange={(image) =>
                    save({
                      ...page,
                      dealers: page.dealers.map((dealer) =>
                        dealer.id === item.id ? { ...dealer, image } : dealer
                      ),
                    })
                  }
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {!isAuto && !isMicro && page.related.length > 0 && (
        <div className="mb-6">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Связанные предложения
          </h3>
          <div className="space-y-3">
            {page.related.map((item) => (
              <div key={item.id} className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
                <p className="mb-2 text-sm font-semibold text-slate-700">{item.title.ru || item.id}</p>
                <SectionImage
                  className="h-36"
                  label="Фото предложения"
                  src={item.image || ""}
                  onChange={(image) =>
                    save({
                      ...page,
                      related: page.related.map((offer) =>
                        offer.id === item.id ? { ...offer, image } : offer
                      ),
                    })
                  }
                />
              </div>
            ))}
          </div>
        </div>
      )}
        </>
      )}

      {tab === "app" && (
        <>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Приложение</h3>
      <div className="mb-6 grid gap-3 md:grid-cols-2">
        <LocalizedInput label="Заголовок" value={page.appTitle} onChange={(appTitle) => save({ ...page, appTitle })} />
        <LocalizedInput label="Текст" multiline value={page.appText} onChange={(appText) => save({ ...page, appText })} />
        <LocalizedInput label="Текст кнопки «Скачать»" value={page.appPrimary} onChange={(appPrimary) => save({ ...page, appPrimary })} />
        <LocalizedInput label="Текст кнопки «Все предложения»" value={page.appSecondary} onChange={(appSecondary) => save({ ...page, appSecondary })} />
        <DynamicField label="Ссылка «Скачать приложение»">
          <input
            className="field text-sm"
            placeholder="https://"
            value={page.appPrimaryHref || ""}
            onChange={(e) => save({ ...page, appPrimaryHref: e.target.value })}
          />
        </DynamicField>
        <DynamicField label="Ссылка «Посмотреть все предложения»">
          <input
            className="field text-sm"
            placeholder="https:// или /kredity"
            value={page.appSecondaryHref || ""}
            onChange={(e) => save({ ...page, appSecondaryHref: e.target.value })}
          />
        </DynamicField>
        <SectionImage
          className="h-40 md:col-span-2"
          label="Фото приложения"
          src={page.appImage || ""}
          onChange={(appImage) => save({ ...page, appImage })}
        />
      </div>
        </>
      )}

      {tab === "faq" && (
        <>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Вопросы</h3>
      <LocalizedInput label="Заголовок FAQ" value={page.faqTitle} onChange={(faqTitle) => save({ ...page, faqTitle })} />
      <LocalizedInput label="Кнопка «Показать ещё»" value={page.faqMore} onChange={(faqMore) => save({ ...page, faqMore })} />
      <div className="mb-4 space-y-3">
        {page.faq.map((item) => (
          <div key={item.id} className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
            <LocalizedInput label="Вопрос" value={item.question} onChange={(question) => save({ ...page, faq: page.faq.map((faq) => faq.id === item.id ? { ...faq, question } : faq) })} />
            <LocalizedInput label="Ответ" multiline value={item.answer} onChange={(answer) => save({ ...page, faq: page.faq.map((faq) => faq.id === item.id ? { ...faq, answer } : faq) })} />
          </div>
        ))}
      </div>
        </>
      )}
    </SectionFrame>
  );
}

function RequirementsEditor({
  items,
  onChange,
}: {
  items: RequirementBlock[];
  onChange: (next: RequirementBlock[]) => void;
}) {
  return (
    <div className="mb-6 space-y-3">
      {items.map((block) => (
        <div key={block.id} className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
          <LocalizedInput
            label="Заголовок блока"
            value={block.title}
            onChange={(title) =>
              onChange(items.map((item) => (item.id === block.id ? { ...item, title } : item)))
            }
          />
          {block.items.map((line, index) => (
            <div key={`${block.id}-${index}`} className="mt-2 flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <LocalizedInput
                  label={`Пункт ${index + 1}`}
                  value={line}
                  onChange={(next) =>
                    onChange(
                      items.map((item) =>
                        item.id === block.id
                          ? {
                              ...item,
                              items: item.items.map((row, rowIndex) =>
                                rowIndex === index ? next : row
                              ),
                            }
                          : item
                      )
                    )
                  }
                />
              </div>
              <button
                type="button"
                className="btn-danger mt-6 shrink-0"
                onClick={() =>
                  onChange(
                    items.map((item) =>
                      item.id === block.id
                        ? { ...item, items: item.items.filter((_, i) => i !== index) }
                        : item
                    )
                  )
                }
              >
                ×
              </button>
            </div>
          ))}
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              className="btn-secondary text-xs"
              onClick={() =>
                onChange(
                  items.map((item) =>
                    item.id === block.id
                      ? { ...item, items: [...item.items, fromPlain("")] }
                      : item
                  )
                )
              }
            >
              + Пункт
            </button>
            <button
              type="button"
              className="btn-danger text-xs"
              onClick={() => onChange(items.filter((item) => item.id !== block.id))}
            >
              Удалить блок
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        className="btn-secondary"
        onClick={() =>
          onChange([
            ...items,
            {
              id: `req-${Date.now()}`,
              title: fromPlain(""),
              items: [fromPlain("")],
            },
          ])
        }
      >
        + Блок условий
      </button>
    </div>
  );
}

function BrandsEditor({
  brands,
  onChange,
}: {
  brands: CalcBrand[];
  onChange: (next: CalcBrand[]) => void;
}) {
  return (
    <div className="mb-6">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Вкладки калькулятора (бренды)
      </h3>
      <div className="space-y-3">
        {brands.map((brand) => (
          <div key={brand.id} className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
            <div className="grid gap-2 md:grid-cols-2">
              <LocalizedInput
                label="Название вкладки"
                value={brand.label}
                onChange={(label) =>
                  onChange(brands.map((item) => (item.id === brand.id ? { ...item, label } : item)))
                }
              />
              <LocalizedInput
                label="Подпись ставки"
                value={brand.rateLabel}
                onChange={(rateLabel) =>
                  onChange(
                    brands.map((item) => (item.id === brand.id ? { ...item, rateLabel } : item))
                  )
                }
              />
              <DynamicField label="Ставка (доля)">
                <input
                  className="field text-sm"
                  type="number"
                  step="0.001"
                  value={brand.rate}
                  onChange={(e) =>
                    onChange(
                      brands.map((item) =>
                        item.id === brand.id
                          ? { ...item, rate: Number(e.target.value) }
                          : item
                      )
                    )
                  }
                />
              </DynamicField>
              <NumberField
                label="Лимит кредита (maxLoan), 0 = без лимита"
                value={brand.maxLoan ?? 0}
                onChange={(maxLoan) =>
                  onChange(
                    brands.map((item) =>
                      item.id === brand.id
                        ? { ...item, maxLoan: maxLoan > 0 ? maxLoan : undefined }
                        : item
                    )
                  )
                }
              />
            </div>
            <button
              type="button"
              className="btn-danger mt-2"
              onClick={() => onChange(brands.filter((item) => item.id !== brand.id))}
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="btn-secondary mt-2"
        onClick={() =>
          onChange([
            ...brands,
            {
              id: `brand-${Date.now()}`,
              label: fromPlain(""),
              rate: 0.185,
              rateLabel: fromPlain(""),
            },
          ])
        }
      >
        + Бренд
      </button>
    </div>
  );
}

function ListEditor({
  title,
  items,
  onChange,
  onAdd,
  onRemove,
  withImage,
  withLink,
  max,
}: {
  title: string;
  items: Array<TextItem & { image?: string; href?: string; link?: TextItem["title"] }>;
  onChange: (id: string, next: Partial<TextItem & { image?: string; href?: string; link?: TextItem["title"] }>) => void;
  onAdd: () => void;
  onRemove?: (id: string) => void;
  withImage?: boolean;
  withLink?: boolean;
  max?: number;
}) {
  const canAdd = max == null || items.length < max;
  return (
    <div className="mb-6">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</h3>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
            <div className="grid gap-2 md:grid-cols-2">
              <LocalizedInput label="Заголовок" value={item.title} onChange={(title) => onChange(item.id, { title })} />
              <LocalizedInput label="Текст" value={item.text} onChange={(text) => onChange(item.id, { text })} />
            </div>
            {withLink && (
              <div className="mt-2 grid gap-2 md:grid-cols-2">
                <LocalizedInput
                  label="Текст ссылки"
                  value={item.link || fromPlain("")}
                  onChange={(link) => onChange(item.id, { link })}
                />
                <DynamicField label="Адрес ссылки">
                  <input
                    className="field text-sm"
                    placeholder="https:// или /kredity"
                    value={item.href || ""}
                    onChange={(e) => onChange(item.id, { href: e.target.value })}
                  />
                </DynamicField>
              </div>
            )}
            {withImage && (
              <SectionImage
                className="mt-2 h-28 w-40"
                label="Картинка"
                src={item.image || ""}
                onChange={(image) => onChange(item.id, { image })}
              />
            )}
            {onRemove && (
              <button type="button" className="btn-danger mt-2" onClick={() => onRemove(item.id)}>
                Удалить
              </button>
            )}
          </div>
        ))}
      </div>
      {canAdd ? (
        <button type="button" className="btn-secondary mt-2" onClick={onAdd}>
          + {title}
        </button>
      ) : (
        <p className="mt-2 text-sm text-slate-500">Максимум {max} блоков</p>
      )}
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <DynamicField label={label}>
      <input
        className="field text-sm"
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </DynamicField>
  );
}
