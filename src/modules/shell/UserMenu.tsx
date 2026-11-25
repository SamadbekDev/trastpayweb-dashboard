"use client";

import { useEffect, useRef, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useI18n } from "@/i18n/useI18n";
import { useContentState } from "@/modules/content";

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "AD";
}

function LogoutIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export function UserMenu() {
  const { t } = useI18n();
  const { data: session, status } = useSession();
  const { isDirty } = useContentState();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Stable placeholder until session is known (matches SSR).
  const ready = status !== "loading";
  const displayName = ready
    ? (session?.user?.name ?? session?.user?.email ?? "Admin")
    : "Admin";
  const role = ready ? (session?.user?.role ?? "admin") : "admin";
  const roleLabel =
    role === "super_admin" ? t("roleSuperAdmin") : t("roleAdmin");
  const initials = getInitials(displayName);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition hover:bg-slate-50 dark:hover:bg-slate-900"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-xs font-bold uppercase text-brand-blue dark:bg-blue-500/20 dark:text-blue-300">
          {initials}
        </span>
        <span className="hidden max-w-[180px] truncate text-sm font-medium text-slate-700 dark:text-slate-200 2xl:block">
          {displayName}
        </span>
      </button>

      {open ? (
        <div className="absolute right-0 top-full z-30 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
          <div className="flex justify-center border-b border-slate-100 px-4 py-5 dark:border-slate-800">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-blue/10 text-lg font-bold uppercase text-brand-blue dark:bg-blue-500/20 dark:text-blue-300">
              {initials}
            </span>
          </div>
          <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
            <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
              {displayName}
            </p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {roleLabel}
            </p>
          </div>
          <button
            type="button"
            className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
            onClick={() => {
              if (isDirty && !window.confirm(t("leaveUnsaved"))) return;
              void signOut({ callbackUrl: "/login" });
            }}
          >
            <LogoutIcon />
            {t("logout")}
          </button>
        </div>
      ) : null}
    </div>
  );
}
