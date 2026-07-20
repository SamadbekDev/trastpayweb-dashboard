"use client";

import { useContent } from "../ContentProvider";
import { ColorPicker } from "../ui/ColorPicker";
import { ImageUpload } from "../ui/ImageUpload";

export function MobileAppEditor() {
  const { content, setContent } = useContent();
  const m = content.mobileApp;

  function patch(p: Partial<typeof m>) {
    setContent({ ...content, mobileApp: { ...m, ...p } });
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="label">Заголовок</label>
        <input
          className="field"
          value={m.title}
          onChange={(e) => patch({ title: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Промо-текст</label>
        <textarea
          className="field min-h-[70px]"
          value={m.promoText}
          onChange={(e) => patch({ promoText: e.target.value })}
        />
      </div>
      <ColorPicker
        label="Цвет фона"
        value={m.backgroundColor}
        onChange={(backgroundColor) => patch({ backgroundColor })}
      />
      <ImageUpload
        label="Иконка приложения"
        value={m.icon}
        onChange={(icon) => patch({ icon })}
      />
      <div>
        <label className="label">Кнопка Android</label>
        <input
          className="field"
          value={m.androidButtonText}
          onChange={(e) => patch({ androidButtonText: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Ссылка Android</label>
        <input
          className="field"
          value={m.androidHref ?? ""}
          onChange={(e) => patch({ androidHref: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Кнопка iOS</label>
        <input
          className="field"
          value={m.iosButtonText}
          onChange={(e) => patch({ iosButtonText: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Ссылка iOS</label>
        <input
          className="field"
          value={m.iosHref ?? ""}
          onChange={(e) => patch({ iosHref: e.target.value })}
        />
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-semibold">Мокапы телефонов</h3>
        {m.mockups.map((url, idx) => (
          <ImageUpload
            key={idx}
            label={`Мокап ${idx + 1}`}
            value={url}
            onChange={(next) => {
              const mockups = [...m.mockups];
              mockups[idx] = next;
              patch({ mockups });
            }}
          />
        ))}
        <button
          type="button"
          className="btn-secondary"
          onClick={() => patch({ mockups: [...m.mockups, ""] })}
        >
          + Добавить мокап
        </button>
      </div>
    </div>
  );
}
