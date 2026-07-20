"use client";

import { useContent } from "../ContentProvider";
import { ColorPicker } from "../ui/ColorPicker";
import { ImageUpload } from "../ui/ImageUpload";

export function HeroEditor() {
  const { content, setContent } = useContent();
  const hero = content.hero;

  function patch(p: Partial<typeof hero>) {
    setContent({ ...content, hero: { ...hero, ...p } });
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="label">Заголовок</label>
        <input
          className="field"
          value={hero.title}
          onChange={(e) => patch({ title: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Выделенный текст</label>
        <input
          className="field"
          value={hero.highlightText}
          onChange={(e) => patch({ highlightText: e.target.value })}
        />
      </div>
      <ColorPicker
        label="Цвет фона"
        value={hero.backgroundColor}
        onChange={(backgroundColor) => patch({ backgroundColor })}
      />
      <ImageUpload
        label="Изображение"
        value={hero.image}
        onChange={(image) => patch({ image })}
      />
      <div>
        <label className="label">Текст кнопки</label>
        <input
          className="field"
          value={hero.buttonText}
          onChange={(e) => patch({ buttonText: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Ссылка кнопки</label>
        <input
          className="field"
          value={hero.buttonHref ?? ""}
          onChange={(e) => patch({ buttonHref: e.target.value })}
        />
      </div>
    </div>
  );
}
