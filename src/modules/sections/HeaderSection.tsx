"use client";

import { useContent } from "@/modules/content";
import { DynamicField, SectionFrame, SectionImage } from "./primitives";

/** Site-wide header — logo applies everywhere after publish. */
export function HeaderSection() {
  const { content, setContent } = useContent();
  const header = content.header;

  function patch(p: Partial<typeof header>) {
    setContent({ ...content, header: { ...header, ...p } });
  }

  return (
    <SectionFrame title="Шапка (Header)">
      <div className="mb-4 grid gap-4 sm:grid-cols-[180px_1fr]">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-brand-blue">
            DYNAMIC: Логотип
          </p>
          <SectionImage
            className="h-[54px] w-[82.19px]"
            label="Logo"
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

      <p className="rounded-lg bg-blue-50 px-3 py-2 text-xs text-slate-600">
        Логотип из этой секции показывается на главной, во вкладах, картах,
        кредитах и на странице филиалов после Publish.
      </p>

      <div className="mt-4 space-y-3 rounded-xl bg-white/60 px-4 py-3 ring-1 ring-slate-200">
        <div className="flex min-h-[56px] flex-wrap items-center gap-4">
          {header.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <span className="flex h-[54px] w-[82.19px] flex-col items-start gap-[11px] p-4">
              <img
                src={header.logo}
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
