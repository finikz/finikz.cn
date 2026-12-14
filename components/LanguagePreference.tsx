"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { localeFromPath, locales, localeTags, localizedPath, type Locale } from "@/lib/i18n";

const storageKey = "finikz-language";
const localeLabels: Record<Locale, string> = { zh: "中文", en: "EN", fr: "FR" };

// Keeps <html lang> in step with client-side route transitions; initial load is handled inline in <head> (lib/language-redirect.ts).
export function LanguagePreference() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = localeTags[localeFromPath(pathname || window.location.pathname)];
  }, [pathname]);

  return null;
}

export function LanguageSwitch({ path, locale, availableLocales = locales }: { path: string; locale: Locale; availableLocales?: readonly Locale[] }) {
  if (availableLocales.length < 2) return null;
  return (
    <div className="language-switcher" role="group" aria-label={locale === "zh" ? "选择语言" : locale === "fr" ? "Choisir la langue" : "Choose a language"}>
      {availableLocales.map((target) => {
        return (
          <Link
            aria-current={target === locale ? "page" : undefined}
            className={target === locale ? "language-switch active" : "language-switch"}
            href={localizedPath(target, path)}
            hrefLang={localeTags[target]}
            key={target}
            onClick={() => {
              try {
                window.localStorage.setItem(storageKey, target);
              } catch {
                // The link still works when browser storage is unavailable.
              }
            }}
          >
            {localeLabels[target]}
          </Link>
        );
      })}
    </div>
  );
}
