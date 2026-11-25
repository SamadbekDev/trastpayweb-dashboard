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
import { PageHeader } from "@/modules/shell/PageHeader";

const EDITABLE_KEYS: readonly string[] = EDITABLE_SECTIONS.map((s) => s.key);

export default function SectionPage({
  params,
}: {
  params: { section: string };
}) {
  const { loading, backendAvailable, content } = useContentState();
  const { lang } = useI18n();

  if (!EDITABLE_KEYS.includes(params.section)) {
    notFound();
  }
  const section = params.section as EditableSectionKey;

  if (loading || !backendAvailable || !content) {
    return <EmptySectionsSkeleton />;
  }

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title={SECTION_LABELS_BY_LANG[lang][section]} section={section} />
      <SectionView sectionKey={section} />
    </div>
  );
}
