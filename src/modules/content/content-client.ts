import { redirectToLoginOnUnauthorized } from "@/modules/auth/unauthorized";
import { siteContentSchema, type LocalizedString, type SiteContent } from "./types";
import { createDefaultCards } from "./defaultCards";
import { createDefaultCredits, type CreditsContent } from "./defaultCredits";
import {
  createDefaultTariffs,
  normalizeTariffs,
} from "./defaultTariffs";
import { normalizeCredits } from "./normalizeCredits";

export type ContentMeta = {
  updatedAt?: string;
  updatedBy?: string;
  draftUpdatedAt?: string;
  draftUpdatedBy?: string;
  publishedUpdatedAt?: string;
  publishedUpdatedBy?: string;
  hasUnpublishedChanges?: boolean;
};

export type DraftResponse = {
  content: SiteContent;
  meta: ContentMeta;
};

const DEFAULT_CURRENCY_NAMES: Record<string, LocalizedString> = {
  USD: {
    ru: "ДОЛЛАР · USD",
    uz: "DOLLAR · USD",
    en: "DOLLAR · USD",
  },
  EUR: {
    ru: "ЕВРО · EUR",
    uz: "YEVRO · EUR",
    en: "EURO · EUR",
  },
  RUB: {
    ru: "РУБЛЬ · RUB",
    uz: "RUBL · RUB",
    en: "RUBLE · RUB",
  },
  CNY: {
    ru: "ЮАНЬ · CNY",
    uz: "YUAN · CNY",
    en: "YUAN · CNY",
  },
};

function withDefaultCurrencyNames(content: SiteContent): SiteContent {
  return {
    ...content,
    currency: {
      ...content.currency,
      rates: content.currency.rates.map((row) => {
        const hasName = Boolean(row.name.ru || row.name.uz || row.name.en);
        if (hasName) return row;
        const fallback = DEFAULT_CURRENCY_NAMES[row.code.toUpperCase()];
        return fallback ? { ...row, name: fallback } : row;
      }),
    },
  };
}

function readError(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") return fallback;
  const payload = data as {
    error?: unknown;
    message?: unknown;
  };

  if (typeof payload.message === "string" && payload.message.trim()) {
    return payload.message;
  }
  if (Array.isArray(payload.message) && payload.message.length > 0) {
    return payload.message
      .map((item) => (typeof item === "string" ? item : JSON.stringify(item)))
      .join("; ");
  }
  if (typeof payload.error === "string" && payload.error.trim()) {
    return payload.error;
  }
  return fallback;
}

export function parseDraftResponse(data: unknown): DraftResponse {
  const payload = data as { content?: unknown; meta?: ContentMeta };
  const raw = payload.content;
  const parsed = siteContentSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error("Некорректный формат контента с сервера");
  }
  const content = withDefaultCurrencyNames(parsed.data);
  const hadCredits =
    Boolean(raw) &&
    typeof raw === "object" &&
    raw !== null &&
    "credits" in raw &&
    Array.isArray((raw as { credits?: { products?: unknown[] } }).credits?.products) &&
    ((raw as { credits?: { products?: unknown[] } }).credits?.products?.length || 0) > 0;
  if (!hadCredits) {
    content.credits = createDefaultCredits();
  } else if (content.credits) {
    content.credits = normalizeCredits(content.credits as CreditsContent);
  }
  const hadCards =
    Boolean(raw) &&
    typeof raw === "object" &&
    raw !== null &&
    "cards" in raw &&
    Array.isArray((raw as { cards?: { products?: unknown[] } }).cards?.products) &&
    ((raw as { cards?: { products?: unknown[] } }).cards?.products?.length || 0) > 0;
  if (!hadCards) {
    content.cards = createDefaultCards();
  }
  const hadTariffs =
    Boolean(raw) &&
    typeof raw === "object" &&
    raw !== null &&
    "tariffs" in raw &&
    Boolean(
      (raw as { tariffs?: { individual?: unknown } }).tariffs?.individual
    );
  if (!hadTariffs) {
    content.tariffs = createDefaultTariffs();
  } else {
    content.tariffs = normalizeTariffs(
      (raw as { tariffs?: unknown }).tariffs
    );
  }
  return {
    content,
    meta: payload.meta ?? {},
  };
}

async function requestDraft(
  url: string,
  init?: RequestInit
): Promise<DraftResponse> {
  let res: Response;
  try {
    res = await fetch(url, {
      credentials: "same-origin",
      ...init,
    });
  } catch {
    throw new Error(
      "Backend недоступен. Запустите dashboard-api на порту 4000."
    );
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401) {
      await redirectToLoginOnUnauthorized();
      throw new Error("Требуется авторизация");
    }
    if (res.status === 503 || res.status >= 500) {
      throw new Error(
        readError(
          data,
          "Backend недоступен. Запустите dashboard-api на порту 4000."
        )
      );
    }
    throw new Error(readError(data, "Ошибка запроса к API"));
  }
  return parseDraftResponse(data);
}

export function loadDraft(): Promise<DraftResponse> {
  return requestDraft("/api/content/draft");
}

export function saveDraftContent(content: SiteContent): Promise<DraftResponse> {
  return requestDraft("/api/content/draft", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
}

export function publishDraft(): Promise<DraftResponse> {
  return requestDraft("/api/content/publish", { method: "POST" });
}
