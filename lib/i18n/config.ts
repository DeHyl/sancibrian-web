export const locales = ["en", "es", "fr", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
};

/** Regional tags for dates, structured data and Open Graph. */
export const localeTags: Record<Locale, string> = {
  en: "en-US",
  es: "es-CO",
  fr: "fr-FR",
  de: "de-DE",
};

/** Picks the text for a locale. TypeScript requires every language to be present. */
export function pick<T>(locale: string, values: Record<Locale, T>): T {
  return values[locale as Locale] ?? values[defaultLocale];
}

/** hreflang map for a page that exists in every language. */
export function languageAlternates(path = "", base = ""): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((locale) => [locale, `${base}/${locale}${path}`])
  ) as Record<Locale, string>;
}
