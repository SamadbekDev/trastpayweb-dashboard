"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useI18n } from "@/i18n/useI18n";
import { SECTION_LABELS_BY_LANG } from "@/i18n/sectionLabels";
import { useContentState } from "@/modules/content";
import { Icon } from "@/modules/shell/icons";
import { EDITABLE_SECTIONS } from "./registry";
import { SECTION_GROUPS, SECTION_META } from "./sectionMeta";

/** CMS home: how editing works + every section grouped by site area. */
export function SectionsOverview() {
  const { t, lang } = useI18n();
  const { data: session } = useSession();
  const { dirtySections } = useContentState();
  const labels = SECTION_LABELS_BY_LANG[lang];
  const isSuperAdmin = session?.user?.role === "super_admin";

  const steps = [
    { icon: "image" as const, text: t("workflowEdit") },
    { icon: "save" as const, text: t("workflowSave") },
    {
      icon: "upload" as const,
      text: t("workflowPublish"),
      note: isSuperAdmin ? undefined : t("publishBySuperAdmin"),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {t("overviewTitle")}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
          {t("overviewHint")}
        </p>
      </div>

      <ol className="grid gap-3 sm:grid-cols-3">
        {steps.map((step, i) => (
          <li
            key={step.text}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue">
              {i + 1}
            </span>
            <span className="text-sm text-slate-700 dark:text-slate-200">
              {step.text}
              {step.note ? (
                <span className="mt-0.5 block text-xs text-slate-400">
                  {step.note}
                </span>
              ) : null}
            </span>
          </li>
        ))}
      </ol>

      {dirtySections.size > 0 ? (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
          <span className="font-medium">{t("unsavedSections")}:</span>
          {Array.from(dirtySections).map((key) => (
            <Link
              key={key}
              href={`/dashboard/${key}`}
              className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold ring-1 ring-amber-200 hover:bg-amber-100 dark:bg-transparent dark:ring-amber-500/40"
            >
              {labels[key]}
            </Link>
          ))}
        </div>
      ) : null}

      {SECTION_GROUPS.map((group) => {
        const sections = EDITABLE_SECTIONS.filter(
          ({ key }) => SECTION_META[key].group === group.id
        );
        if (sections.length === 0) return null;
        return (
          <section key={group.id}>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t(group.label)}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {sections.map(({ key }) => {
                const meta = SECTION_META[key];
                const dirty = dirtySections.has(key);
                return (
                  <Link
                    key={key}
                    href={`/dashboard/${key}`}
                    className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-950 dark:hover:border-blue-500/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition group-hover:bg-brand-blue group-hover:text-white dark:bg-slate-800 dark:text-slate-300">
                      <Icon name={meta.icon} size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate font-semibold text-slate-900 dark:text-slate-100">
                          {labels[key]}
                        </span>
                        {dirty ? (
                          <span
                            className="h-2 w-2 shrink-0 rounded-full bg-amber-500"
                            title={t("unsavedBadge")}
                          />
                        ) : null}
                      </span>
                      <span className="mt-0.5 line-clamp-2 block text-xs text-slate-500 dark:text-slate-400">
                        {meta.description[lang]}
                      </span>
                      <span className="mt-2 inline-block font-mono text-[11px] text-slate-400">
                        {meta.sitePath ?? t("allPages")}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
