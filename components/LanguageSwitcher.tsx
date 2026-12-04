"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { locales, localeLabels, type Locale } from "@/lib/i18n";
import { setLocaleCookie } from "@/lib/setLocaleCookie";

/** Width of one option (w-9) plus the gap between options (gap-1), in rem. */
const STEP_REM = 2.5;

export function LanguageSwitcher({ current }: { current: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  // The pill follows `shown`, which changes on click. The page only swaps
  // once the pill has slid across, since the new locale re-renders the
  // whole document and would otherwise cut the motion off.
  const [shown, setShown] = useState(current);

  function switchTo(locale: Locale) {
    if (locale === current) return;
    setShown(locale);
    setLocaleCookie(locale);
    const rest = pathname.split("/").slice(2).join("/");
    window.setTimeout(() => router.push(`/${locale}${rest ? `/${rest}` : ""}`), 220);
  }

  return (
    <div className="relative flex items-center gap-1 rounded-full border border-neutral-200 p-0.5 text-xs font-medium">
      <span
        aria-hidden
        className="absolute inset-y-0.5 left-0.5 w-9 rounded-full bg-foreground transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(${locales.indexOf(shown) * STEP_REM}rem)` }}
      />
      {locales.map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => switchTo(locale)}
          aria-current={locale === current}
          className={`relative w-9 rounded-full py-1 text-center transition-colors duration-300 ${
            locale === shown
              ? "text-background"
              : "text-neutral-500 hover:text-foreground"
          }`}
        >
          {localeLabels[locale]}
        </button>
      ))}
    </div>
  );
}
