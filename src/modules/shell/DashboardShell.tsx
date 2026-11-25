"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { useI18n } from "@/i18n/useI18n";
import { useContentState } from "@/modules/content";
import { EmptySectionsSkeleton } from "@/modules/sections/EmptySectionsSkeleton";
import { DashboardNav } from "./DashboardNav";
import { DraftToolbar } from "./DraftToolbar";
import { Icon } from "./icons";
import { Toast } from "./Toast";

const TOAST_MS = 3000;

/** Pages that do not edit site content and work without the draft. */
const STANDALONE_PAGES = ["/dashboard/admins", "/dashboard/audit"];

/**
 * CMS chrome: left nav + toolbar + content area.
 * Renders a loading skeleton until the client is mounted and the draft is ready.
 */
export function DashboardShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useI18n();
  const { status } = useSession();
  const {
    content,
    loading,
    message,
    error,
    errorKind,
    backendAvailable,
    reload,
    clearMessage,
    clearError,
  } = useContentState();

  // Avoid SSR/client markup mismatch from session + localStorage-driven UI.
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(() => clearMessage(), TOAST_MS);
    return () => window.clearTimeout(id);
  }, [message, clearMessage]);

  // Close the mobile sidebar after navigating.
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const standalone = STANDALONE_PAGES.some((p) => pathname.startsWith(p));
  const ready =
    mounted && status === "authenticated" && !loading && Boolean(content);
  const loadFailed = ready && !backendAvailable && errorKind === "load";

  let body: React.ReactNode;
  if (standalone && mounted && status === "authenticated") {
    body = children;
  } else if (loadFailed && status === "authenticated") {
    body = (
      <div className="mx-auto mt-16 max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10">
          <Icon name="alert" size={24} />
        </span>
        <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
          {t("loadFailedTitle")}
        </h2>
        <p className="mt-2 text-sm text-slate-500">{t("loadFailedText")}</p>
        {error ? (
          <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500 dark:bg-slate-900">
            {error}
          </p>
        ) : null}
        <button
          type="button"
          className="btn-primary mt-6"
          onClick={() => void reload()}
        >
          {t("retry")}
        </button>
      </div>
    );
  } else if (!ready || !backendAvailable) {
    body = <EmptySectionsSkeleton />;
  } else {
    body = children;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-slate-900/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      <DashboardNav open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <DraftToolbar onMenuToggle={() => setSidebarOpen((v) => !v)} />

        {mounted && error && errorKind === "save" ? (
          <div
            role="alert"
            className="flex shrink-0 items-start gap-3 border-b border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-800 sm:px-6 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200"
          >
            <Icon name="alert" className="mt-0.5" />
            <span className="min-w-0 flex-1">{error}</span>
            <button
              type="button"
              className="shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold hover:bg-red-100 dark:hover:bg-red-500/20"
              onClick={clearError}
            >
              {t("dismiss")}
            </button>
          </div>
        ) : null}

        <main className="min-h-0 flex-1 overflow-y-auto bg-slate-50 p-4 sm:p-6 lg:p-8 dark:bg-slate-900">
          {body}
        </main>
      </div>

      {mounted && message ? (
        <Toast message={message} onClose={clearMessage} />
      ) : null}
    </div>
  );
}
