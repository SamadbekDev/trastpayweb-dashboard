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
import { mockContent } from "@/data/mock-content";
import { mergeSiteContentWithFallback } from "@/lib/contentMerge";

type Meta = {
  updatedAt?: string;
  updatedBy?: string;
  draftUpdatedAt?: string;
  draftUpdatedBy?: string;
  publishedUpdatedAt?: string;
  publishedUpdatedBy?: string;
  hasUnpublishedChanges?: boolean;
  usingMockFallback?: boolean;
};

type ContentContextValue = {
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
  meta: Meta;
  loading: boolean;
  saving: boolean;
  publishing: boolean;
  message: string | null;
  error: string | null;
  saveDraft: () => Promise<void>;
  publish: () => Promise<void>;
  reload: () => Promise<void>;
};

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(mockContent);
  const [meta, setMeta] = useState<Meta>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/content/draft");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Не удалось загрузить");

      const merged = mergeSiteContentWithFallback(data?.content, mockContent);
      setContent(merged.content);
      setMeta({
        ...(data.meta ?? {}),
        usingMockFallback: Boolean(data.meta?.usingMockFallback) || merged.usedFallback,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка загрузки");
      setContent(mockContent);
      setMeta((m) => ({ ...m, usingMockFallback: true }));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const saveDraft = useCallback(async () => {
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch("/api/content/draft", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Не удалось сохранить");

      const merged = mergeSiteContentWithFallback(data?.content, mockContent);
      setContent(merged.content);
      setMeta({
        ...(data.meta ?? {}),
        usingMockFallback: Boolean(data.meta?.usingMockFallback) || merged.usedFallback,
      });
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
      const res = await fetch("/api/content/publish", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Не удалось опубликовать");

      const merged = mergeSiteContentWithFallback(data?.content, mockContent);
      setContent(merged.content);
      setMeta({
        ...(data.meta ?? {}),
        usingMockFallback: Boolean(data.meta?.usingMockFallback) || merged.usedFallback,
      });
      setMessage("Опубликовано");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка публикации");
    } finally {
      setPublishing(false);
    }
  }, []);

  const value = useMemo(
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

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}
