"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useI18n } from "@/i18n/useI18n";
import { SECTION_LABELS_BY_LANG } from "@/i18n/sectionLabels";
import { EDITABLE_SECTIONS, LOCKED_SECTIONS } from "@/modules/sections";
import { APP_VERSION } from "@/shared/version";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function DashboardNav({ open, onClose }: Props) {
  const { lang, t } = useI18n();
  const pathname = usePathname();
  const { data: session } = useSession();
  const isSuperAdmin = session?.user?.role === "super_admin";

  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-30 flex h-screen w-64 shrink-0 flex-col
        border-r border-slate-200 bg-white transition-transform duration-300
        dark:border-slate-800 dark:bg-slate-950
        lg:relative lg:translate-x-0
        ${open ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      <div className="shrink-0 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {t("appName")}
        </p>
        <h1 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
          {t("skeleton")}
        </h1>
      </div>
      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto p-3">
        <Link
          href="/dashboard"
          onClick={onClose}
          className={`block rounded-lg px-3 py-2 text-sm font-medium ${
            pathname === "/dashboard"
              ? "bg-blue-50 text-brand-blue"
              : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
          }`}
        >
          {t("overviewAll")}
        </Link>
        {EDITABLE_SECTIONS.map(({ key }) => {
          const href = `/dashboard/${key}`;
          const active = pathname === href;
          return (
            <Link
              key={key}
              href={href}
              onClick={onClose}
              className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                active
                  ? "bg-blue-50 text-brand-blue"
                  : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
              }`}
            >
              {SECTION_LABELS_BY_LANG[lang][key]}
            </Link>
          );
        })}
        {isSuperAdmin ? (
          <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 dark:border-slate-800">
            <Link
              href="/dashboard/admins"
              onClick={onClose}
              className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                pathname === "/dashboard/admins"
                  ? "bg-blue-50 text-brand-blue"
                  : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
              }`}
            >
              Админы
            </Link>
            <Link
              href="/dashboard/audit"
              onClick={onClose}
              className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                pathname === "/dashboard/audit"
                  ? "bg-blue-50 text-brand-blue"
                  : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
              }`}
            >
              Аудит
            </Link>
          </div>
        ) : null}
        {LOCKED_SECTIONS.length > 0 ? (
          <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              {t("locked")}
            </p>
            {LOCKED_SECTIONS.map(({ key }) => (
              <p
                key={key}
                className="mt-1 px-3 text-xs text-slate-400 dark:text-slate-400"
              >
                {SECTION_LABELS_BY_LANG[lang][key]}
              </p>
            ))}
          </div>
        ) : null}
      </nav>
      <div className="shrink-0 border-t border-slate-200 px-5 py-3 dark:border-slate-800">
        <p className="text-[11px] text-slate-400">v{APP_VERSION}</p>
      </div>
    </aside>
  );
}
