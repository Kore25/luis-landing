import Link from "next/link";
import { locales, type Locale } from "../[lang]/dictionaries";

export function LanguageSwitch({ lang, label }: { lang: Locale; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full bg-white/15 p-0.5">
      {locales.map((l) => {
        const active = l === lang;
        return (
          <Link
            key={l}
            href={`/${l}`}
            hrefLang={l}
            aria-current={active ? "true" : undefined}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide focus-visible:outline-2 focus-visible:outline-peach ${
              active ? "bg-peach text-ink" : "text-white hover:bg-white/10"
            }`}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}
