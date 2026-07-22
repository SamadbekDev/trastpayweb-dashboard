"use client";

import { SectionsOverview, EmptySectionsSkeleton } from "@/modules/sections";
import { useContentState } from "@/modules/content";
import { useI18n } from "@/i18n/useI18n";

export default function DashboardHomePage() {
  const { meta, loading, backendAvailable, content } = useContentState();
  const { t } = useI18n();

  if (loading || !backendAvailable || !content) {
    return <EmptySectionsSkeleton />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 text-xs text-slate-500">
        <span>
          {t("draft")}: {meta.draftUpdatedAt ?? meta.updatedAt ?? "—"} (
          {meta.draftUpdatedBy ?? meta.updatedBy ?? "—"})
        </span>
        <span>
          {t("published")}: {meta.publishedUpdatedAt ?? "—"} (
          {meta.publishedUpdatedBy ?? "—"})
        </span>
      </div>
      <SectionsOverview />
    </div>
  );
}
