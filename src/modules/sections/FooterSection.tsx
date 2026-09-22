"use client";

import { useContent } from "@/modules/content";
import { createItemId } from "./createItemId";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

export function FooterSection() {
  const { content, setContent } = useContent();
  const footer = content.footer;

  function patch(p: Partial<typeof footer>) {
    setContent({ ...content, footer: { ...footer, ...p } });
  }

  return (
    <SectionFrame title="Подвал">
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <DynamicField label="Social label">
          <input
            className="field"
            value={footer.socialLabel}
            onChange={(e) => patch({ socialLabel: e.target.value })}
          />
        </DynamicField>
        <DynamicField label="Mobile title">
          <input
            className="field"
            value={footer.mobileTitle}
            onChange={(e) => patch({ mobileTitle: e.target.value })}
          />
        </DynamicField>
        <DynamicField label="Copyright">
          <input
            className="field"
            value={footer.copyright}
            onChange={(e) => patch({ copyright: e.target.value })}
          />
        </DynamicField>
        <DynamicField label="License">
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
            <DynamicField label="Number">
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
            <DynamicField label="Note">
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

      <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">
        Social
      </h3>
      <div className="mb-4 space-y-2">
        {footer.social.map((item) => (
          <div
            key={item.id}
            className="grid gap-2 rounded-lg bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-[1fr_1fr_auto]"
          >
            <DynamicField label="Label">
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
            <DynamicField label="URL">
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
                { id: createItemId("soc"), label: "", href: "#" },
              ],
            })
          }
        >
          + Соцсеть
        </button>
      </div>

      <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">
        Columns / Links
      </h3>
      <div className="mb-4 space-y-4">
        {footer.columns.map((col) => (
          <div
            key={col.id}
            className="rounded-xl bg-white p-3 ring-1 ring-slate-200"
          >
            <DynamicField label="Column title (optional)">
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

      <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">QR</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {footer.qr.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-2 rounded-lg bg-white p-3 ring-1 ring-slate-200"
          >
            <SectionImage
              className="h-24"
              label="QR"
              src={item.image}
              onChange={(image) =>
                patch({
                  qr: footer.qr.map((q) =>
                    q.id === item.id ? { ...q, image } : q
                  ),
                })
              }
            />
            <DynamicField label="Label">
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
        ))}
      </div>
      <button
        type="button"
        className="btn-secondary mt-3"
        onClick={() =>
          patch({
            qr: [
              ...footer.qr,
              { id: createItemId("qr"), label: "QR", image: "" },
            ],
          })
        }
      >
        + QR
      </button>
    </SectionFrame>
  );
}
