"use client";

import { useSession } from "next-auth/react";
import { useI18n } from "@/i18n/useI18n";
import { useContentState } from "@/modules/content";
import { LangSelector } from "./LangSelector";
import { UserMenu } from "./UserMenu";

/** Status badge + save draft + publish. */
export function DraftToolbar() {
  const { t } = useI18n();
  const { data: session, status } = useSession();
  const { meta, saving, publishing, saveDraft, publish, loading, backendAvailable } =
    useContentState();
  const isPublisher =
    status === "authenticated" && session?.user?.role === "super_admin";
  const actionsDisabled =
    status !== "authenticated" || saving || loading || !backendAvailable;

  return (
    <header className="z-20 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-wrap items-center gap-2">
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
