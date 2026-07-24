"use client";

import { useContent, displayL } from "@/modules/content";
import { SectionFrame, SectionImage } from "./primitives";

/** Locked: header is shown from API, not editable in CMS. */
export function HeaderSection() {
  const { content } = useContent();
  const header = content.header;

  return (
    <SectionFrame title="Шапка (Header)" locked>
      <div className="space-y-3 rounded-xl bg-white/60 px-4 py-3 ring-1 ring-slate-200">
        <div className="flex min-h-[56px] flex-wrap items-center gap-4">
          {header.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={header.logo}
              alt={displayL(header.logoText)}
              className="h-10 w-28 object-contain"
            />
          ) : (
            <SectionImage className="h-10 w-28" label="Logo" />
          )}
          <span className="text-sm font-bold text-slate-800">
            {displayL(header.logoText)}
          </span>
          <div className="flex flex-1 flex-wrap gap-2">
            {header.navItems.map((item) => (
              <span
                key={item.id}
                className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold uppercase text-slate-600"
              >
                {displayL(item.label)}
              </span>
            ))}
          </div>
          <span className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white">
            {displayL(header.loginButtonText)}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">
            {header.language}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-3">
          {header.secondaryNav.map((item) => (
            <span key={item.id} className="text-xs font-medium text-slate-500">
              {displayL(item.label)}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {header.utilityLinks.map((item) => (
            <span
              key={item.id}
              className="text-[10px] font-semibold uppercase text-slate-400"
            >
              {displayL(item.label)}
            </span>
          ))}
          <span className="text-[10px] font-semibold uppercase text-slate-400">
            {displayL(header.menuButtonText)}
          </span>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Шапка не редактируется в CMS — данные приходят из API.
      </p>
    </SectionFrame>
  );
}
