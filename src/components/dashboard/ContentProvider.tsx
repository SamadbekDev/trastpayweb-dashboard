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
import type { SiteContent } from "@/types/content";
import {
  loadDraft,
  publishDraft,
  saveDraftContent,
  type ContentMeta,
} from "@/lib/content-api";

type ContentContextValue = {
  content: SiteContent | null;
  setContent: React.Dispatch<React.SetStateAction<SiteContent | null>>;
  meta: ContentMeta;
  loading: boolean;
  saving: boolean;
  publishing: boolean;
  message: string | null;
  error: string | null;
  saveDraft: () => Promise<void>;
  publish: () => Promise<void>;
  reload: () => Promise<void>;
};

type LoadedContentContextValue = Omit<
  ContentContextValue,
  "content" | "setContent"
> & {
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
};

const ContentContext = createContext<ContentContextValue | null>(null);

function applyDraftResponse(
  response: { content: SiteContent; meta: ContentMeta },
  setContent: React.Dispatch<React.SetStateAction<SiteContent | null>>,
  setMeta: React.Dispatch<React.SetStateAction<ContentMeta>>
) {
  setContent(response.content);
  setMeta(response.meta);
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [meta, setMeta] = useState<ContentMeta>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await loadDraft();
      applyDraftResponse(response, setContent, setMeta);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка загрузки");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const saveDraft = useCallback(async () => {
    if (!content) return;

    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      const response = await saveDraftContent(content);
      applyDraftResponse(response, setContent, setMeta);
      setMessage("Сохранено в черновик");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  }, [content]);

  const publish = useCallback(async () => {
    setPublishing(true);
    setMessage(null);
    setError(null);
    try {
      const response = await publishDraft();
      applyDraftResponse(response, setContent, setMeta);
      setMessage("Опубликовано");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка публикации");
    } finally {
      setPublishing(false);
    }
  }, []);

  const value = useMemo<ContentContextValue>(
    () => ({
      content,
      setContent,
      meta,
      loading,
      saving,
      publishing,
      message,
      error,
      saveDraft,
      publish,
      reload,
    }),
    [
      content,
      meta,
      loading,
      saving,
      publishing,
      message,
      error,
      saveDraft,
      publish,
      reload,
    ]
  );

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
}

export function useContentContext(): ContentContextValue {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}

export function useContent(): LoadedContentContextValue {
  const ctx = useContentContext();
  if (!ctx.content) {
    throw new Error("Content is not loaded yet");
  }

  return {
    ...ctx,
    content: ctx.content,
    setContent: setContentForLoaded(ctx.setContent),
  };
}

function setContentForLoaded(
  setContent: React.Dispatch<React.SetStateAction<SiteContent | null>>
): React.Dispatch<React.SetStateAction<SiteContent>> {
  return (update) => {
    setContent((prev) => {
      if (!prev) return prev;
      return typeof update === "function"
        ? (update as (prev: SiteContent) => SiteContent)(prev)
        : update;
    });
  };
}
