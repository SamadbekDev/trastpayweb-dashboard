"use client";

import { useContent } from "@/modules/content";
import {
  createDefaultAppBanner,
  type AppBannerContent,
} from "@/modules/content/defaultAppBanner";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionImage } from "./primitives";

export function AppBannerSection() {
  const { content, setContent } = useContent();
  const defaults = createDefaultAppBanner();
  const raw = (content.appBanner ?? {}) as Partial<AppBannerContent>;
  const data: AppBannerContent = {
    ...defaults,
    ...raw,
  };

  const patch = (next: Partial<AppBannerContent>) => {
    setContent({
      ...content,
      appBanner: { ...data, ...next },
    });
  };

  return (
    <SectionFrame title="Мобильное приложение (единый баннер)">
      <p className="mb-4 text-sm text-slate-500">
        Этот баннер отображается на всех страницах кредитов и переводов. Изменения здесь применяются везде одновременно.
      </p>

      <div className="grid gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200 lg:grid-cols-2">
        <div className="grid gap-3">
          <LocalizedInput
            label="Заголовок"
            value={data.title}
            onChange={(title) => patch({ title })}
          />
          <LocalizedInput
            label="Описание"
            multiline
            rows={3}
            value={data.text}
            onChange={(text) => patch({ text })}
          />
          <LocalizedInput
            label="Текст основной кнопки"
            value={data.primary}
            onChange={(primary) => patch({ primary })}
          />
          <DynamicField label="Ссылка основной кнопки">
            <input
              className="input"
              placeholder="https://"
              value={data.primaryHref}
              onChange={(e) => patch({ primaryHref: e.target.value })}
            />
          </DynamicField>
          <LocalizedInput
            label="Текст второй кнопки"
            value={data.secondary}
            onChange={(secondary) => patch({ secondary })}
          />
          <DynamicField label="Ссылка второй кнопки">
            <input
              className="input"
              placeholder="https:// или /"
              value={data.secondaryHref}
              onChange={(e) => patch({ secondaryHref: e.target.value })}
            />
          </DynamicField>
        </div>

        <div>
          <SectionImage
            label="Фоновое изображение баннера (смартфон)"
            src={data.image}
            fit="cover"
            className="h-64 w-full"
            onChange={(image) => patch({ image })}
          />
        </div>
      </div>
    </SectionFrame>
  );
}
