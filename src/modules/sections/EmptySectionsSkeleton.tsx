"use client";

import { useI18n } from "@/i18n/useI18n";
import { SECTION_LABELS_BY_LANG } from "@/i18n/sectionLabels";
import { SECTION_REGISTRY } from "./registry";
import { SectionBar, SectionFrame } from "./primitives";

/**
 * Stable empty wireframes — used while loading and when backend is offline.
 * Keeps layout from collapsing / throwing when there is no content.
 */
export function EmptySectionsSkeleton() {
  const { lang } = useI18n();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {SECTION_REGISTRY.map(({ key, editable }) => (
        <SectionFrame
          key={key}
          title={SECTION_LABELS_BY_LANG[lang][key]}
          locked={!editable}
        >
          <div className="grid min-h-[300px] gap-4 lg:grid-cols-2">
            <div className="space-y-3">
              <SectionBar className="h-5 w-48" />
              <SectionBar className="h-4 w-full" />
              <SectionBar className="h-4 w-64" />
              <SectionBar className="h-10 w-40 rounded-lg" />
            </div>
            <div className="space-y-3">
              <SectionBar className="h-40 w-full rounded-xl" />
              <SectionBar className="h-4 w-32" />
            </div>
          </div>
        </SectionFrame>
      ))}
    </div>
  );
}
