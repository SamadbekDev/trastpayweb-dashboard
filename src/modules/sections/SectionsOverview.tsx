"use client";

import { useI18n } from "@/i18n/useI18n";
import { SECTION_REGISTRY } from "./registry";

/** Full-page overview of every section (locked + editable). */
export function SectionsOverview() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
        <p className="font-semibold text-slate-800 dark:text-slate-100">
          {t("dynamicSkeletonTitle")}
        </p>
        <p className="mt-1">{t("dynamicSkeletonBody")}</p>
      </div>
      {SECTION_REGISTRY.map(({ key, Component }) => (
        <Component key={key} />
      ))}
    </div>
  );
}
