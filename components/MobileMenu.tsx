"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

/** The header nav is hidden below `sm`, so on phones the projects live in a
 * tray that rises from the bottom of the screen (after Family's trays): the
 * page stays in view behind it, and the menu button's three lines fold into
 * an ✕ rather than swapping icons. */
export function MobileMenu({ lang }: { lang: Locale }) {
  const t = ui[lang].nav;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: `/${lang}/projects/piyonna`, label: t.piyonna },
    { href: `/${lang}/projects/zigzag`, label: t.zigzag },
    { href: `/${lang}/projects/methinks-pm`, label: `${t.methinks} · ${t.methinksPm}` },
    { href: `/${lang}/projects/methinks-research`, label: `${t.methinks} · ${t.methinksResearch}` },
    { href: `/${lang}/projects/side`, label: t.side },
  ];

  const line =
    "absolute left-[7px] h-[1.5px] w-[18px] rounded-full bg-foreground transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none";

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-label={lang === "ko" ? (open ? "메뉴 닫기" : "메뉴 열기") : open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="relative z-50 -mr-1.5 block size-8"
      >
        <span className={`${line} top-[10px] ${open ? "translate-y-[5px] rotate-45" : ""}`} />
        <span className={`${line} top-[15px] ${open ? "scale-x-0 opacity-0" : ""}`} />
        <span className={`${line} top-[20px] ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
      </button>

      {/* Backdrop: tapping outside the tray closes it. */}
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/10 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <nav
        id="mobile-menu"
        aria-label={lang === "ko" ? "프로젝트" : "Projects"}
        inert={!open}
        className={`fixed inset-x-2 bottom-2 z-50 rounded-[1.75rem] border border-hairline bg-background px-5 pb-4 pt-5 shadow-[0_16px_48px_rgba(0,0,0,0.12)] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none ${
          open ? "translate-y-0" : "translate-y-[calc(100%+1rem)]"
        }`}
      >
        <p className="pb-2 text-sm text-soft">{lang === "ko" ? "프로젝트" : "Projects"}</p>
        <ul>
          {links.map((link) => {
            const current = pathname === link.href;
            return (
              <li key={link.href} className="border-t border-hairline first:border-0">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={current ? "page" : undefined}
                  className={`flex items-center justify-between py-3 text-[15px] ${
                    current ? "font-medium" : ""
                  }`}
                >
                  {link.label}
                  <span aria-hidden className="text-soft">
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
