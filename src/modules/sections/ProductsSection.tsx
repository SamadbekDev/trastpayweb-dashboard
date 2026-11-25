"use client";

import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

export function ProductsSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.products;

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, products: { ...section, ...p } });
  }

  return (
    <SectionFrame title={d(section.title) || "Продукты"}>
      <div className="mb-4">
        <LocalizedInput
          label="Заголовок блока"
          className="field text-xl font-bold"
          value={section.title}
          onChange={(title) => patch({ title })}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {section.items.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
          >
            <SectionImage
              className="h-24 w-24"
              label={`Icon ${index + 1}`}
              src={item.icon}
              onChange={(icon) =>
                patch({
                  items: section.items.map((i) =>
                    i.id === item.id ? { ...i, icon } : i
                  ),
                })
              }
            />
            <LocalizedInput
              label="Подпись"
              value={item.label}
              onChange={(label) =>
                patch({
                  items: section.items.map((i) =>
                    i.id === item.id ? { ...i, label } : i
                  ),
                })
              }
            />
            <DynamicField label="Ссылка">
              <input
                className="field text-sm"
                value={item.href || ""}
                onChange={(e) =>
                  patch({
                    items: section.items.map((i) =>
                      i.id === item.id ? { ...i, href: e.target.value } : i
                    ),
                  })
                }
              />
            </DynamicField>
            <label className="flex items-center gap-2 text-xs text-slate-600">
              <input
                type="checkbox"
                checked={Boolean(item.featured)}
                onChange={(e) =>
                  patch({
                    items: section.items.map((i) =>
                      i.id === item.id
                        ? { ...i, featured: e.target.checked }
                        : i
                    ),
                  })
                }
              />
              Featured
            </label>
            <button
              type="button"
              className="btn-danger mt-auto"
              onClick={() =>
                patch({
                  items: section.items.filter((i) => i.id !== item.id),
                })
              }
            >
              Удалить карточку
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="btn-secondary mt-3"
        onClick={() =>
          patch({
            items: [
              ...section.items,
              {
                id: createItemId("p"),
                label: fromPlain("Новый продукт"),
                icon: "",
                href: "#",
                featured: false,
              },
            ],
          })
        }
      >
        + Карточка
      </button>
    </SectionFrame>
  );
}
