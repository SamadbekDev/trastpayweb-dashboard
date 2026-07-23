"use client";

import { useContent } from "@/modules/content";
import { DynamicField, SectionFrame } from "./primitives";

export function ServicesSection() {
  const { content, setContent } = useContent();
  const s = content.services;

  return (
    <SectionFrame title={s.title}>
      <DynamicField label="Section Title">
        <input
          className="field text-xl font-bold"
          value={s.title}
          onChange={(e) =>
            setContent({
              ...content,
              services: { ...s, title: e.target.value },
            })
          }
        />
      </DynamicField>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
          <DynamicField label="Rates Title">
            <input
              className="field font-semibold"
              value={s.ratesTitle}
              onChange={(e) =>
                setContent({
                  ...content,
                  services: { ...s, ratesTitle: e.target.value },
                })
              }
            />
          </DynamicField>
          <div className="mt-3 space-y-2">
            {s.currencies.map((row) => (
              <div key={row.id} className="grid grid-cols-4 gap-2">
                <input
                  className="field"
                  value={row.code}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      services: {
                        ...s,
                        currencies: s.currencies.map((c) =>
                          c.id === row.id ? { ...c, code: e.target.value } : c
                        ),
                      },
                    })
                  }
                />
                <input
                  className="field col-span-1"
                  value={row.sell}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      services: {
                        ...s,
                        currencies: s.currencies.map((c) =>
                          c.id === row.id ? { ...c, sell: e.target.value } : c
                        ),
                      },
                    })
                  }
                />
                <input
                  className="field"
                  value={row.buy}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      services: {
                        ...s,
                        currencies: s.currencies.map((c) =>
                          c.id === row.id ? { ...c, buy: e.target.value } : c
                        ),
                      },
                    })
                  }
                />
                <span className="self-center text-xs text-slate-400">
                  {row.name}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          {s.cards.map((card) => (
            <div
              key={card.id}
              className="rounded-xl bg-white p-3 ring-1 ring-slate-200"
            >
              <input
                className="field mb-2 font-semibold"
                value={card.title}
                onChange={(e) =>
                  setContent({
                    ...content,
                    services: {
                      ...s,
                      cards: s.cards.map((c) =>
                        c.id === card.id ? { ...c, title: e.target.value } : c
                      ),
                    },
                  })
                }
              />
              <input
                className="field text-sm"
                value={card.description}
                onChange={(e) =>
                  setContent({
                    ...content,
                    services: {
                      ...s,
                      cards: s.cards.map((c) =>
                        c.id === card.id
                          ? { ...c, description: e.target.value }
                          : c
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
