"use client";

import { useState } from "react";
import { emptyL, useContent } from "@/modules/content";
import type { Requisites } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionImage, SectionTabs } from "./primitives";

type FooterTab = "general" | "social" | "requisites";

const FOOTER_TABS: ReadonlyArray<{ id: FooterTab; label: string }> = [
  { id: "general", label: "Телефоны и копирайт" },
  { id: "social", label: "Соцсети" },
  { id: "requisites", label: "Реквизиты банка" },
];

const REQUISITE_FIELDS: ReadonlyArray<[Exclude<keyof Requisites, "address" | "workHours">, string]> = [
  ["callCenter", "Колл-центр (также телефон в шапке сайта)"],
  ["helpline", "Телефон доверия"],
  ["fax", "Факс"],
  ["email", "E-mail"],
  ["mfo", "МФО"],
  ["inn", "ИНН"],
  ["oked", "ОКЭД"],
  ["swift", "SWIFT"],
];

/**
 * «Контакты и реквизиты»: the footer of every page, the phone in the header and
 * the /kontakty page read the same data. Menu columns, store buttons (from
 * «Мобильное приложение») and fixed captions are not edited here.
 */
export function FooterSection() {
  const { content, setContent } = useContent();
  const [tab, setTab] = useState<FooterTab>("general");
  const footer = content.footer;

  function patch(p: Partial<typeof footer>) {
    setContent({ ...content, footer: { ...footer, ...p } });
  }

  function patchRequisites(p: Partial<Requisites>) {
    patch({ requisites: { ...footer.requisites, ...p } });
  }

  return (
    <SectionFrame title="Контакты и реквизиты">
      <SectionTabs tabs={FOOTER_TABS} active={tab} onChange={setTab} />

      {tab === "general" && (
        <>
          <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">
            Телефоны в подвале
          </h3>
          <div className="mb-6 space-y-2">
            {footer.phones.map((phone) => (
              <div
                key={phone.id}
                className="grid gap-2 rounded-lg bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-[14rem_1fr_auto]"
              >
                <DynamicField label="Номер">
                  <input
                    className="field text-sm"
                    value={phone.number}
                    onChange={(e) =>
                      patch({
                        phones: footer.phones.map((p) =>
                          p.id === phone.id ? { ...p, number: e.target.value } : p
                        ),
                      })
                    }
                  />
                </DynamicField>
                <LocalizedInput
                  label="Примечание"
                  value={phone.note}
                  onChange={(note) =>
                    patch({
                      phones: footer.phones.map((p) =>
                        p.id === phone.id ? { ...p, note } : p
                      ),
                    })
                  }
                />
                <button
                  type="button"
                  className="btn-danger self-end"
                  onClick={() =>
                    patch({
                      phones: footer.phones.filter((p) => p.id !== phone.id),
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
                patch({
                  phones: [
                    ...footer.phones,
                    { id: createItemId("ph"), number: "", note: emptyL() },
                  ],
                })
              }
            >
              + Телефон
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <LocalizedInput
              label="Копирайт"
              value={footer.copyright}
              onChange={(copyright) => patch({ copyright })}
            />
            <LocalizedInput
              label="Лицензия"
              multiline
              value={footer.license}
              onChange={(license) => patch({ license })}
            />
          </div>
        </>
      )}

      {tab === "social" && (
        <div className="mb-4 space-y-2">
          {footer.social.map((item) => (
            <div
              key={item.id}
              className="grid gap-2 rounded-lg bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-[auto_1fr_1fr_auto] sm:items-end"
            >
              <div className="flex flex-col items-start gap-1">
                <SectionImage
                  className="h-16 w-16"
                  label="Иконка"
                  src={item.icon}
                  onChange={(icon) =>
                    patch({
                      social: footer.social.map((s) =>
                        s.id === item.id ? { ...s, icon } : s
                      ),
                    })
                  }
                />
                {item.icon ? (
                  <button
                    type="button"
                    className="text-[11px] text-slate-500 hover:text-red-600"
                    onClick={() =>
                      patch({
                        social: footer.social.map((s) =>
                          s.id === item.id ? { ...s, icon: "" } : s
                        ),
                      })
                    }
                  >
                    Убрать иконку
                  </button>
                ) : null}
              </div>
              <DynamicField label="Название">
                <input
                  className="field text-sm"
                  value={item.label}
                  onChange={(e) =>
                    patch({
                      social: footer.social.map((s) =>
                        s.id === item.id ? { ...s, label: e.target.value } : s
                      ),
                    })
                  }
                />
              </DynamicField>
              <DynamicField label="Ссылка">
                <input
                  className="field text-sm"
                  value={item.href}
                  onChange={(e) =>
                    patch({
                      social: footer.social.map((s) =>
                        s.id === item.id ? { ...s, href: e.target.value } : s
                      ),
                    })
                  }
                />
              </DynamicField>
              <button
                type="button"
                className="btn-danger self-end"
                onClick={() =>
                  patch({
                    social: footer.social.filter((s) => s.id !== item.id),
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
              patch({
                social: [
                  ...footer.social,
                  { id: createItemId("soc"), label: "", href: "#", icon: "" },
                ],
              })
            }
          >
            + Соцсеть
          </button>
        </div>
      )}

      {tab === "requisites" && (
        <div className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            {REQUISITE_FIELDS.map(([key, label]) => (
              <DynamicField key={key} label={label}>
                <input
                  className="field"
                  value={footer.requisites[key]}
                  onChange={(e) => patchRequisites({ [key]: e.target.value })}
                />
              </DynamicField>
            ))}
          </div>
          <LocalizedInput
            label="Адрес головного офиса"
            value={footer.requisites.address}
            onChange={(address) => patchRequisites({ address })}
          />
          <LocalizedInput
            label="Режим работы"
            value={footer.requisites.workHours}
            onChange={(workHours) => patchRequisites({ workHours })}
          />
        </div>
      )}
    </SectionFrame>
  );
}
