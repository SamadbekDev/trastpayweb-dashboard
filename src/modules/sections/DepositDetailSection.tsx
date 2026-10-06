"use client";

import type { ReactNode } from "react";
import {
  useContent,
  useDisplayL,
  fromPlain,
  createDepositDetailsFromProduct,
  type DepositDetails,
} from "@/modules/content";
import { useI18n } from "@/i18n/useI18n";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionImage } from "./primitives";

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
        products: section.products.map((item) =>
          item.id === productId ? { ...item, details: merged } : item
        ),
      },
    });
  }

  return (
    <SectionFrame title={d(product.title) || "Страница вклада"}>
      <div className="space-y-4">
        <Block title={t("depositBlockHero")}>
          <LocalizedInput
            label="Hero title"
            className="field text-xl font-bold"
            value={details.heroTitle}
            onChange={(heroTitle) => patchDetails({ heroTitle })}
          />
          <LocalizedInput
            label="Hero subtitle"
            multiline
            value={details.heroSubtitle}
            onChange={(heroSubtitle) => patchDetails({ heroSubtitle })}
          />
          <SectionImage
            className="h-40"
            label="Hero image"
            src={details.heroImage}
            onChange={(heroImage) => patchDetails({ heroImage })}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <LocalizedInput
              label="Primary CTA"
              value={details.heroPrimaryCta}
              onChange={(heroPrimaryCta) => patchDetails({ heroPrimaryCta })}
            />
            <DynamicField label="Primary URL">
              <input
                className="field"
                value={details.heroPrimaryHref ?? ""}
                onChange={(e) =>
                  patchDetails({ heroPrimaryHref: e.target.value })
                }
              />
            </DynamicField>
            <LocalizedInput
              label="Secondary CTA"
              value={details.heroSecondaryCta}
              onChange={(heroSecondaryCta) =>
                patchDetails({ heroSecondaryCta })
              }
            />
            <DynamicField label="Secondary URL">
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
                    label={`Bullet ${index + 1}`}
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

        <Block title={t("depositBlockHighlights")}>
          {details.highlights.map((item, index) => (
            <div
              key={item.id}
              className="grid gap-2 rounded-lg bg-slate-50 p-3 sm:grid-cols-2"
            >
              <DynamicField label="Icon">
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
                label="Label"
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

        <Block title={t("depositBlockBenefits")}>
          {details.benefits.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
              <LocalizedInput
                label={`Title ${index + 1}`}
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
                label="Description"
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
                label="Extra"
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
                <DynamicField label="Extra URL">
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
                <DynamicField label="Variant">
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
                className="h-28"
                label="Image"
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

        <Block title={t("depositBlockSteps")}>
          <LocalizedInput
            label="Steps title"
            value={details.stepsTitle}
            onChange={(stepsTitle) => patchDetails({ stepsTitle })}
          />
          {details.steps.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
              <div className="grid gap-2 sm:grid-cols-2">
                <DynamicField label="Number">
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
                  label={`Title ${index + 1}`}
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
                label="Description"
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
                label="Link text"
                value={item.linkText}
                onChange={(linkText) =>
                  patchDetails({
                    steps: details.steps.map((s) =>
                      s.id === item.id ? { ...s, linkText } : s
                    ),
                  })
                }
              />
              <DynamicField label="URL">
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

        <Block title={t("depositBlockCalculator")}>
          <LocalizedInput
            label="Title"
            value={details.calculatorTitle}
            onChange={(calculatorTitle) => patchDetails({ calculatorTitle })}
          />
          <LocalizedInput
            label="Rate caption"
            value={details.calculatorRateCaption}
            onChange={(calculatorRateCaption) =>
              patchDetails({ calculatorRateCaption })
            }
          />
          <SectionImage
            className="h-36"
            label="Calculator image"
            src={details.calculatorImage}
            onChange={(calculatorImage) => patchDetails({ calculatorImage })}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(
              [
                ["calculatorRate", "Rate"],
                ["calculatorMin", "Min"],
                ["calculatorMax", "Max"],
                ["calculatorDefault", "Default"],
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
            <DynamicField label="Currency">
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
          {details.calculatorTerms.map((term) => (
            <div
              key={term.id}
              className="grid gap-2 rounded-lg bg-slate-50 p-3 sm:grid-cols-[1fr_1fr_auto]"
            >
              <DynamicField label="Months">
                <input
                  type="number"
                  className="field text-sm"
                  value={term.months}
                  onChange={(e) =>
                    patchDetails({
                      calculatorTerms: details.calculatorTerms.map((t) =>
                        t.id === term.id
                          ? { ...t, months: Number(e.target.value) || 0 }
                          : t
                      ),
                    })
                  }
                />
              </DynamicField>
              <DynamicField label="Rate">
                <input
                  type="number"
                  className="field text-sm"
                  value={term.rate}
                  onChange={(e) =>
                    patchDetails({
                      calculatorTerms: details.calculatorTerms.map((t) =>
                        t.id === term.id
                          ? { ...t, rate: Number(e.target.value) || 0 }
                          : t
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
                      (t) => t.id !== term.id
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

        <Block title={t("depositBlockConditions")}>
          <LocalizedInput
            label="Title"
            value={details.conditionsTitle}
            onChange={(conditionsTitle) => patchDetails({ conditionsTitle })}
          />
          {details.conditions.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
              <LocalizedInput
                label={`Label ${index + 1}`}
                value={item.label}
                onChange={(label) =>
                  patchDetails({
                    conditions: details.conditions.map((c) =>
                      c.id === item.id ? { ...c, label } : c
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Value"
                value={item.value}
                onChange={(value) =>
                  patchDetails({
                    conditions: details.conditions.map((c) =>
                      c.id === item.id ? { ...c, value } : c
                    ),
                  })
                }
              />
              <LocalizedInput
                label="Hint"
                value={item.hint ?? fromPlain("")}
                onChange={(hint) =>
                  patchDetails({
                    conditions: details.conditions.map((c) =>
                      c.id === item.id ? { ...c, hint } : c
                    ),
                  })
                }
              />
              <button
                type="button"
                className="btn-danger"
                onClick={() =>
                  patchDetails({
                    conditions: details.conditions.filter(
                      (c) => c.id !== item.id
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
                conditions: [
                  ...details.conditions,
                  {
                    id: createItemId("cd"),
                    label: fromPlain(""),
                    value: fromPlain(""),
                    hint: fromPlain(""),
                  },
                ],
              })
            }
          >
            {t("depositAddCondition")}
          </button>
        </Block>

        <Block title={t("depositBlockDocuments")}>
          <LocalizedInput
            label="Title"
            value={details.documentsTitle}
            onChange={(documentsTitle) => patchDetails({ documentsTitle })}
          />
          {details.documents.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
              <LocalizedInput
                label={`Title ${index + 1}`}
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
                label="Date"
                value={item.date}
                onChange={(date) =>
                  patchDetails({
                    documents: details.documents.map((doc) =>
                      doc.id === item.id ? { ...doc, date } : doc
                    ),
                  })
                }
              />
              <DynamicField label="URL">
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
                    date: fromPlain(""),
                    href: "",
                  },
                ],
              })
            }
          >
            {t("depositAddDocument")}
          </button>
          <p className="pt-2 text-[10px] font-semibold uppercase text-slate-400">
            Ссылки на документы
          </p>
          {details.documentLinks.map((item, index) => (
            <div
              key={item.id}
              className="grid gap-2 rounded-lg bg-slate-50 p-3 sm:grid-cols-[1fr_1fr_auto]"
            >
              <LocalizedInput
                label={`Link ${index + 1}`}
                value={item.label}
                onChange={(label) =>
                  patchDetails({
                    documentLinks: details.documentLinks.map((link) =>
                      link.id === item.id ? { ...link, label } : link
                    ),
                  })
                }
              />
              <DynamicField label="URL">
                <input
                  className="field text-sm"
                  value={item.href}
                  onChange={(e) =>
                    patchDetails({
                      documentLinks: details.documentLinks.map((link) =>
                        link.id === item.id
                          ? { ...link, href: e.target.value }
                          : link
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
                    documentLinks: details.documentLinks.filter(
                      (link) => link.id !== item.id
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
                documentLinks: [
                  ...details.documentLinks,
                  {
                    id: createItemId("dl"),
                    label: fromPlain(""),
                    href: "#",
                  },
                ],
              })
            }
          >
            {t("depositAddDocumentLink")}
          </button>
        </Block>

        <Block title={t("depositBlockOffices")}>
          <LocalizedInput
            label="Title"
            value={details.officesTitle}
            onChange={(officesTitle) => patchDetails({ officesTitle })}
          />
          <LocalizedInput
            label="City"
            value={details.city}
            onChange={(city) => patchDetails({ city })}
          />
          <DynamicField label="Map embed URL">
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
                label={`Name ${index + 1}`}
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
                label="Address"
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
                label="Hours"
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
                label={`ATM ${index + 1}`}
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
                label="Address"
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
                label="Hours"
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

        <Block title={t("depositBlockFaq")}>
          <LocalizedInput
            label="Title"
            value={details.faqTitle}
            onChange={(faqTitle) => patchDetails({ faqTitle })}
          />
          <LocalizedInput
            label="More text"
            value={details.faqMoreText}
            onChange={(faqMoreText) => patchDetails({ faqMoreText })}
          />
          {details.faq.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 rounded-lg bg-slate-50 p-3"
            >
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
                label="Answer"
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
      </div>
    </SectionFrame>
  );
}