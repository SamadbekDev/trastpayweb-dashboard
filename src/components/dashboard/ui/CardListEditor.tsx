"use client";

import { ImageUpload } from "./ImageUpload";

export type CardItem = {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
};

type Props = {
  items: CardItem[];
  onChange: (items: CardItem[]) => void;
  fields?: ("title" | "subtitle" | "description" | "image")[];
  addLabel?: string;
};

function uid() {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function CardListEditor({
  items,
  onChange,
  fields = ["title", "subtitle", "image"],
  addLabel = "Добавить карточку",
}: Props) {
  function update(id: string, patch: Partial<CardItem>) {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function remove(id: string) {
    onChange(items.filter((item) => item.id !== id));
  }

  function add() {
    onChange([
      ...items,
      {
        id: uid(),
        title: "Новая карточка",
        subtitle: "",
        description: "",
        image: "",
      },
    ]);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-800">Карточки</h3>
        <button type="button" className="btn-secondary" onClick={add}>
          + {addLabel}
        </button>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={item.id} className="card-panel space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                #{index + 1}
              </span>
              <button
                type="button"
                className="btn-danger"
                onClick={() => remove(item.id)}
              >
                Удалить
              </button>
            </div>
            {fields.includes("title") ? (
              <div>
                <label className="label">Заголовок</label>
                <input
                  className="field"
                  value={item.title}
                  onChange={(e) => update(item.id, { title: e.target.value })}
                />
              </div>
            ) : null}
            {fields.includes("subtitle") ? (
              <div>
                <label className="label">Подзаголовок</label>
                <input
                  className="field"
                  value={item.subtitle ?? ""}
                  onChange={(e) => update(item.id, { subtitle: e.target.value })}
                />
              </div>
            ) : null}
            {fields.includes("description") ? (
              <div>
                <label className="label">Описание</label>
                <textarea
                  className="field min-h-[80px]"
                  value={item.description ?? ""}
                  onChange={(e) =>
                    update(item.id, { description: e.target.value })
                  }
                />
              </div>
            ) : null}
            {fields.includes("image") ? (
              <ImageUpload
                label="Изображение"
                value={item.image ?? ""}
                onChange={(url) => update(item.id, { image: url })}
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
