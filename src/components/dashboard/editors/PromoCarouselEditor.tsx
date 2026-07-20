"use client";

import { useContent } from "../ContentProvider";
import { CardListEditor } from "../ui/CardListEditor";

export function PromoCarouselEditor() {
  const { content, setContent } = useContent();
  const section = content.promoCarousel;

  return (
    <div className="space-y-6">
      <div>
        <label className="label">Заголовок секции</label>
        <input
          className="field"
          value={section.title}
          onChange={(e) =>
            setContent({
              ...content,
              promoCarousel: { ...section, title: e.target.value },
            })
          }
        />
      </div>
      <CardListEditor
        addLabel="Добавить слайд"
        fields={["title", "description", "image"]}
        items={section.slides.map((s) => ({
          id: s.id,
          title: s.title,
          description: s.description,
          image: s.image,
        }))}
        onChange={(items) =>
          setContent({
            ...content,
            promoCarousel: {
              ...section,
              slides: items.map((i) => ({
                id: i.id,
                title: i.title,
                description: i.description ?? "",
                image: i.image ?? "",
              })),
            },
          })
        }
      />
    </div>
  );
}
