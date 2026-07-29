"use client";

import { notFound } from "next/navigation";
import { useContentState } from "@/modules/content";
import {
  EDITABLE_SECTIONS,
  EmptySectionsSkeleton,
  SectionView,
} from "@/modules/sections";
import { useI18n } from "@/i18n/useI18n";
import { SECTION_LABELS_BY_LANG } from "@/i18n/sectionLabels";
import type { EditableSectionKey } from "@/modules/content/types";

const EDITABLE_KEYS = EDITABLE_SECTIONS.map((s) => s.key);

export default function SectionPage({
  params,
}: {
  params: { section: string };
}) {
  const { loading, backendAvailable, content } = useContentState();
  const section = params.section as EditableSectionKey;
  const { lang, t } = useI18n();

  if (!EDITABLE_KEYS.includes(section)) {
    notFound();
  }

  if (loading || !backendAvailable || !content) {
    return <EmptySectionsSkeleton />;
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {t("sectionSkeleton")}
        </p>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {SECTION_LABELS_BY_LANG[lang][section]}
        </h2>
      </div>
      <SectionView sectionKey={section} />
    </div>
  );
}
