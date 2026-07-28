"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import type { SiteContent } from "./types";
import {
  loadDraft,
  publishDraft,
  saveDraftContent,
  type ContentMeta,
} from "./content-client";
import { createEmptyContent } from "./emptyContent";

/** Full content state — content may be null while loading or on error. */
type ContentState = {
  content: SiteContent | null;
  setContent: React.Dispatch<React.SetStateAction<SiteContent | null>>;
  meta: ContentMeta;
  loading: boolean;
  saving: boolean;
  publishing: boolean;
  /** Local edits not yet saved to draft API. */
  isDirty: boolean;
  /** True when draft was loaded from API successfully. */
  backendAvailable: boolean;
  message: string | null;
  error: string | null;
  saveDraft: () => Promise<void>;
  /** Saves draft first if dirty, then publishes. */
  publish: () => Promise<void>;
  reload: () => Promise<void>;
  clearMessage: () => void;
};

/** Same as ContentState, but content is guaranteed (empty placeholder if offline). */
type LoadedContent = Omit<ContentState, "content" | "setContent"> & {
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
};

const ContentContext = createContext<ContentState | null>(null);

function snapshot(content: SiteContent): string {
  return JSON.stringify(content);
}

/**
 * Owns draft content for the CMS:
 * load → edit in memory → save draft → publish.
 */
export function ContentProvider({ children }: { children: ReactNode }) {
  const { status } = useSession();
  const [content, setContent] = useState<SiteContent | null>(null);
  const [savedSnapshot, setSavedSnapshot] = useState<string | null>(null);
  const [meta, setMeta] = useState<ContentMeta>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [backendAvailable, setBackendAvailable] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const applyDraft = useCallback(
    (response: { content: SiteContent; meta: ContentMeta }) => {
      setContent(response.content);
      setMeta(response.meta);
      setSavedSnapshot(snapshot(response.content));
    },
    []
  );

  const isDirty = useMemo(() => {
    if (!content || savedSnapshot === null) return false;
    return snapshot(content) !== savedSnapshot;
  }, [content, savedSnapshot]);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      applyDraft(await loadDraft());
      setBackendAvailable(true);
    } catch (e) {
      // Keep layout alive with empty content, not a thrown render.
      const empty = createEmptyContent();
      setContent(empty);
      setSavedSnapshot(snapshot(empty));
      setMeta({});
      setBackendAvailable(false);
      setError(
        e instanceof Error
          ? e.message
          : "Не удалось подключиться к backend"
      );
    } finally {
      setLoading(false);
    }
  }, [applyDraft]);

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      setLoading(false);
      const empty = createEmptyContent();
      setContent(empty);
      setSavedSnapshot(snapshot(empty));
      setBackendAvailable(false);
      setError("Требуется авторизация");
      return;
    }

    void reload();
  }, [status, reload]);

  const saveDraft = useCallback(async () => {
    if (!content || !backendAvailable) return;
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      applyDraft(await saveDraftContent(content));
      setBackendAvailable(true);
      setMessage("Успешно сохранен в черновик");
    } catch (e) {
      setBackendAvailable(false);
      setError(e instanceof Error ? e.message : "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  }, [content, backendAvailable, applyDraft]);

  const publish = useCallback(async () => {
    if (!backendAvailable || !content) return;
    setPublishing(true);
    setMessage(null);
    setError(null);
    try {
      const dirty = snapshot(content) !== savedSnapshot;
      if (dirty) {
        applyDraft(await saveDraftContent(content));
      }
      applyDraft(await publishDraft());
      setBackendAvailable(true);
      setMessage(
        dirty ? "Сохранено в черновик и опубликовано" : "Успешно опубликован"
      );
    } catch (e) {
      setBackendAvailable(false);
      setError(e instanceof Error ? e.message : "Ошибка публикации");
    } finally {
      setPublishing(false);
    }
  }, [backendAvailable, content, savedSnapshot, applyDraft]);

  const clearMessage = useCallback(() => {
    setMessage(null);
  }, []);

  const value = useMemo<ContentState>(
    () => ({
      content,
      setContent,
      meta,
      loading,
      saving,
      publishing,
      isDirty,
      backendAvailable,
      message,
      error,
      saveDraft,
      publish,
      reload,
      clearMessage,
    }),
    [
      content,
      meta,
      loading,
      saving,
      publishing,
      isDirty,
      backendAvailable,
      message,
      error,
      saveDraft,
      publish,
      reload,
      clearMessage,
    ]
  );

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
}

/** For shell/chrome — works before content is loaded. */
export function useContentState(): ContentState {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error("useContentState must be used within ContentProvider");
  }
  return ctx;
}

/**
 * For section editors. Never throws on missing data —
 * falls back to empty content so layout does not crash.
 */
export function useContent(): LoadedContent {
  const ctx = useContentState();
  const content = ctx.content ?? createEmptyContent();

  return {
    ...ctx,
    content,
    setContent: (update) => {
      ctx.setContent((prev) => {
        const base = prev ?? createEmptyContent();
        return typeof update === "function" ? update(base) : update;
      });
    },
  };
}
