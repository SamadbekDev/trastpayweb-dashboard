"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useI18n } from "@/i18n/useI18n";
import type { Lang } from "@/i18n/lang";
import { useContentState } from "@/modules/content";
import { ConfirmDialog } from "./ConfirmDialog";
import { Icon } from "./icons";
import { LangSelector } from "./LangSelector";
import { UserMenu } from "./UserMenu";

type Props = {
  onMenuToggle: () => void;
};

const LOCALES: Record<Lang, string> = { ru: "ru-RU", en: "en-GB", uz: "uz-UZ" };

function formatWhen(iso: string | undefined, lang: Lang): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleString(LOCALES[lang], {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Content status + "save draft" + "publish" — always visible on top. */
export function DraftToolbar({ onMenuToggle }: Props) {
  const { t, lang } = useI18n();
  const { data: session, status } = useSession();
  const {
    meta,
    saving,
    publishing,
    isDirty,
    saveDraft,
    publish,
    loading,
    backendAvailable,
  } = useContentState();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isPublisher =
    status === "authenticated" && session?.user?.role === "super_admin";
  const actionsDisabled =
    status !== "authenticated" ||
    saving ||
    publishing ||
    loading ||
    !backendAvailable;

  const canPublish = isDirty || Boolean(meta.hasUnpublishedChanges);
  const publishDisabled = actionsDisabled || !canPublish;

  const state = !backendAvailable
    ? "offline"
    : isDirty
      ? "unsaved"
      : meta.hasUnpublishedChanges
        ? "draft"
        : "published";

  const STATUS = {
    offline: {
      label: t("statusOffline"),
      dot: "bg-slate-400",
      pill: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
    },
    unsaved: {
      label: t("statusUnsaved"),
      dot: "bg-amber-500 animate-pulse",
      pill: "bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/30",
    },
    draft: {
      label: t("statusHasDraft"),
      dot: "bg-blue-500",
      pill: "bg-blue-50 text-blue-800 ring-1 ring-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-500/30",
    },
    published: {
      label: t("statusDraftMatched"),
      dot: "bg-emerald-500",
      pill: "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30",
    },
  }[state];

  const publishedAt = formatWhen(meta.publishedUpdatedAt, lang);
  const savedAt = formatWhen(meta.draftUpdatedAt ?? meta.updatedAt, lang);
  const details = [
    savedAt ? `${t("lastSaved")}: ${savedAt}` : null,
    publishedAt
      ? `${t("lastPublished")}: ${publishedAt}${
          meta.publishedUpdatedBy ? ` · ${meta.publishedUpdatedBy}` : ""
        }`
      : null,
  ].filter(Boolean);

  return (
    <header className="z-20 flex shrink-0 items-center gap-3 border-b border-slate-200 bg-white/90 px-3 py-2.5 backdrop-blur sm:px-6 dark:border-slate-800 dark:bg-slate-950/90">
      <button
        type="button"
        aria-label={t("openMenu")}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
        onClick={onMenuToggle}
      >
        <Icon name="menu" size={20} />
      </button>

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          className={`inline-flex w-fit max-w-full items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${STATUS.pill}`}
          role="status"
          title={STATUS.label}
        >
          <span className={`h-2 w-2 shrink-0 rounded-full ${STATUS.dot}`} />
          <span className="truncate">{STATUS.label}</span>
        </span>
        {details.length > 0 ? (
          <span className="hidden truncate pl-1 text-[11px] text-slate-400 xl:block">
            {details.join("  ·  ")}
          </span>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          className="btn-secondary gap-2"
          aria-label={t("saveDraft")}
          disabled={actionsDisabled || !isDirty}
          title={isDirty ? t("saveHint") : t("statusDraftMatched")}
          onClick={() => void saveDraft()}
        >
          <Icon name="save" size={16} />
          <span className="hidden md:inline">
            {saving ? t("saving") : t("saveDraft")}
          </span>
        </button>

        {isPublisher ? (
          <button
            type="button"
            className="btn-primary gap-2"
            aria-label={isDirty ? t("saveAndPublish") : t("publish")}
            disabled={publishDisabled}
            title={
              publishDisabled && !actionsDisabled
                ? t("publishDisabledHint")
                : undefined
            }
            onClick={() => setConfirmOpen(true)}
          >
            <Icon name="upload" size={16} />
            <span className="hidden md:inline">
              {publishing
                ? t("publishing")
                : isDirty
                  ? t("saveAndPublish")
                  : t("publish")}
            </span>
          </button>
        ) : null}

        <span className="mx-1 hidden h-6 w-px bg-slate-200 dark:bg-slate-800 sm:block" />
        <LangSelector />
        <UserMenu />
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={t("publishConfirmTitle")}
        confirmLabel={isDirty ? t("saveAndPublish") : t("publish")}
        cancelLabel={t("cancel")}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          void publish();
        }}
      >
        <p>{t("publishConfirmText")}</p>
        {isDirty ? <p>{t("publishConfirmUnsaved")}</p> : null}
      </ConfirmDialog>
    </header>
  );
}
