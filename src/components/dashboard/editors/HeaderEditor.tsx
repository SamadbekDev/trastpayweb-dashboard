"use client";

import { useContent } from "../ContentProvider";
import { ImageUpload } from "../ui/ImageUpload";
import { CardListEditor } from "../ui/CardListEditor";

function uid() {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function HeaderEditor() {
  const { content, setContent } = useContent();
  const h = content.header;

  return (
    <div className="space-y-6">
      <div>
        <label className="label">Название / логотип (текст)</label>
        <input
          className="field"
          value={h.logoText}
          onChange={(e) =>
            setContent({
              ...content,
              header: { ...h, logoText: e.target.value },
            })
          }
        />
      </div>
      <ImageUpload
        label="Логотип (изображение)"
        value={h.logo}
        onChange={(url) =>
          setContent({ ...content, header: { ...h, logo: url } })
        }
      />
      <div>
        <label className="label">Текст кнопки входа</label>
        <input
          className="field"
          value={h.loginButtonText}
          onChange={(e) =>
            setContent({
              ...content,
              header: { ...h, loginButtonText: e.target.value },
            })
          }
        />
      </div>
      <div>
        <label className="label">Язык</label>
        <input
          className="field max-w-[120px]"
          value={h.language}
          onChange={(e) =>
            setContent({
              ...content,
              header: { ...h, language: e.target.value },
            })
          }
        />
      </div>
      <div>
        <label className="label">Текст кнопки «Меню»</label>
        <input
          className="field"
          value={h.menuButtonText}
          onChange={(e) =>
            setContent({
              ...content,
              header: { ...h, menuButtonText: e.target.value },
            })
          }
        />
      </div>
      <CardListEditor
        addLabel="Добавить пункт меню"
        fields={["title", "subtitle"]}
        items={h.navItems.map((n) => ({
          id: n.id,
          title: n.label,
          subtitle: n.href ?? "",
        }))}
        onChange={(items) =>
          setContent({
            ...content,
            header: {
              ...h,
              navItems: items.map((i) => ({
                id: i.id,
                label: i.title,
                href: i.subtitle || "#",
              })),
            },
          })
        }
      />
      <div className="card-panel space-y-3">
        <h3 className="text-sm font-semibold">Вторичное меню</h3>
        {h.secondaryNav.map((item, idx) => (
          <div key={item.id} className="flex gap-2">
            <input
              className="field"
              value={item.label}
              onChange={(e) => {
                const secondaryNav = h.secondaryNav.map((s, i) =>
                  i === idx ? { ...s, label: e.target.value } : s
                );
                setContent({ ...content, header: { ...h, secondaryNav } });
              }}
            />
            <button
              type="button"
              className="btn-danger"
              onClick={() =>
                setContent({
                  ...content,
                  header: {
                    ...h,
                    secondaryNav: h.secondaryNav.filter((_, i) => i !== idx),
                  },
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
            setContent({
              ...content,
              header: {
                ...h,
                secondaryNav: [
                  ...h.secondaryNav,
                  { id: uid(), label: "Новый пункт" },
                ],
              },
            })
          }
        >
          + Добавить
        </button>
      </div>
    </div>
  );
}
