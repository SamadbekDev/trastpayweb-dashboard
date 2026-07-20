"use client";

import { useContent } from "../ContentProvider";
import {
  DynamicField,
  SkeletonImage,
  SkeletonSection,
} from "./SkeletonPrimitives";

function uid() {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function PromoCarouselSkeleton() {
  const { content, setContent } = useContent();
  const section = content.promoCarousel;

  return (
    <SkeletonSection title={section.title}>
      <div className="mb-4">
        <DynamicField label="Section Title">
          <input
            className="field text-xl font-bold"
            value={section.title}
            onChange={(e) =>
              setContent({
                ...content,
                promoCarousel: { ...section, title: e.target.value },
              })
            }
          />
        </DynamicField>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {section.slides.map((slide, index) => (
          <div
            key={slide.id}
            className="flex min-h-[280px] flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
          >
            <SkeletonImage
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
            <DynamicField label="Card Title">
              <input
                className="field font-semibold"
                value={slide.title}
                onChange={(e) =>
                  setContent({
                    ...content,
                    promoCarousel: {
                      ...section,
                      slides: section.slides.map((s) =>
                        s.id === slide.id
                          ? { ...s, title: e.target.value }
                          : s
                      ),
                    },
                  })
                }
              />
            </DynamicField>
            <DynamicField label="Card Sub-title">
              <textarea
                className="field min-h-[64px] text-sm"
                value={slide.description}
                onChange={(e) =>
                  setContent({
                    ...content,
                    promoCarousel: {
                      ...section,
                      slides: section.slides.map((s) =>
                        s.id === slide.id
                          ? { ...s, description: e.target.value }
                          : s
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
                  id: uid(),
                  title: "Новый слайд",
                  description: "Описание",
                  image: "",
                },
              ],
            },
          })
        }
      >
        + Слайд
      </button>
    </SkeletonSection>
  );
}
