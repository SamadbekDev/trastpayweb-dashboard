"use client";

import { useCallback } from "react";
import { useI18n } from "@/i18n/useI18n";
import { displayL } from "./localized";
import type { LocalizedString } from "./types";

/** displayL bound to the current UI language. */
export function useDisplayL() {
  const { lang } = useI18n();
  return useCallback(
    (ls: LocalizedString | unknown) => displayL(ls, lang),
    [lang]
  );
}
