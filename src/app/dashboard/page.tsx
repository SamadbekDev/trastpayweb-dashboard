"use client";

import { SkeletonCanvas } from "@/components/dashboard/skeleton/SkeletonCanvas";
import { useContentContext } from "@/components/dashboard/ContentProvider";
import { useI18n } from "@/i18n/useI18n";

export default function DashboardHomePage() {
  const { meta } = useContentContext();
  const { t } = useI18n();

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
      <SkeletonCanvas />
    </div>
  );
}
