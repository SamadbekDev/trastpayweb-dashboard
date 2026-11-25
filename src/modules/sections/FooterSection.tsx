"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useContent } from "@/modules/content";
import { createItemId } from "./createItemId";
import { DynamicField, SectionFrame, SectionImage, SectionTabs } from "./primitives";

type FooterTab = "general" | "social" | "columns" | "qr";

const FOOTER_TABS: ReadonlyArray<{ id: FooterTab; label: string }> = [
  { id: "general", label: "Основное и телефоны" },
  { id: "social", label: "Соцсети" },
  { id: "columns", label: "Колонки и ссылки" },
  { id: "qr", label: "QR-коды" },
];

export function FooterSection() {
  const { content, setContent } = useContent();
  const [tab, setTab] = useState<FooterTab>("general");
  const footer = content.footer;

  function patch(p: Partial<typeof footer>) {
    setContent({ ...content, footer: { ...footer, ...p } });
  }

  return (
    <SectionFrame title="Подвал">
      <SectionTabs tabs={FOOTER_TABS} active={tab} onChange={setTab} />
      {tab === "general" && (
        <>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <DynamicField label="Подпись соцсетей">
          <input
            className="field"
            value={footer.socialLabel}
            onChange={(e) => patch({ socialLabel: e.target.value })}
          />
        </DynamicField>
        <DynamicField label="Заголовок (мобильная версия)">
          <input
            className="field"
            value={footer.mobileTitle}
            onChange={(e) => patch({ mobileTitle: e.target.value })}
          />
        </DynamicField>
        <DynamicField label="Копирайт">
          <input
            className="field"
            value={footer.copyright}
            onChange={(e) => patch({ copyright: e.target.value })}
          />
        </DynamicField>
        <DynamicField label="Лицензия">
          <textarea
            className="field"
            rows={2}
            value={footer.license}
            onChange={(e) => patch({ license: e.target.value })}
          />
        </DynamicField>
      </div>

      <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">
        Phones
      </h3>
      <div className="mb-4 space-y-2">
        {footer.phones.map((phone) => (
          <div
            key={phone.id}
            className="grid gap-2 rounded-lg bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-[1fr_1fr_auto]"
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
            <DynamicField label="Примечание">
              <input
                className="field text-sm"
                value={phone.note}
                onChange={(e) =>
                  patch({
                    phones: footer.phones.map((p) =>
                      p.id === phone.id ? { ...p, note: e.target.value } : p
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
                { id: createItemId("ph"), number: "", note: "" },
              ],
            })
          }
        >
          + Телефон
        </button>
      </div>
        </>
      )}

      {tab === "social" && (
        <>
      <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">
        Social
      </h3>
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
            <DynamicField label="Подпись">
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
        </>
      )}

      {tab === "columns" && (
        <>
      <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">
        Columns / Links
      </h3>
      <div className="mb-4 space-y-4">
        {footer.columns.map((col) => (
          <div
            key={col.id}
            className="rounded-xl bg-white p-3 ring-1 ring-slate-200"
          >
            <DynamicField label="Заголовок колонки (необязательно)">
              <input
                className="field mb-2 text-sm"
                value={col.title || ""}
                onChange={(e) =>
                  patch({
                    columns: footer.columns.map((c) =>
                      c.id === col.id ? { ...c, title: e.target.value } : c
                    ),
                  })
                }
              />
            </DynamicField>
            {col.links.map((link) => (
              <div
                key={link.id}
                className="mb-2 grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
              >
                <input
                  className="field text-sm"
                  placeholder="Label"
                  value={link.label}
                  onChange={(e) =>
                    patch({
                      columns: footer.columns.map((c) =>
                        c.id === col.id
                          ? {
                              ...c,
                              links: c.links.map((l) =>
                                l.id === link.id
                                  ? { ...l, label: e.target.value }
                                  : l
                              ),
                            }
                          : c
                      ),
                    })
                  }
                />
                <input
                  className="field text-sm"
                  placeholder="URL"
                  value={link.href}
                  onChange={(e) =>
                    patch({
                      columns: footer.columns.map((c) =>
                        c.id === col.id
                          ? {
                              ...c,
                              links: c.links.map((l) =>
                                l.id === link.id
                                  ? { ...l, href: e.target.value }
                                  : l
                              ),
                            }
                          : c
                      ),
                    })
                  }
                />
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() =>
                    patch({
                      columns: footer.columns.map((c) =>
                        c.id === col.id
                          ? {
                              ...c,
                              links: c.links.filter((l) => l.id !== link.id),
                            }
                          : c
                      ),
                    })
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
                  patch({
                    columns: footer.columns.map((c) =>
                      c.id === col.id
                        ? {
                            ...c,
                            links: [
                              ...c.links,
                              {
                                id: createItemId("l"),
                                label: "Ссылка",
                                href: "#",
                              },
                            ],
                          }
                        : c
                    ),
                  })
                }
              >
                + Ссылка
              </button>
              <button
                type="button"
                className="btn-danger text-xs"
                onClick={() =>
                  patch({
                    columns: footer.columns.filter((c) => c.id !== col.id),
                  })
                }
              >
                Удалить колонку
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="btn-secondary"
          onClick={() =>
            patch({
              columns: [
                ...footer.columns,
                { id: createItemId("col"), title: "", links: [] },
              ],
            })
          }
        >
          + Колонка
        </button>
      </div>
        </>
      )}

      {tab === "qr" && (
        <>
      <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">QR</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {footer.qr.map((item) => {
          const url = item.url.trim();
          return (
            <div
              key={item.id}
              className="flex flex-col gap-2 rounded-lg bg-white p-3 ring-1 ring-slate-200"
            >
              <div className="flex h-40 items-center justify-center rounded-md bg-slate-50 ring-1 ring-slate-200">
                {url ? (
                  <QRCodeSVG value={url} size={140} level="M" includeMargin />
                ) : (
                  <span className="text-xs text-slate-400">Вставьте ссылку</span>
                )}
              </div>
              <DynamicField label="Ссылка">
                <input
                  className="field text-sm"
                  type="url"
                  placeholder="https://"
                  value={item.url}
                  onChange={(e) =>
                    patch({
                      qr: footer.qr.map((q) =>
                        q.id === item.id ? { ...q, url: e.target.value } : q
                      ),
                    })
                  }
                />
              </DynamicField>
              <DynamicField label="Подпись">
                <input
                  className="field text-sm"
                  value={item.label}
                  onChange={(e) =>
                    patch({
                      qr: footer.qr.map((q) =>
                        q.id === item.id ? { ...q, label: e.target.value } : q
                      ),
                    })
                  }
                />
              </DynamicField>
              <button
                type="button"
                className="btn-danger"
                onClick={() =>
                  patch({
                    qr: footer.qr.filter((q) => q.id !== item.id),
                  })
                }
              >
                Удалить
              </button>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        className="btn-secondary mt-3"
        onClick={() =>
          patch({
            qr: [
              ...footer.qr,
              { id: createItemId("qr"), label: "QR", url: "" },
            ],
          })
        }
      >
        + QR
      </button>
        </>
      )}
    </SectionFrame>
  );
}
