"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import { SECTION_KEYS, type SectionKey, type SiteContent } from "./types";
import {
  loadDraft,
  publishDraft,
  saveDraftContent,
  type ContentMeta,
  type DraftResponse,
} from "./content-client";
import { createEmptyContent } from "./emptyContent";

/**
 * `load` — the draft could not be loaded, editors are hidden (nothing to edit).
 * `save` — saving/publishing failed; the editors and the user's edits stay.
 */
export type ContentErrorKind = "load" | "save";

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
  /** Sections whose local edits are not saved yet. */
  dirtySections: ReadonlySet<SectionKey>;
  /** True when draft was loaded from API successfully. */
  backendAvailable: boolean;
  message: string | null;
  error: string | null;
  errorKind: ContentErrorKind | null;
  saveDraft: () => Promise<void>;
  /** Saves draft first if dirty, then publishes. */
  publish: () => Promise<void>;
  reload: () => Promise<void>;
  clearMessage: () => void;
  clearError: () => void;
};

/** Same as ContentState, but content is guaranteed (empty placeholder if offline). */
type LoadedContent = Omit<ContentState, "content" | "setContent"> & {
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
};

const ContentContext = createContext<ContentState | null>(null);

function snapshot(value: unknown): string {
  return JSON.stringify(value) ?? "";
}

function sectionSnapshots(content: SiteContent): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of SECTION_KEYS) {
    out[key] = snapshot((content as Record<string, unknown>)[key]);
  }
  return out;
}

/**
 * Owns draft content for the CMS:
 * load → edit in memory → save draft → publish.
 */
export function ContentProvider({ children }: { children: ReactNode }) {
  const { status } = useSession();
  const [content, setContent] = useState<SiteContent | null>(null);
  /** Per-section JSON of the last saved draft — base for the dirty checks. */
  const [saved, setSaved] = useState<Record<string, string> | null>(null);
  const [meta, setMeta] = useState<ContentMeta>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [backendAvailable, setBackendAvailable] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorKind, setErrorKind] = useState<ContentErrorKind | null>(null);

  // Latest content, readable after an `await` without stale closures.
  const contentRef = useRef<SiteContent | null>(null);
  contentRef.current = content;
  const busyRef = useRef(false);

  const applyDraft = useCallback((response: DraftResponse) => {
    setContent(response.content);
    setMeta(response.meta);
    setSaved(sectionSnapshots(response.content));
  }, []);

  /**
   * Applies a save/publish response without throwing away what the user typed
   * while the request was in flight.
   */
  const applyAfterWrite = useCallback(
    (response: DraftResponse, sent: SiteContent) => {
      if (contentRef.current === sent) {
        applyDraft(response);
      } else {
        setMeta(response.meta);
        setSaved(sectionSnapshots(sent));
      }
    },
    [applyDraft]
  );

  const dirtySections = useMemo(() => {
    const dirty = new Set<SectionKey>();
    if (!content || !saved) return dirty;
    for (const key of SECTION_KEYS) {
      if (snapshot((content as Record<string, unknown>)[key]) !== saved[key]) {
        dirty.add(key);
      }
    }
    return dirty;
  }, [content, saved]);

  const isDirty = dirtySections.size > 0;

  const showLoadError = useCallback((text: string) => {
    // Keep layout alive with empty content, not a thrown render.
    const empty = createEmptyContent();
    setContent(empty);
    setSaved(sectionSnapshots(empty));
    setMeta({});
    setBackendAvailable(false);
    setError(text);
    setErrorKind("load");
  }, []);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    setErrorKind(null);
    setMessage(null);
    try {
      applyDraft(await loadDraft());
      setBackendAvailable(true);
    } catch (e) {
      showLoadError(
        e instanceof Error ? e.message : "Не удалось подключиться к backend"
      );
    } finally {
      setLoading(false);
    }
  }, [applyDraft, showLoadError]);

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      setLoading(false);
      showLoadError("Требуется авторизация");
      return;
    }

    void reload();
  }, [status, reload, showLoadError]);

  const saveDraft = useCallback(async () => {
    const current = contentRef.current;
    if (!current || !backendAvailable || busyRef.current) return;
    busyRef.current = true;
    setSaving(true);
    setMessage(null);
    setError(null);
    setErrorKind(null);
    try {
      applyAfterWrite(await saveDraftContent(current), current);
      setMessage("Черновик сохранён");
    } catch (e) {
      // The draft is still loaded and the edits are still here — only report.
      setError(e instanceof Error ? e.message : "Ошибка сохранения");
      setErrorKind("save");
    } finally {
      busyRef.current = false;
      setSaving(false);
    }
  }, [backendAvailable, applyAfterWrite]);

  const publish = useCallback(async () => {
    const current = contentRef.current;
    if (!current || !backendAvailable || busyRef.current) return;
    busyRef.current = true;
    setPublishing(true);
    setMessage(null);
    setError(null);
    setErrorKind(null);
    try {
      const dirty = dirtySections.size > 0;
      if (dirty) {
        applyAfterWrite(await saveDraftContent(current), current);
      }
      const published = await publishDraft();
      if (contentRef.current === current || !dirty) {
        applyAfterWrite(published, current);
      } else {
        setMeta(published.meta);
      }
      setMessage(
        dirty ? "Сохранено и опубликовано на сайте" : "Опубликовано на сайте"
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка публикации");
      setErrorKind("save");
    } finally {
      busyRef.current = false;
      setPublishing(false);
    }
  }, [backendAvailable, dirtySections, applyAfterWrite]);

  // Closing the tab or reloading must not silently drop unsaved edits.
  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty]);

  // Ctrl+S / Cmd+S saves the draft instead of opening the browser dialog.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (isDirty) void saveDraft();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDirty, saveDraft]);

  const clearMessage = useCallback(() => setMessage(null), []);
  const clearError = useCallback(() => {
    setError(null);
    setErrorKind(null);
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
      dirtySections,
      backendAvailable,
      message,
      error,
      errorKind,
      saveDraft,
      publish,
      reload,
      clearMessage,
      clearError,
    }),
    [
      content,
      meta,
      loading,
      saving,
      publishing,
      isDirty,
      dirtySections,
      backendAvailable,
      message,
      error,
      errorKind,
      saveDraft,
      publish,
      reload,
      clearMessage,
      clearError,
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
