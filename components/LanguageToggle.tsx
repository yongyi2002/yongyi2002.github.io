"use client";

import { setLocale, useLocale, useT } from "@/lib/use-locale";

/**
 * Flips between English and Chinese. The label names the language you would
 * switch *to* — 中 while reading English, EN while reading Chinese — which is
 * the convention bilingual sites use, since a reader who cannot yet read the
 * current language can still find the way out of it.
 */
export function LanguageToggle() {
  const locale = useLocale();
  const t = useT();

  return (
    <button
      type="button"
      onClick={() => setLocale(locale === "en" ? "zh" : "en")}
      aria-label={t("lang.switch")}
      title={t("lang.switch")}
      lang={locale === "en" ? "zh-CN" : "en"}
      className="grid size-8 place-items-center rounded-full border border-line font-mono text-[11px] text-muted transition-colors hover:text-foreground"
    >
      {t("lang.short")}
    </button>
  );
}
