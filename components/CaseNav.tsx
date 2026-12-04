"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { TextMorph } from "@/components/TextMorph";

const MARKER_EASE =
  "transform 0.45s cubic-bezier(0.19,1,0.22,1), width 0.45s cubic-bezier(0.19,1,0.22,1), height 0.45s cubic-bezier(0.19,1,0.22,1)";

/** Floating table of contents for a long multi-project case study.
 * Anchors to each project heading and highlights the one in view. The
 * marker slides from the old section to the new one instead of jumping
 * (after Family's tab transitions), so scrolling reads as travel. */
export function CaseNav({
  items,
}: {
  /** `number` is optional: a page with a handful of named sections lists
   * them by title alone. */
  items: { id: string; number?: string; title: string }[];
}) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const railLinks = useRef<Record<string, HTMLAnchorElement | null>>({});
  const stripLinks = useRef<Record<string, HTMLAnchorElement | null>>({});
  const railMarker = useRef<HTMLSpanElement>(null);
  const stripMarker = useRef<HTMLSpanElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const [trayOpen, setTrayOpen] = useState(false);
  const label = (item: (typeof items)[number]) =>
    item.number ? `${item.number} ${item.title}` : item.title;
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];
  const activeLabel = activeItem ? label(activeItem) : "";

  useEffect(() => {
    if (!trayOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTrayOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [trayOpen]);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!headings.length) return;

    // Treat the heading nearest the top of the viewport (but still above
    // the fold line) as current, so the marker tracks scrolling in both
    // directions without flicker.
    const onScroll = () => {
      const line = 160;
      let current = headings[0];
      for (const el of headings) {
        if (el.getBoundingClientRect().top <= line) current = el;
      }
      setActiveId(current.id);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  // Markers are positioned straight on the DOM: they follow layout, not
  // state, and re-measure on resize. The first placement doesn't animate,
  // so the marker never slides in from the top of the list on load.
  useLayoutEffect(() => {
    if (!activeId) return;
    const place = () => {
      const rail = railLinks.current[activeId];
      const rm = railMarker.current;
      if (rail && rm) {
        rm.style.transition = rm.style.opacity === "1" ? MARKER_EASE : "none";
        rm.style.height = `${rail.offsetHeight}px`;
        rm.style.transform = `translateY(${rail.offsetTop}px)`;
        rm.style.opacity = "1";
      }
      const tab = stripLinks.current[activeId];
      const sm = stripMarker.current;
      const ul = strip.current;
      if (tab && sm && ul) {
        sm.style.transition = sm.style.opacity === "1" ? MARKER_EASE : "none";
        sm.style.width = `${tab.offsetWidth}px`;
        sm.style.transform = `translateX(${tab.offsetLeft}px)`;
        sm.style.opacity = "1";
        // Keep the current section in view when the strip overflows.
        const left = tab.offsetLeft - 24;
        const right = tab.offsetLeft + tab.offsetWidth + 24 - ul.clientWidth;
        if (ul.scrollLeft > left) ul.scrollTo({ left, behavior: "smooth" });
        else if (ul.scrollLeft < right) ul.scrollTo({ left: right, behavior: "smooth" });
      }
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeId]);

  return (
    <>
      {/* Wide screens: rail in the left margin. It needs ~224px of margin
          beside the 768px text column, so it only appears past 1216px. */}
      <nav
        aria-label="Project contents"
        className="pointer-events-none fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 min-[1216px]:block"
      >
        <ul className="pointer-events-auto relative space-y-2.5 border-l border-neutral-200 pl-4">
          <span
            ref={railMarker}
            aria-hidden
            className="absolute -left-px top-0 w-0.5 rounded-full bg-foreground opacity-0 motion-reduce:!transition-none"
          />
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  ref={(el) => {
                    railLinks.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  aria-current={active ? "true" : undefined}
                  className={`block max-w-[11rem] text-xs leading-snug transition-colors ${
                    active
                      ? "font-medium text-neutral-950"
                      : "text-neutral-400 hover:text-neutral-700"
                  }`}
                >
                  {item.number && (
                    <span className="tabular-nums">{item.number} </span>
                  )}
                  {item.title}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Phones: a strip of long titles shows one and a half items at a
          time, so instead show just the current section, morphing as it
          changes, and open the full list in a tray on tap. */}
      <div className="sticky top-[63px] z-20 border-y border-neutral-200 bg-background/90 backdrop-blur sm:hidden">
        <button
          type="button"
          aria-expanded={trayOpen}
          aria-controls="case-contents"
          onClick={() => setTrayOpen(true)}
          className="flex w-full items-center justify-between gap-3 px-6 py-2.5 text-left text-xs font-medium"
        >
          <span className="min-w-0 truncate">
            <TextMorph text={activeLabel} />
          </span>
          <span aria-hidden className="text-soft">
            ▾
          </span>
        </button>
      </div>
      <div
        aria-hidden
        onClick={() => setTrayOpen(false)}
        className={`fixed inset-0 z-40 bg-black/10 transition-opacity duration-300 sm:hidden ${
          trayOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <nav
        id="case-contents"
        aria-label="Project contents"
        inert={!trayOpen}
        className={`fixed inset-x-2 bottom-2 z-50 max-h-[70vh] overflow-y-auto rounded-[1.75rem] border border-hairline bg-background px-5 py-3 shadow-[0_16px_48px_rgba(0,0,0,0.12)] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none sm:hidden ${
          trayOpen ? "translate-y-0" : "translate-y-[calc(100%+1rem)]"
        }`}
      >
        <ul>
          {items.map((item) => (
            <li key={item.id} className="border-t border-hairline first:border-0">
              <a
                href={`#${item.id}`}
                onClick={() => setTrayOpen(false)}
                aria-current={item.id === activeId ? "true" : undefined}
                className={`block py-3 text-sm ${item.id === activeId ? "font-medium" : "text-soft"}`}
              >
                {label(item)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Tablets and small laptops: the margin is gone, so the same
          contents ride under the site header as a scrollable strip. */}
      <nav
        aria-label="Project contents"
        className="sticky top-[63px] z-20 hidden border-y border-neutral-200 bg-white/90 backdrop-blur sm:block min-[1216px]:hidden"
      >
        <ul
          ref={strip}
          className="relative mx-auto flex max-w-3xl gap-4 overflow-x-auto px-6 py-2.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <span
            ref={stripMarker}
            aria-hidden
            className="absolute bottom-0 left-0 h-[1.5px] rounded-full bg-foreground opacity-0 motion-reduce:!transition-none"
          />
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  ref={(el) => {
                    stripLinks.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  aria-current={active ? "true" : undefined}
                  className={`text-xs whitespace-nowrap transition-colors ${
                    active
                      ? "font-medium text-neutral-950"
                      : "text-neutral-400 hover:text-neutral-700"
                  }`}
                >
                  {item.number && (
                    <span className="tabular-nums">{item.number} </span>
                  )}
                  {item.title}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
