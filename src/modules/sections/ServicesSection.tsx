"use client";

import { useContent, useDisplayL } from "@/modules/content";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame } from "./primitives";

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
          <div className="mt-3 space-y-3">
            {s.currencies.map((row) => (
              <div key={row.id} className="space-y-2 rounded-lg bg-slate-50 p-2">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <DynamicField label="Code">
                    <input
                      className="field"
                      value={row.code}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          services: {
                            ...s,
                            currencies: s.currencies.map((c) =>
                              c.id === row.id
                                ? { ...c, code: e.target.value }
                                : c
                            ),
                          },
                        })
                      }
                    />
                  </DynamicField>
                  <DynamicField label="Sell">
                    <input
                      className="field"
                      value={row.sell}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          services: {
                            ...s,
                            currencies: s.currencies.map((c) =>
                              c.id === row.id
                                ? { ...c, sell: e.target.value }
                                : c
                            ),
                          },
                        })
                      }
                    />
                  </DynamicField>
                  <DynamicField label="Buy">
                    <input
                      className="field"
                      value={row.buy}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          services: {
                            ...s,
                            currencies: s.currencies.map((c) =>
                              c.id === row.id
                                ? { ...c, buy: e.target.value }
                                : c
                            ),
                          },
                        })
                      }
                    />
                  </DynamicField>
                </div>
                <LocalizedInput
                  label="Currency name"
                  className="field text-sm"
                  value={row.name}
                  onChange={(name) =>
                    setContent({
                      ...content,
                      services: {
                        ...s,
                        currencies: s.currencies.map((c) =>
                          c.id === row.id ? { ...c, name } : c
                        ),
                      },
                    })
                  }
                />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          {s.cards.map((card) => (
            <div
              key={card.id}
              className="space-y-2 rounded-xl bg-white p-3 ring-1 ring-slate-200"
            >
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
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
