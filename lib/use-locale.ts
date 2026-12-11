"use client";

import { useMemo, useSyncExternalStore } from "react";
import { DEFAULT_LOCALE, translator, type Locale, type Translator } from "@/lib/i18n";

const STORAGE_KEY = "lang";

const listeners = new Set<() => void>();

/**
 * Held in memory as well as in storage, so the switch still works when storage
 * is blocked — it just will not outlive the tab.
 */
let current: Locale | null = null;

function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "zh";
}

function read(): Locale {
  if (current) return current;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // Private browsing or blocked storage — fall through to the default.
  }
  return DEFAULT_LOCALE;
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  // Another tab changed the language: forget the cached value and re-read.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      current = null;
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function setLocale(next: Locale) {
  current = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // The choice just will not persist.
  }
  listeners.forEach((notify) => notify());
}

/**
 * The visitor's language. The server — and so the static HTML — is always the
 * default language; a stored choice is applied right after hydration.
 */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_LOCALE);
}

/** `t("key")` in the current language. */
export function useT(): Translator {
  const locale = useLocale();
  return useMemo(() => translator(locale), [locale]);
}
