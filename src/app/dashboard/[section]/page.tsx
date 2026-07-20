"use client";

import { notFound } from "next/navigation";
import { useContent } from "@/components/dashboard/ContentProvider";
import { EditableSectionSkeleton } from "@/components/dashboard/skeleton/SkeletonCanvas";
import {
  EDITABLE_SECTION_KEYS,
  type EditableSectionKey,
} from "@/types/content";
import { useI18n } from "@/i18n/useI18n";
import { SECTION_LABELS_BY_LANG } from "@/i18n/sectionLabels";

export default function SectionPage({
  params,
}: {
  params: { section: string };
}) {
  const { saveDraft, saving } = useContent();
  const section = params.section as EditableSectionKey;
  const { lang, t } = useI18n();

  if (!(EDITABLE_SECTION_KEYS as readonly string[]).includes(section)) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            {t("sectionSkeleton")}
          </p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {SECTION_LABELS_BY_LANG[lang][section]}
          </h2>
        </div>
        <button
          type="button"
          className="btn-primary"
          disabled={saving}
          onClick={() => void saveDraft()}
        >
          {saving ? t("saving") : t("saveDraft")}
        </button>
      </div>
      <EditableSectionSkeleton section={section} />
    </div>
  );
}
