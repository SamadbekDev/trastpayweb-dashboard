"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/useI18n";
import { useContentState } from "@/modules/content";
import type { SectionKey } from "@/modules/content/types";
import { SECTION_GROUPS, SECTION_META } from "@/modules/sections/sectionMeta";
import { siteHref } from "@/shared/site-url";
import { Icon } from "./icons";

type Props = {
  title: string;
  /** Small line above the title (group / parent). */
  eyebrow?: string;
  /** Link back to the parent page. */
  back?: { href: string; label: string };
  description?: string;
  /** Section the page edits — adds "where on the site" and unsaved badge. */
  section?: SectionKey;
  /** Overrides the site page of the section (e.g. a single product page). */
  sitePath?: string;
  actions?: React.ReactNode;
};

/** Title block shown at the top of every CMS page. */
export function PageHeader({
  title,
  eyebrow,
  back,
  description,
  section,
  sitePath,
  actions,
}: Props) {
  const { t, lang } = useI18n();
  const { dirtySections } = useContentState();

  const meta = section ? SECTION_META[section] : null;
  const groupLabel = meta
    ? SECTION_GROUPS.find((g) => g.id === meta.group)?.label
    : undefined;
  const path = sitePath ?? meta?.sitePath ?? null;
  const href = path ? siteHref(path) : null;
  const dirty = section ? dirtySections.has(section) : false;

  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0 space-y-1.5">
        {back ? (
          <Link
            href={back.href}
            className="inline-flex items-center gap-1 text-sm font-medium text-brand-blue hover:underline"
          >
            <Icon name="chevron" size={14} className="rotate-180" />
            {back.label}
          </Link>
        ) : eyebrow || groupLabel ? (
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {eyebrow ?? (groupLabel ? t(groupLabel) : "")}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {title}
          </h1>
          {dirty ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/30">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              {t("unsavedBadge")}
            </span>
          ) : null}
        </div>

        {description ?? meta?.description[lang] ? (
          <p className="max-w-2xl text-sm text-slate-500 dark:text-slate-400">
            {description ?? meta?.description[lang]}
          </p>
        ) : null}

        {meta ? (
          <p className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Icon name="pin" size={14} className="text-slate-400" />
            <span>{t("whereOnSite")}:</span>
            {path ? (
              href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700 hover:bg-blue-50 hover:text-brand-blue dark:bg-slate-800 dark:text-slate-200"
                  title={t("openOnSite")}
                >
                  {path}
                  <Icon name="external" size={12} />
                </a>
              ) : (
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {path}
                </code>
              )
            ) : (
              <span className="font-medium text-slate-600 dark:text-slate-300">
                {t("allPages")}
              </span>
            )}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 gap-2">{actions}</div> : null}
    </div>
  );
}
