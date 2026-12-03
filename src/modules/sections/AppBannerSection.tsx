"use client";

import { useContent } from "@/modules/content";
import {
  createDefaultAppBanner,
  type AppBannerContent,
  type AppBannerStore,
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
    stores: raw.stores?.length ? raw.stores : defaults.stores,
  };

  const patch = (next: Partial<AppBannerContent>) => {
    setContent({
      ...content,
      appBanner: { ...data, ...next },
    });
  };

  const patchStore = (index: number, next: Partial<AppBannerStore>) =>
    patch({
      stores: data.stores.map((s, i) => (i === index ? { ...s, ...next } : s)),
    });

  return (
    <SectionFrame title="Мобильное приложение (единый баннер)">
      <p className="mb-4 text-sm text-slate-500">
        Этот блок отображается на главной и на всех страницах кредитов и переводов. Изменения здесь применяются везде одновременно.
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
        </div>

        <div className="grid gap-3">
          <SectionImage
            label="Изображение справа (два телефона Trastpay)"
            src={data.phonesImage}
            fit="contain"
            className="h-64 w-full"
            onChange={(phonesImage) => patch({ phonesImage })}
          />
          <LocalizedInput
            label="Надпись над заголовком"
            value={data.eyebrow}
            onChange={(eyebrow) => patch({ eyebrow })}
          />
          <LocalizedInput
            label="Текст рядом с QR-кодом"
            value={data.qrText}
            onChange={(qrText) => patch({ qrText })}
          />
          <p className="text-xs text-slate-500">
            QR-код ведёт по ссылке основной кнопки (если она «#» — на первую ссылку магазина).
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200 lg:grid-cols-2">
        {data.stores.map((store, i) => (
          <div key={store.id} className="grid gap-3">
            <p className="text-sm font-semibold text-slate-700">
              Кнопка магазина: {store.platform === "ios" ? "iOS (App Store)" : "Android (Google Play)"}
            </p>
            <LocalizedInput
              label="Текст кнопки"
              value={store.label}
              onChange={(label) => patchStore(i, { label })}
            />
            <DynamicField label="Ссылка">
              <input
                className="input"
                placeholder="https://"
                value={store.url}
                onChange={(e) => patchStore(i, { url: e.target.value })}
              />
            </DynamicField>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
