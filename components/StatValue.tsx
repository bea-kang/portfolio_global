"use client";

import { useEffect, useRef } from "react";

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;

function format(n: number, like: string) {
  const decimals = like.split(".")[1]?.length ?? 0;
  const fixed = n.toFixed(decimals);
  if (!like.includes(",")) return fixed;
  const [int, frac] = fixed.split(".");
  return Number(int).toLocaleString("en-US") + (frac ? `.${frac}` : "");
}

/** A result number that counts up the first time it scrolls into view,
 * the way Family's landing cards show live values. The server renders
 * the final text, so without JavaScript, in print, or with reduced motion
 * it simply reads as written.
 *
 * "A → B" values count from A to B (and only B moves); anything else
 * counts each number up from zero. Words in the value are left alone. */
export function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const arrow = value.indexOf("→");
    const head = arrow === -1 ? "" : value.slice(0, arrow);
    const tail = arrow === -1 ? value : value.slice(arrow);
    const targets = [...tail.matchAll(NUMBER)].map((m) => m[0]);
    if (!targets.length) return;
    const from = [...head.matchAll(NUMBER)].map((m) => Number(m[0].replace(/,/g, "")));
    const starts = targets.map((_, i) => (from.length === targets.length ? from[i] : 0));

    let frame = 0;
    const render = (t: number) => {
      let i = 0;
      const moved = tail.replace(NUMBER, (match) => {
        const end = Number(match.replace(/,/g, ""));
        const v = starts[i] + (end - starts[i]) * t;
        i += 1;
        return format(v, match);
      });
      el.textContent = head + moved;
    };

    const run = () => {
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 900);
        render(1 - Math.pow(1 - p, 3));
        if (p < 1) frame = requestAnimationFrame(step);
        else el.textContent = value;
      };
      frame = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    // Only stage the start value for numbers still below the fold, so
    // nothing already on screen visibly resets.
    if (el.getBoundingClientRect().top > window.innerHeight) render(0);
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
