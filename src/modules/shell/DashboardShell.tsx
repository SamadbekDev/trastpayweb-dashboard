"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useContentState } from "@/modules/content";
import { EmptySectionsSkeleton } from "@/modules/sections/EmptySectionsSkeleton";
import { DashboardNav } from "./DashboardNav";
import { DraftToolbar } from "./DraftToolbar";
import { Toast } from "./Toast";

const TOAST_MS = 3000;

/**
 * CMS chrome: left nav + toolbar + content area.
 * Renders a stable empty skeleton until client is mounted and draft is ready.
 */
export function DashboardShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { status } = useSession();
  const {
    content,
    loading,
    message,
    error,
    backendAvailable,
    reload,
    clearMessage,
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

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [router]);

  const showEmptySkeleton =
    !mounted ||
    status !== "authenticated" ||
    loading ||
    !backendAvailable ||
    !content;

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      <DashboardNav open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <DraftToolbar onMenuToggle={() => setSidebarOpen((v) => !v)} />

        {mounted && error ? (
          <div className="flex shrink-0 items-center justify-between gap-3 bg-red-50 px-6 py-2 text-sm text-red-700">
            <span>{error}</span>
            <button
              type="button"
              className="rounded-md bg-white px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-200 hover:bg-red-50"
              onClick={() => void reload()}
            >
              Повторить
            </button>
          </div>
        ) : null}

        <main className="min-h-0 flex-1 overflow-y-auto bg-[#eceff3] p-4 sm:p-6 dark:bg-slate-900">
          {showEmptySkeleton ? <EmptySectionsSkeleton /> : children}
        </main>
      </div>

      {mounted && message ? (
        <Toast message={message} onClose={clearMessage} />
      ) : null}
    </div>
  );
}
