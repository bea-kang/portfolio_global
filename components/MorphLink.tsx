"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

/** A link whose `[data-morph-title]` child carries over into the next
 * page's case study heading (after Family's cards, which move between
 * screens instead of being redrawn). It wraps the client-side navigation
 * in a view transition and names the clicked title `case-title`, the same
 * name CaseStudyHeader gives its h1. Browsers without view transitions,
 * reduced motion, and modified clicks (new tab etc.) get a plain link. */
export function MorphLink({
  href,
  morph = true,
  className,
  children,
}: {
  href: string;
  /** Off for links whose target page has no matching heading. */
  morph?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (
      !morph ||
      !document.startViewTransition ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    e.preventDefault();
    const title = e.currentTarget.querySelector<HTMLElement>("[data-morph-title]");
    if (title) title.style.viewTransitionName = "case-title";

    document.startViewTransition(
      () =>
        // Resolve once the case study heading is on the page, so the
        // browser snapshots the new state rather than the old one. Give
        // up after 2s and let the page swap without the morph. Polls with
        // timers: the browser pauses rendering (and so animation frames)
        // while it waits on this callback.
        new Promise<void>((resolve) => {
          router.push(href);
          const started = performance.now();
          const check = () => {
            const ready =
              window.location.pathname === href &&
              document.querySelector("[data-case-title]");
            if (ready || performance.now() - started > 2000) resolve();
            else window.setTimeout(check, 16);
          };
          check();
        }),
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
