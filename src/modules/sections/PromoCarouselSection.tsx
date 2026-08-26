"use client";

import { useContent, useDisplayL, fromPlain } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

export function PromoCarouselSection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.promoCarousel;

  return (
    <SectionFrame title={d(section.title)}>
      <div className="mb-4">
        <LocalizedInput
          label="Section Title"
          className="field text-xl font-bold"
          value={section.title}
          onChange={(title) =>
            setContent({
              ...content,
              promoCarousel: { ...section, title },
            })
          }
        />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {section.slides.map((slide, index) => (
          <div
            key={slide.id}
            className="flex min-h-[280px] flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
          >
            <SectionImage
              className="h-32"
              label={`Card ${index + 1} Image`}
              src={slide.image}
              onChange={(image) =>
                setContent({
                  ...content,
                  promoCarousel: {
                    ...section,
                    slides: section.slides.map((s) =>
                      s.id === slide.id ? { ...s, image } : s
                    ),
                  },
                })
              }
            />
            <LocalizedInput
              label="Card Title"
              className="field font-semibold"
              value={slide.title}
              onChange={(title) =>
                setContent({
                  ...content,
                  promoCarousel: {
                    ...section,
                    slides: section.slides.map((s) =>
                      s.id === slide.id ? { ...s, title } : s
                    ),
                  },
                })
              }
            />
            <LocalizedInput
              label="Card Sub-title"
              className="field min-h-[64px] text-sm"
              multiline
              value={slide.description}
              onChange={(description) =>
                setContent({
                  ...content,
                  promoCarousel: {
                    ...section,
                    slides: section.slides.map((s) =>
                      s.id === slide.id ? { ...s, description } : s
                    ),
                  },
                })
              }
            />
            <DynamicField label="Link URL">
              <input
                className="field text-sm"
                value={slide.href ?? ""}
                placeholder="https://…"
                onChange={(e) =>
                  setContent({
                    ...content,
                    promoCarousel: {
                      ...section,
                      slides: section.slides.map((s) =>
                        s.id === slide.id ? { ...s, href: e.target.value } : s
                      ),
                    },
                  })
                }
              />
            </DynamicField>
            <button
              type="button"
              className="btn-danger"
              onClick={() =>
                setContent({
                  ...content,
                  promoCarousel: {
                    ...section,
                    slides: section.slides.filter((s) => s.id !== slide.id),
                  },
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
          setContent({
            ...content,
            promoCarousel: {
              ...section,
              slides: [
                ...section.slides,
                {
                  id: createItemId(),
                  title: fromPlain("Новый слайд"),
                  description: fromPlain("Описание"),
                  image: "",
                  href: "",
                },
              ],
            },
          })
        }
      >
        + Слайд
      </button>
    </SectionFrame>
  );
}
