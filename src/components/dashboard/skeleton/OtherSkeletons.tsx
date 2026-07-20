"use client";

import { staticHeaderContent } from "@/data/mock-content";
import { useContent } from "../ContentProvider";
import { ColorPicker } from "../ui/ColorPicker";
import {
  DynamicField,
  SkeletonBar,
  SkeletonImage,
  SkeletonSection,
} from "./SkeletonPrimitives";

function uid() {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function HeaderLockedSkeleton() {
  const header = staticHeaderContent;

  return (
    <SkeletonSection title="Шапка (Header)" locked>
      <div className="space-y-3 rounded-xl bg-white/60 px-4 py-3 ring-1 ring-slate-200">
        <div className="flex min-h-[56px] flex-wrap items-center gap-4">
          {header.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={header.logo}
              alt={header.logoText}
              className="h-10 w-28 object-contain"
            />
          ) : (
            <SkeletonImage className="h-10 w-28" label="Logo" />
          )}
          <span className="text-sm font-bold text-slate-800">{header.logoText}</span>
          <div className="flex flex-1 flex-wrap gap-2">
            {header.navItems.map((item) => (
              <span
                key={item.id}
                className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold uppercase text-slate-600"
              >
                {item.label}
              </span>
            ))}
          </div>
          <span className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white">
            {header.loginButtonText}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">
            {header.language}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-3">
          {header.secondaryNav.map((item) => (
            <span
              key={item.id}
              className="text-xs font-medium text-slate-500"
            >
              {item.label}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {header.utilityLinks.map((item) => (
            <span
              key={item.id}
              className="text-[10px] font-semibold uppercase text-slate-400"
            >
              {item.label}
            </span>
          ))}
          <span className="text-[10px] font-semibold uppercase text-slate-400">
            {header.menuButtonText}
          </span>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Шапка не редактируется в CMS — контент берётся только из статического JSON.
      </p>
    </SkeletonSection>
  );
}

export function CalculatorLockedSkeleton() {
  return (
    <SkeletonSection title="Калькулятор вклада" locked>
      <div className="grid min-h-[300px] gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-xl bg-white/70 p-4 ring-1 ring-slate-200">
          <SkeletonBar className="h-4 w-40" />
          <SkeletonBar className="h-10 w-full rounded-lg" />
          <SkeletonBar className="h-10 w-full rounded-lg" />
          <SkeletonBar className="h-10 w-full rounded-lg" />
          <SkeletonBar className="h-8 w-48 rounded-lg" />
        </div>
        <div className="space-y-3 rounded-xl bg-white/70 p-4 ring-1 ring-slate-200">
          <SkeletonBar className="h-4 w-56" />
          <SkeletonBar className="h-12 w-3/4 rounded-lg" />
          <SkeletonBar className="h-10 w-full rounded-lg" />
          <SkeletonBar className="h-12 w-full rounded-xl" />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Калькулятор вклада заблокирован — функционал и тексты формы не меняются
        через дашборд.
      </p>
    </SkeletonSection>
  );
}

export function CalculatorTabsSkeleton() {
  const { content, setContent } = useContent();
  const section = content.calculatorTabs;

  return (
    <SkeletonSection title={section.title}>
      <DynamicField label="Section Title">
        <input
          className="field text-xl font-bold"
          value={section.title}
          onChange={(e) =>
            setContent({
              ...content,
              calculatorTabs: { ...section, title: e.target.value },
            })
          }
        />
      </DynamicField>
      <div className="mt-4 flex flex-wrap gap-2">
        {section.tabs.map((tab) => (
          <div
            key={tab.id}
            className="flex items-center gap-2 rounded-full bg-white px-3 py-2 ring-1 ring-slate-200"
          >
            <input
              className="bg-transparent text-sm outline-none"
              value={tab.label}
              onChange={(e) =>
                setContent({
                  ...content,
                  calculatorTabs: {
                    ...section,
                    tabs: section.tabs.map((t) =>
                      t.id === tab.id ? { ...t, label: e.target.value } : t
                    ),
                  },
                })
              }
            />
            <button
              type="button"
              className="text-xs text-red-500"
              onClick={() =>
                setContent({
                  ...content,
                  calculatorTabs: {
                    ...section,
                    tabs: section.tabs.filter((t) => t.id !== tab.id),
                  },
                })
              }
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn-secondary"
          onClick={() =>
            setContent({
              ...content,
              calculatorTabs: {
                ...section,
                tabs: [...section.tabs, { id: uid(), label: "Новый таб" }],
              },
            })
          }
        >
          + Таб
        </button>
      </div>
    </SkeletonSection>
  );
}

export function DepositStepsSkeleton() {
  const { content, setContent } = useContent();
  const section = content.depositSteps;

  return (
    <SkeletonSection title={section.title}>
      <DynamicField label="Section Title">
        <input
          className="field text-xl font-bold"
          value={section.title}
          onChange={(e) =>
            setContent({
              ...content,
              depositSteps: { ...section, title: e.target.value },
            })
          }
        />
      </DynamicField>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {section.steps.map((step) => (
          <div
            key={step.id}
            className="min-h-[160px] rounded-xl bg-white p-4 ring-1 ring-slate-200"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-sm font-bold text-white">
              {step.number}
            </div>
            <DynamicField label="Step Text">
              <textarea
                className="field min-h-[80px] text-sm"
                value={step.text}
                onChange={(e) =>
                  setContent({
                    ...content,
                    depositSteps: {
                      ...section,
                      steps: section.steps.map((s) =>
                        s.id === step.id ? { ...s, text: e.target.value } : s
                      ),
                    },
                  })
                }
              />
            </DynamicField>
          </div>
        ))}
      </div>
    </SkeletonSection>
  );
}

export function ServicesSkeleton() {
  const { content, setContent } = useContent();
  const s = content.services;

  return (
    <SkeletonSection title={s.title}>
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
                          c.id === row.id
                            ? { ...c, code: e.target.value }
                            : c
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
                          c.id === row.id
                            ? { ...c, sell: e.target.value }
                            : c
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
                        c.id === card.id
                          ? { ...c, title: e.target.value }
                          : c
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
    </SkeletonSection>
  );
}

export function InstantCardSkeleton() {
  const { content, setContent } = useContent();
  const section = content.instantCard;

  return (
    <SkeletonSection title={section.title}>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <DynamicField label="Title">
          <input
            className="field text-xl font-bold"
            value={section.title}
            onChange={(e) =>
              setContent({
                ...content,
                instantCard: { ...section, title: e.target.value },
              })
            }
          />
        </DynamicField>
        <DynamicField label="Subtitle">
          <input
            className="field"
            value={section.subtitle}
            onChange={(e) =>
              setContent({
                ...content,
                instantCard: { ...section, subtitle: e.target.value },
              })
            }
          />
        </DynamicField>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <SkeletonImage
            className="mb-3 h-48"
            label="Card Image"
            src={section.image}
            onChange={(image) =>
              setContent({
                ...content,
                instantCard: { ...section, image },
              })
            }
          />
          <input
            className="field"
            value={section.image}
            onChange={(e) =>
              setContent({
                ...content,
                instantCard: { ...section, image: e.target.value },
              })
            }
            placeholder="Image URL"
          />
        </div>
        <div className="space-y-3">
          {section.features.map((f) => (
            <div
              key={f.id}
              className="rounded-xl bg-white p-3 ring-1 ring-slate-200"
            >
              <input
                className="field mb-2 font-semibold"
                value={f.title}
                onChange={(e) =>
                  setContent({
                    ...content,
                    instantCard: {
                      ...section,
                      features: section.features.map((x) =>
                        x.id === f.id ? { ...x, title: e.target.value } : x
                      ),
                    },
                  })
                }
              />
              <textarea
                className="field min-h-[60px] text-sm"
                value={f.description}
                onChange={(e) =>
                  setContent({
                    ...content,
                    instantCard: {
                      ...section,
                      features: section.features.map((x) =>
                        x.id === f.id
                          ? { ...x, description: e.target.value }
                          : x
                      ),
                    },
                  })
                }
              />
            </div>
          ))}
        </div>
      </div>
    </SkeletonSection>
  );
}

export function MobileAppSkeleton() {
  const { content, setContent } = useContent();
  const m = content.mobileApp;

  return (
    <SkeletonSection title={m.title}>
      <div
        className="grid min-h-[300px] gap-4 rounded-xl p-4 lg:grid-cols-2"
        style={{ backgroundColor: m.backgroundColor }}
      >
        <div className="space-y-3">
          <DynamicField label="Title">
            <input
              className="field text-xl font-bold"
              value={m.title}
              onChange={(e) =>
                setContent({
                  ...content,
                  mobileApp: { ...m, title: e.target.value },
                })
              }
            />
          </DynamicField>
          <DynamicField label="Promo Text">
            <textarea
              className="field min-h-[70px]"
              value={m.promoText}
              onChange={(e) =>
                setContent({
                  ...content,
                  mobileApp: { ...m, promoText: e.target.value },
                })
              }
            />
          </DynamicField>
          <DynamicField label="Background Color">
            <ColorPicker
              value={m.backgroundColor}
              onChange={(backgroundColor) =>
                setContent({
                  ...content,
                  mobileApp: { ...m, backgroundColor },
                })
              }
            />
          </DynamicField>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              className="field"
              value={m.androidButtonText}
              onChange={(e) =>
                setContent({
                  ...content,
                  mobileApp: { ...m, androidButtonText: e.target.value },
                })
              }
            />
            <input
              className="field"
              value={m.iosButtonText}
              onChange={(e) =>
                setContent({
                  ...content,
                  mobileApp: { ...m, iosButtonText: e.target.value },
                })
              }
            />
          </div>
          <SkeletonImage
            className="h-28"
            label="App Icon"
            src={m.icon}
            onChange={(icon) =>
              setContent({ ...content, mobileApp: { ...m, icon } })
            }
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {m.mockups.map((url, idx) => (
            <div key={idx}>
              <SkeletonImage
                className="mb-2 h-48"
                label={`Mockup ${idx + 1}`}
                src={url}
                onChange={(next) => {
                  const mockups = [...m.mockups];
                  mockups[idx] = next;
                  setContent({ ...content, mobileApp: { ...m, mockups } });
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </SkeletonSection>
  );
}
