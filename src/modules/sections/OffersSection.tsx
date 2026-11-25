"use client";

import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

export function OffersSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.offers;

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, offers: { ...section, ...p } });
  }

  return (
    <SectionFrame title={d(section.title) || "Предложения"}>
      <div className="mb-4">
        <LocalizedInput
          label="Заголовок блока"
          className="field text-xl font-bold"
          value={section.title}
          onChange={(title) => patch({ title })}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {section.slides.map((slide, index) => (
          <div
            key={slide.id}
            className="flex min-h-[280px] flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
          >
            <SectionImage
              className="h-36"
              label={`Slide ${index + 1}`}
              src={slide.image}
              onChange={(image) =>
                patch({
                  slides: section.slides.map((s) =>
                    s.id === slide.id ? { ...s, image } : s
                  ),
                })
              }
            />
            <LocalizedInput
              label="Тег"
              value={slide.tag}
              onChange={(tag) =>
                patch({
                  slides: section.slides.map((s) =>
                    s.id === slide.id ? { ...s, tag } : s
                  ),
                })
              }
            />
            <LocalizedInput
              label="Заголовок"
              className="field font-semibold"
              multiline
              value={slide.title}
              onChange={(title) =>
                patch({
                  slides: section.slides.map((s) =>
                    s.id === slide.id ? { ...s, title } : s
                  ),
                })
              }
            />
            <LocalizedInput
              label="Текст кнопки"
              value={slide.ctaText}
              onChange={(ctaText) =>
                patch({
                  slides: section.slides.map((s) =>
                    s.id === slide.id ? { ...s, ctaText } : s
                  ),
                })
              }
            />
            <DynamicField label="Адрес ссылки">
              <input
                className="field text-sm"
                value={slide.href || ""}
                onChange={(e) =>
                  patch({
                    slides: section.slides.map((s) =>
                      s.id === slide.id ? { ...s, href: e.target.value } : s
                    ),
                  })
                }
              />
            </DynamicField>
            <DynamicField label="Цвет фона">
              <input
                className="field text-sm font-mono"
                value={slide.backgroundColor || ""}
                onChange={(e) =>
                  patch({
                    slides: section.slides.map((s) =>
                      s.id === slide.id
                        ? { ...s, backgroundColor: e.target.value }
                        : s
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
                  slides: section.slides.filter((s) => s.id !== slide.id),
                })
              }
            >
              Удалить слайд
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="btn-secondary mt-3"
        onClick={() =>
          patch({
            slides: [
              ...section.slides,
              {
                id: createItemId("o"),
                tag: fromPlain("тег"),
                title: fromPlain("Новое предложение"),
                image: "",
                ctaText: fromPlain("Подробнее"),
                href: "#",
                backgroundColor: "#0A2540",
              },
            ],
          })
        }
      >
        + Слайд
      </button>
    </SectionFrame>
  );
}
