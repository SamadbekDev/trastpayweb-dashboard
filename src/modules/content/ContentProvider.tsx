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
  /** True when draft was loaded from API successfully. */
  backendAvailable: boolean;
  message: string | null;
  error: string | null;
  saveDraft: () => Promise<void>;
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

function applyDraft(
  response: { content: SiteContent; meta: ContentMeta },
  setContent: React.Dispatch<React.SetStateAction<SiteContent | null>>,
  setMeta: React.Dispatch<React.SetStateAction<ContentMeta>>
) {
  setContent(response.content);
  setMeta(response.meta);
}

/**
 * Owns draft content for the CMS:
 * load → edit in memory → save draft → publish.
 */
export function ContentProvider({ children }: { children: ReactNode }) {
  const { status } = useSession();
  const [content, setContent] = useState<SiteContent | null>(null);
  const [meta, setMeta] = useState<ContentMeta>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [backendAvailable, setBackendAvailable] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      applyDraft(await loadDraft(), setContent, setMeta);
      setBackendAvailable(true);
    } catch (e) {
      // Keep layout alive with empty content, not a thrown render.
      setContent(createEmptyContent());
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
  }, []);

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      setLoading(false);
      setContent(createEmptyContent());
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
      applyDraft(await saveDraftContent(content), setContent, setMeta);
      setBackendAvailable(true);
      setMessage("Успешно сохранен в черновик");
    } catch (e) {
      setBackendAvailable(false);
      setError(e instanceof Error ? e.message : "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  }, [content, backendAvailable]);

  const publish = useCallback(async () => {
    if (!backendAvailable) return;
    setPublishing(true);
    setMessage(null);
    setError(null);
    try {
      applyDraft(await publishDraft(), setContent, setMeta);
      setBackendAvailable(true);
      setMessage("Успешно опубликован");
    } catch (e) {
      setBackendAvailable(false);
      setError(e instanceof Error ? e.message : "Ошибка публикации");
    } finally {
      setPublishing(false);
    }
  }, [backendAvailable]);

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
