"use client";

import { useContent } from "@/modules/content";
import { previewSrc } from "@/shared/site-url";
import { DynamicField, SectionFrame, SectionImage } from "./primitives";

/** Site-wide header — logo applies everywhere after publish. */
export function HeaderSection() {
  const { content, setContent } = useContent();
  const header = content.header;

  function patch(p: Partial<typeof header>) {
    setContent({ ...content, header: { ...header, ...p } });
  }

  return (
    <SectionFrame title="Шапка сайта">
      <div className="mb-4 grid gap-4 sm:grid-cols-[180px_1fr]">
        <div>
          <p className="mb-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            Логотип
          </p>
          <SectionImage
            className="h-24 w-full"
            label="Логотип"
            src={header.logo || ""}
            fit="contain"
            onChange={(logo) => patch({ logo })}
          />
          {header.logo ? (
            <button
              type="button"
              className="btn-danger mt-2 w-full"
              onClick={() => patch({ logo: "" })}
            >
              Сбросить лого
            </button>
          ) : null}
        </div>
        <div className="grid gap-3 content-start">
          <DynamicField label="Подпись лого (alt)">
            <input
              className="field"
              value={header.logoText || ""}
              onChange={(e) => patch({ logoText: e.target.value })}
              placeholder="TRASTBANK"
            />
          </DynamicField>
          <DynamicField label="Текст кнопки входа">
            <input
              className="field"
              value={header.loginButtonText || ""}
              onChange={(e) => patch({ loginButtonText: e.target.value })}
            />
          </DynamicField>
          <DynamicField label="Текст меню">
            <input
              className="field"
              value={header.menuButtonText || ""}
              onChange={(e) => patch({ menuButtonText: e.target.value })}
            />
          </DynamicField>
        </div>
      </div>

      <p className="rounded-lg bg-blue-50 px-3 py-2 text-xs text-slate-600 dark:bg-blue-500/10 dark:text-slate-300">
        Логотип из этой секции показывается на главной, во вкладах, картах,
        кредитах и на странице филиалов после Publish.
      </p>

      <div className="mt-4 space-y-3 rounded-xl bg-slate-50 px-4 py-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <div className="flex min-h-[56px] flex-wrap items-center gap-4">
          {header.logo ? (
            <span className="flex h-[54px] w-[82.19px] flex-col items-start gap-[11px] p-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- CMS preview of an arbitrary URL */}
              <img
                src={previewSrc(header.logo)}
                alt={header.logoText || "Logo"}
                className="h-[22px] w-[50.19px] object-contain object-left"
              />
            </span>
          ) : (
            <span className="text-xs text-slate-400">Лого по умолчанию (/logo.svg)</span>
          )}
          <span className="text-sm font-bold text-slate-800">
            {header.logoText || "TRASTBANK"}
          </span>
        </div>
      </div>
    </SectionFrame>
  );
}
