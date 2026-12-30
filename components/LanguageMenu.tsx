"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, locales, type Locale } from "@/lib/i18n/config";
import { useDictionary } from "@/lib/i18n/DictionaryProvider";

/** Languages with translated articles. In the others, a post links to the blog list. */
const BLOG_LOCALES: readonly Locale[] = ["en", "es"];

/** Same page in another language. */
function useLocalePath() {
  const { locale } = useDictionary();
  const pathname = usePathname();
  return (target: Locale) => {
    const path = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "");
    return `/${target}${!BLOG_LOCALES.includes(target) && path.startsWith("/blog/") ? "/blog" : path}`;
  };
}

export function LanguageMenu({ isScrolled }: { isScrolled: boolean }) {
  const { dict, locale } = useDictionary();
  const localePath = useLocalePath();
  const [isOpen, setIsOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && isOpen) {
          setIsOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`${dict.nav.language}: ${localeNames[locale]}`}
        className={`flex items-center gap-1 text-sm font-medium px-3 py-1 rounded-full border transition-colors ${
          isScrolled
            ? "border-caribe text-caribe hover:bg-caribe hover:text-perla"
            : "border-perla text-perla hover:bg-perla hover:text-caribe"
        }`}
      >
        {locale.toUpperCase()}
        <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>
      {isOpen && (
        <ul className="absolute right-0 top-full mt-2 min-w-[9rem] py-2 bg-perla rounded-lg shadow-xl">
          {locales.map((item) => (
            <li key={item}>
              <Link
                href={localePath(item)}
                hrefLang={item}
                lang={item}
                aria-current={item === locale ? "true" : undefined}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 text-base hover:text-bronze ${
                  item === locale ? "text-caribe font-semibold" : "text-oscuro"
                }`}
              >
                {localeNames[item]}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function LanguageList({ onSelect }: { onSelect: () => void }) {
  const { dict, locale } = useDictionary();
  const localePath = useLocalePath();

  return (
    <ul aria-label={dict.nav.language} className="flex flex-wrap gap-x-6">
      {locales.map((item) => (
        <li key={item}>
          <Link
            href={localePath(item)}
            hrefLang={item}
            lang={item}
            aria-current={item === locale ? "true" : undefined}
            onClick={onSelect}
            className={`block font-medium py-2 hover:text-bronze text-caribe ${
              item === locale ? "underline underline-offset-4 decoration-2" : ""
            }`}
          >
            {localeNames[item]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
