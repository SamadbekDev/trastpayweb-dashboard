"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/useI18n";
import { SECTION_LABELS_BY_LANG } from "@/i18n/sectionLabels";
import { useContentState } from "@/modules/content";
import { EDITABLE_SECTIONS } from "@/modules/sections/registry";
import { SECTION_GROUPS, SECTION_META } from "@/modules/sections/sectionMeta";
import { APP_VERSION } from "@/shared/version";
import { Icon } from "./icons";

type Props = {
  open: boolean;
  onClose: () => void;
};

function NavLink({
  href,
  active,
  icon,
  label,
  dirty,
  onClick,
}: {
  href: string;
  active: boolean;
  icon: React.ComponentProps<typeof Icon>["name"];
  label: string;
  dirty?: boolean;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
        active
          ? "bg-brand-blue/10 text-brand-blue dark:bg-blue-500/15 dark:text-blue-300"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
      }`}
    >
      <Icon
        name={icon}
        className={
          active
            ? "text-brand-blue dark:text-blue-300"
            : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200"
        }
      />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {dirty ? (
        <span
          className="h-2 w-2 shrink-0 rounded-full bg-amber-500"
          title="Есть несохранённые правки"
        />
      ) : null}
    </Link>
  );
}

export function DashboardNav({ open, onClose }: Props) {
  const { lang, t } = useI18n();
  const pathname = usePathname();
  const { data: session } = useSession();
  const { dirtySections } = useContentState();
  const isSuperAdmin = session?.user?.role === "super_admin";
  const [query, setQuery] = useState("");

  const labels = SECTION_LABELS_BY_LANG[lang];
  const q = query.trim().toLowerCase();

  const groups = useMemo(
    () =>
      SECTION_GROUPS.map((group) => ({
        ...group,
        sections: EDITABLE_SECTIONS.filter(
          ({ key }) =>
            SECTION_META[key].group === group.id &&
            (!q ||
              labels[key].toLowerCase().includes(q) ||
              SECTION_META[key].description[lang].toLowerCase().includes(q))
        ),
      })).filter((g) => g.sections.length > 0),
    [q, labels, lang]
  );

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 flex h-screen w-72 shrink-0 flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950 lg:relative lg:w-64 lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex shrink-0 items-center gap-3 px-4 pb-3 pt-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue text-sm font-bold text-white shadow-sm">
          T
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {t("appName")}
          </p>
          <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
            {t("navTitle")}
          </p>
        </div>
        <button
          type="button"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          onClick={onClose}
          aria-label={t("closeMenu")}
        >
          <Icon name="close" />
        </button>
      </div>

      <div className="shrink-0 px-3 pb-2">
        <label className="relative block">
          <Icon
            name="search"
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("navSearch")}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-blue-900/40"
          />
        </label>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        {!q ? (
          <NavLink
            href="/dashboard"
            active={pathname === "/dashboard"}
            icon="home"
            label={t("overview")}
            onClick={onClose}
          />
        ) : null}

        {groups.map((group) => (
          <div key={group.id} className="mt-4">
            <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t(group.label)}
            </p>
            <div className="space-y-0.5">
              {group.sections.map(({ key }) => (
                <NavLink
                  key={key}
                  href={`/dashboard/${key}`}
                  active={isActive(`/dashboard/${key}`)}
                  icon={SECTION_META[key].icon}
                  label={labels[key]}
                  dirty={dirtySections.has(key)}
                  onClick={onClose}
                />
              ))}
            </div>
          </div>
        ))}

        {q && groups.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-slate-400">
            {t("noResults")}
          </p>
        ) : null}

        {!q ? (
          <div className="mt-4">
            <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t("groupInbox")}
            </p>
            <NavLink
              href="/dashboard/resumes"
              active={isActive("/dashboard/resumes")}
              icon="briefcase"
              label={t("resumes")}
              onClick={onClose}
            />
          </div>
        ) : null}

        {isSuperAdmin && !q ? (
          <div className="mt-4">
            <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t("groupAdmin")}
            </p>
            <div className="space-y-0.5">
              <NavLink
                href="/dashboard/admins"
                active={isActive("/dashboard/admins")}
                icon="users"
                label={t("admins")}
                onClick={onClose}
              />
              <NavLink
                href="/dashboard/audit"
                active={isActive("/dashboard/audit")}
                icon="history"
                label={t("audit")}
                onClick={onClose}
              />
            </div>
          </div>
        ) : null}
      </nav>

      <div className="shrink-0 border-t border-slate-200 px-5 py-3 dark:border-slate-800">
        <p className="text-[11px] text-slate-400">v{APP_VERSION}</p>
      </div>
    </aside>
  );
}
