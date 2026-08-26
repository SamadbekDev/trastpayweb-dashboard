"use client";

import { useContent, useDisplayL } from "@/modules/content";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionImage } from "./primitives";

export function ServicesSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const s = content.services;

  return (
    <SectionFrame title={d(s.title)}>
      <LocalizedInput
        label="Section Title"
        className="field text-xl font-bold"
        value={s.title}
        onChange={(title) =>
          setContent({
            ...content,
            services: { ...s, title },
          })
        }
      />
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
          <LocalizedInput
            label="Rates Title"
            className="field font-semibold"
            value={s.ratesTitle}
            onChange={(ratesTitle) =>
              setContent({
                ...content,
                services: { ...s, ratesTitle },
              })
            }
          />
          <p className="mt-2 text-[11px] text-slate-500">
            Код, название и курсы валют приходят из внешнего API и здесь не
            редактируются.
          </p>
          <div className="mt-3 space-y-3">
            {s.currencies.map((row) => (
              <div key={row.id} className="space-y-2 rounded-lg bg-slate-50 p-2">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <DynamicField label="Code (API)">
                    <input
                      className="field bg-slate-100 text-slate-500"
                      value={row.code}
                      disabled
                      readOnly
                    />
                  </DynamicField>
                  <DynamicField label="Sell (API)">
                    <input
                      className="field bg-slate-100 text-slate-500"
                      value={row.sell}
                      disabled
                      readOnly
                    />
                  </DynamicField>
                  <DynamicField label="Buy (API)">
                    <input
                      className="field bg-slate-100 text-slate-500"
                      value={row.buy}
                      disabled
                      readOnly
                    />
                  </DynamicField>
                </div>
                <DynamicField label="Currency name (API)">
                  <input
                    className="field bg-slate-100 text-sm text-slate-500"
                    value={d(row.name)}
                    disabled
                    readOnly
                  />
                </DynamicField>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
            <LocalizedInput
              label="Больше валют — текст"
              className="field font-semibold"
              value={s.moreCurrenciesText}
              onChange={(moreCurrenciesText) =>
                setContent({
                  ...content,
                  services: { ...s, moreCurrenciesText },
                })
              }
            />
            <DynamicField label="Больше валют — ссылка">
              <input
                className="field"
                value={s.moreCurrenciesHref ?? ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    services: { ...s, moreCurrenciesHref: e.target.value },
                  })
                }
                placeholder="https://…"
              />
            </DynamicField>
            <LocalizedInput
              label="Нижний текст (disclaimer)"
              className="field text-sm"
              multiline
              rows={4}
              value={s.ratesDisclaimer}
              onChange={(ratesDisclaimer) =>
                setContent({
                  ...content,
                  services: { ...s, ratesDisclaimer },
                })
              }
            />
            <LocalizedInput
              label="Текст ссылки в disclaimer (по ссылке)"
              className="field text-sm"
              value={s.ratesDisclaimerLinkText}
              onChange={(ratesDisclaimerLinkText) =>
                setContent({
                  ...content,
                  services: { ...s, ratesDisclaimerLinkText },
                })
              }
            />
            <DynamicField label="Ссылка disclaimer (по ссылке)">
              <input
                className="field"
                value={s.ratesDisclaimerLinkHref ?? ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    services: {
                      ...s,
                      ratesDisclaimerLinkHref: e.target.value,
                    },
                  })
                }
                placeholder="https://…"
              />
            </DynamicField>
          </div>
        </div>
        <div className="space-y-3">
          {s.cards.map((card) => (
            <div
              key={card.id}
              className="grid gap-3 rounded-xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-[1fr_auto]"
            >
              <div className="space-y-2">
                <LocalizedInput
                  label="Card title"
                  className="field font-semibold"
                  value={card.title}
                  onChange={(title) =>
                    setContent({
                      ...content,
                      services: {
                        ...s,
                        cards: s.cards.map((c) =>
                          c.id === card.id ? { ...c, title } : c
                        ),
                      },
                    })
                  }
                />
                <LocalizedInput
                  label="Card description"
                  className="field text-sm"
                  value={card.description}
                  onChange={(description) =>
                    setContent({
                      ...content,
                      services: {
                        ...s,
                        cards: s.cards.map((c) =>
                          c.id === card.id ? { ...c, description } : c
                        ),
                      },
                    })
                  }
                />
                <DynamicField label="Link URL">
                  <input
                    className="field text-sm"
                    value={card.href ?? ""}
                    placeholder="https://…"
                    onChange={(e) =>
                      setContent({
                        ...content,
                        services: {
                          ...s,
                          cards: s.cards.map((c) =>
                            c.id === card.id
                              ? { ...c, href: e.target.value }
                              : c
                          ),
                        },
                      })
                    }
                  />
                </DynamicField>
              </div>
              <div className="w-full sm:w-28">
                <SectionImage
                  className="h-24 w-full sm:h-28 sm:w-28"
                  label="Icon"
                  src={card.icon || undefined}
                  onChange={(icon) =>
                    setContent({
                      ...content,
                      services: {
                        ...s,
                        cards: s.cards.map((c) =>
                          c.id === card.id ? { ...c, icon } : c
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
    </SectionFrame>
  );
}
