"use client";

import { useEffect } from "react";
import { HTML_LANG } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";

/**
 * Keeps `<html lang>` in step with the language on screen. It matters beyond
 * accessibility: the stylesheet keys Chinese typography off it, and browsers
 * pick the right CJK font and line-breaking from it.
 */
export function LocaleSync() {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
  }, [locale]);

  return null;
}
