"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/useI18n";
import type { Lang } from "@/i18n/lang";
import { useContent } from "@/modules/content";
import { SectionFrame, SectionImage, SectionTabs } from "./primitives";

type Localized = Record<Lang, string>;
type Slot = { id: string; group: string; label: Localized; image: string };
type Group = { id: string; label: Localized };
type SiteImages = { groups?: Group[]; items?: Slot[] };

/**
 * «Изображения сайта»: pictures of the website pages that do not belong to another
 * section. The slot list comes from the API (it adds new slots on start), so this
 * editor only changes the pictures.
 */
export function SiteImagesSection() {
  const { content, setContent } = useContent();
  const { lang } = useI18n();
  const data = (content.siteImages ?? {}) as SiteImages;
  const items = data.items ?? [];
  const groups = (data.groups ?? []).filter((g) => items.some((i) => i.group === g.id));
  const [active, setActive] = useState<string>(groups[0]?.id ?? "");
  const current = groups.some((g) => g.id === active) ? active : groups[0]?.id;

  const setImage = (id: string, image: string) =>
    setContent({
      ...content,
      siteImages: { ...data, items: items.map((s) => (s.id === id ? { ...s, image } : s)) },
    });

  const L = (v: Localized | undefined) => v?.[lang] || v?.ru || "";

  return (
    <SectionFrame title="Изображения сайта">
      <p className="mb-4 text-sm text-slate-500">
        Картинки страниц сайта, которые не входят в другие разделы. Все изображения хранятся в базе; если поле пустое,
        на сайте картинка не показывается.
      </p>
      {groups.length ? (
        <SectionTabs tabs={groups.map((g) => ({ id: g.id, label: L(g.label) }))} active={current ?? ""} onChange={setActive} />
      ) : null}
      {items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items
            .filter((s) => s.group === current)
            .map((slot) => (
              <div key={slot.id} className="rounded-xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
                <SectionImage
                  label={L(slot.label)}
                  src={slot.image}
                  fit="contain"
                  className="h-44 w-full"
                  onChange={(image) => setImage(slot.id, image)}
                />
              </div>
            ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">Список изображений появится после перезапуска API.</p>
      )}
    </SectionFrame>
  );
}
