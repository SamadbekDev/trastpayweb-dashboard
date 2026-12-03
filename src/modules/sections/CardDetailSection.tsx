"use client";

import { useState, type ReactNode } from "react";
import {
  useContent,
  useDisplayL,
  fromPlain,
  type CardDetails,
  type CardsConfig,
} from "@/modules/content";
import { createDefaultCards } from "@/modules/content/defaultCards";
import { createCardDetailsFromProduct } from "@/modules/content/emptyCardDetails";
import { useI18n } from "@/i18n/useI18n";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionImage, SectionTabs } from "./primitives";

type CardTab = "hero" | "steps" | "faq";

const CARD_TABS: ReadonlyArray<{ id: CardTab; label: string }> = [
  { id: "hero", label: "Hero и условия" },
  { id: "steps", label: "Шаги" },
  { id: "faq", label: "FAQ" },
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

/**
 * Texts of one card page. Breadcrumbs, «Вам также подойдёт», the virtual-card block
 * and the offices map are built by the site (offices from «Офисы и банкоматы»).
 */
export function CardDetailSection({ productId }: Props) {
  const { content, setContent } = useContent();
  const { t } = useI18n();
  const d = useDisplayL();
  const [tab, setTab] = useState<CardTab>("hero");
  const section = (content.cards ?? createDefaultCards()) as CardsConfig;
  const product = section.products.find((item) => item.id === productId);

  if (!product) return null;

  const details: CardDetails =
    (product.details as CardDetails | undefined) ??
    createCardDetailsFromProduct(product);

  function patchDetails(next: Partial<CardDetails>) {
    const merged = { ...details, ...next };
    setContent({
      ...content,
      cards: {
        ...section,
        products: section.products.map((item) => {
          if (item.id !== productId) return item;
          const image =
            typeof next.heroImage === "string" ? next.heroImage : item.image;
          return { ...item, image, details: merged };
        }),
      },
    });
  }

  return (
    <SectionFrame title={d(product.title) || "Страница карты"}>
      <SectionTabs tabs={CARD_TABS} active={tab} onChange={setTab} />
      <div className="space-y-4">
        {tab === "hero" && (
          <>
        <Block title={t("depositBlockHero")}>
          <LocalizedInput
            label="Заголовок баннера"
            className="field text-xl font-bold"
            value={details.heroTitle}
            onChange={(heroTitle) => patchDetails({ heroTitle })}
          />
          <LocalizedInput
            label="Подзаголовок баннера"
            multiline
            value={details.heroSubtitle}
            onChange={(heroSubtitle) => patchDetails({ heroSubtitle })}
          />
          <SectionImage
            className="h-40"
            label="Картинка баннера"
            src={details.heroImage}
            onChange={(heroImage) => patchDetails({ heroImage })}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <LocalizedInput
              label="Текст основной кнопки"
              value={details.heroPrimaryCta}
              onChange={(heroPrimaryCta) => patchDetails({ heroPrimaryCta })}
            />
            <DynamicField label="Ссылка основной кнопки">
              <input
                className="field"
                value={details.heroPrimaryHref}
                onChange={(e) =>
                  patchDetails({ heroPrimaryHref: e.target.value })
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
                    label={`Bullet ${index + 1}`}
                    value={bullet}
                    onChange={(value) =>
                      patchDetails({
                        heroBullets: details.heroBullets.map((item, i) =>
                          i === index ? value : item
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

        <Block title={t("depositBlockHighlights")}>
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
                label={`Value ${index + 1}`}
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
                    highlights: details.highlights.filter((h) => h.id !== item.id),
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
                    icon: "rate",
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

        {tab === "steps" && (
          <>
        <Block title="Как открыть карту">
          <LocalizedInput
            label="Заголовок шагов"
            value={details.stepsTitle}
            onChange={(stepsTitle) => patchDetails({ stepsTitle })}
          />
          {details.steps.map((item, index) => (
            <StepFields
              key={item.id}
              index={index}
              item={item}
              onChange={(next) =>
                patchDetails({
                  steps: details.steps.map((step) =>
                    step.id === item.id ? next : step
                  ),
                })
              }
              onDelete={() =>
                patchDetails({
                  steps: details.steps.filter((step) => step.id !== item.id),
                })
              }
            />
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              patchDetails({
                steps: [
                  ...details.steps,
                  {
                    id: createItemId("step"),
                    number: String(details.steps.length + 1),
                    title: fromPlain(""),
                    description: fromPlain(""),
                    linkText: fromPlain(""),
                    href: "#",
                  },
                ],
              })
            }
          >
            + Шаг
          </button>
        </Block>

          </>
        )}

        {tab === "faq" && (
          <>
        <Block title={t("depositBlockFaq")}>
          <LocalizedInput
            label="Заголовок"
            value={details.faqTitle}
            onChange={(faqTitle) => patchDetails({ faqTitle })}
          />
          {details.faq.map((item, index) => (
            <div key={item.id} className="space-y-2 rounded-lg bg-slate-50 p-3">
              <LocalizedInput
                label={`Question ${index + 1}`}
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

function StepFields({
  item,
  index,
  onChange,
  onDelete,
}: {
  item: CardDetails["steps"][number];
  index: number;
  onChange: (next: CardDetails["steps"][number]) => void;
  onDelete: () => void;
}) {
  return (
    <div className="space-y-2 rounded-lg bg-slate-50 p-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <DynamicField label="Номер">
          <input
            className="field text-sm"
            value={item.number}
            onChange={(e) => onChange({ ...item, number: e.target.value })}
          />
        </DynamicField>
        <LocalizedInput
          label={`Title ${index + 1}`}
          value={item.title}
          onChange={(title) => onChange({ ...item, title })}
        />
      </div>
      <LocalizedInput
        label="Описание"
        multiline
        value={item.description}
        onChange={(description) => onChange({ ...item, description })}
      />
      <LocalizedInput
        label="Текст ссылки"
        value={item.linkText}
        onChange={(linkText) => onChange({ ...item, linkText })}
      />
      <DynamicField label="Ссылка">
        <input
          className="field text-sm"
          value={item.href ?? ""}
          onChange={(e) => onChange({ ...item, href: e.target.value })}
        />
      </DynamicField>
      <button type="button" className="btn-danger" onClick={onDelete}>
        Удалить
      </button>
    </div>
  );
}
