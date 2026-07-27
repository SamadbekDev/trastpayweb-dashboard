"use client";

import { useSession } from "next-auth/react";
import { useI18n } from "@/i18n/useI18n";
import { useContentState } from "@/modules/content";
import { LangSelector } from "./LangSelector";
import { UserMenu } from "./UserMenu";

type Props = {
  onMenuToggle: () => void;
};

/** Status badge + save draft + publish. */
export function DraftToolbar({ onMenuToggle }: Props) {
  const { t } = useI18n();
  const { data: session, status } = useSession();
  const { meta, saving, publishing, saveDraft, publish, loading, backendAvailable } =
    useContentState();
  const isPublisher =
    status === "authenticated" && session?.user?.role === "super_admin";
  const actionsDisabled =
    status !== "authenticated" || saving || loading || !backendAvailable;

  return (
    <header className="z-20 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-3 py-3 sm:px-6 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-wrap items-center gap-2">
        {/* Hamburger — only on < lg */}
        <button
          type="button"
          aria-label="Открыть меню"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          onClick={onMenuToggle}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <rect y="3" width="20" height="2" rx="1" />
            <rect y="9" width="20" height="2" rx="1" />
            <rect y="15" width="20" height="2" rx="1" />
          </svg>
        </button>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            !backendAvailable
              ? "bg-slate-100 text-slate-600"
              : meta.hasUnpublishedChanges
                ? "bg-amber-100 text-amber-800"
                : "bg-emerald-100 text-emerald-800"
          }`}
        >
          {!backendAvailable
            ? "Backend недоступен"
            : meta.hasUnpublishedChanges
              ? t("statusHasDraft")
              : t("statusDraftMatched")}
        </span>
        <button
          type="button"
          className="btn-primary"
          disabled={actionsDisabled}
          onClick={() => void saveDraft()}
        >
          {saving ? t("saving") : t("saveDraft")}
        </button>
        {isPublisher ? (
          <button
            type="button"
            className="btn-secondary"
            disabled={actionsDisabled}
            onClick={() => void publish()}
          >
            {publishing ? t("publishing") : t("publish")}
          </button>
        ) : null}
      </div>

      <div className="flex items-center gap-3">
        <LangSelector />
        <UserMenu />
      </div>
    </header>
  );
}
