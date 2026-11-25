"use client";

import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

export function NewsSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.news;

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, news: { ...section, ...p } });
  }

  function patchPromo(p: Partial<typeof section.promo>) {
    patch({ promo: { ...section.promo, ...p } });
  }

  return (
    <SectionFrame title={d(section.title) || "Новости"}>
      <div className="mb-4">
        <LocalizedInput
          label="Заголовок блока"
          className="field text-xl font-bold"
          value={section.title}
          onChange={(title) => patch({ title })}
        />
      </div>

      <div className="mb-6 grid gap-3 md:grid-cols-2">
        {section.items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
          >
            <LocalizedInput
              label="Заголовок"
              multiline
              value={item.title}
              onChange={(title) =>
                patch({
                  items: section.items.map((n) =>
                    n.id === item.id ? { ...n, title } : n
                  ),
                })
              }
            />
            <LocalizedInput
              label="Категория"
              value={item.category}
              onChange={(category) =>
                patch({
                  items: section.items.map((n) =>
                    n.id === item.id ? { ...n, category } : n
                  ),
                })
              }
            />
            <DynamicField label="Дата">
              <input
                className="field text-sm"
                value={item.date}
                placeholder="03.09.2026"
                onChange={(e) =>
                  patch({
                    items: section.items.map((n) =>
                      n.id === item.id ? { ...n, date: e.target.value } : n
                    ),
                  })
                }
              />
            </DynamicField>
            <DynamicField label="Ссылка">
              <input
                className="field text-sm"
                value={item.href || ""}
                onChange={(e) =>
                  patch({
                    items: section.items.map((n) =>
                      n.id === item.id ? { ...n, href: e.target.value } : n
                    ),
                  })
                }
              />
            </DynamicField>
            <SectionImage
              className="h-28"
              fit="cover"
              label="Картинка новости"
              src={item.image}
              onChange={(image) =>
                patch({
                  items: section.items.map((n) =>
                    n.id === item.id ? { ...n, image } : n
                  ),
                })
              }
            />
            <button
              type="button"
              className="btn-danger"
              onClick={() =>
                patch({
                  items: section.items.filter((n) => n.id !== item.id),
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
        className="btn-secondary mb-6"
        onClick={() =>
          patch({
            items: [
              ...section.items,
              {
                id: createItemId("n"),
                title: fromPlain("Новость"),
                category: fromPlain("Пресс-релизы"),
                date: "",
                href: "#",
                image: "",
              },
            ],
          })
        }
      >
        + Новость
      </button>

      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Promo (Telegram)
      </h3>
      <div className="grid gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 lg:grid-cols-2">
        <div className="space-y-3">
          <LocalizedInput
            label="Заголовок промо"
            value={section.promo.title}
            onChange={(title) => patchPromo({ title })}
          />
          <LocalizedInput
            label="Подзаголовок промо"
            multiline
            value={section.promo.subtitle}
            onChange={(subtitle) => patchPromo({ subtitle })}
          />
          <LocalizedInput
            label="Текст кнопки"
            value={section.promo.ctaText}
            onChange={(ctaText) => patchPromo({ ctaText })}
          />
          <DynamicField label="Ссылка">
            <input
              className="field"
              value={section.promo.href || ""}
              onChange={(e) => patchPromo({ href: e.target.value })}
            />
          </DynamicField>
        </div>
        <SectionImage
          className="min-h-[180px]"
          label="Картинка промо"
          src={section.promo.image}
          onChange={(image) => patchPromo({ image })}
        />
      </div>
    </SectionFrame>
  );
}
