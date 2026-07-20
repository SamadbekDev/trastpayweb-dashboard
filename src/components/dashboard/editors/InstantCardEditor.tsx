"use client";

import { useContent } from "../ContentProvider";
import { ImageUpload } from "../ui/ImageUpload";
import { CardListEditor } from "../ui/CardListEditor";

export function InstantCardEditor() {
  const { content, setContent } = useContent();
  const section = content.instantCard;

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, instantCard: { ...section, ...p } });
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="label">Заголовок</label>
        <input
          className="field"
          value={section.title}
          onChange={(e) => patch({ title: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Подзаголовок</label>
        <input
          className="field"
          value={section.subtitle}
          onChange={(e) => patch({ subtitle: e.target.value })}
        />
      </div>
      <ImageUpload
        label="Изображение карты"
        value={section.image}
        onChange={(image) => patch({ image })}
      />
      <CardListEditor
        addLabel="Добавить преимущество"
        fields={["title", "description"]}
        items={section.features.map((f) => ({
          id: f.id,
          title: f.title,
          description: f.description,
        }))}
        onChange={(items) =>
          patch({
            features: items.map((i) => ({
              id: i.id,
              title: i.title,
              description: i.description ?? "",
            })),
          })
        }
      />
    </div>
  );
}
