import { RichText } from "@/components/RichText";
import { StatValue } from "@/components/StatValue";

export function CaseStudyHeader({
  eyebrow,
  title,
  meta,
  intro,
}: {
  eyebrow: string;
  title: string;
  meta: string;
  /** Optional: some cases say everything in the title and bullets. */
  intro?: string;
}) {
  return (
    <header
      className={`mx-auto max-w-3xl px-6 pt-20 sm:pt-28 ${intro ? "pb-16" : "pb-8"}`}
    >
      <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
        {eyebrow}
      </p>
      {/* Shares a view-transition name with the project title on the home
          page, so following a project link grows that title into this
          heading (see MorphLink). */}
      <h1
        data-case-title
        className="mt-4 w-fit text-4xl font-bold tracking-tight [view-transition-name:case-title] sm:text-5xl"
      >
        {title}
      </h1>
      <p className="mt-4 text-sm text-neutral-400">{meta}</p>
      {intro && (
        <p className="mt-6 text-lg leading-relaxed text-neutral-600">{intro}</p>
      )}
    </header>
  );
}

/** A bullet is either a plain line, or a line with its own nested points. */
export type BulletItem = string | { text: string; sub: string[] };

export type DecisionFlow = { summary: string; steps: { label: string; text: string }[] };
export type SectionBlock = DecisionFlow | { p: string } | { ul: BulletItem[] };

/** A section is a heading plus an ordered mix of paragraphs and bullet
 * lists. Passing `paragraphs`/`bullets` is shorthand for the common
 * single-paragraph-block, single-list case; pass `blocks` directly when a
 * section needs paragraph → list → paragraph (etc.) in a specific order. */
export function Section({
  title,
  paragraphs,
  bullets,
  blocks,
}: {
  title: string;
  paragraphs?: (string | DecisionFlow)[];
  bullets?: BulletItem[];
  blocks?: SectionBlock[];
}) {
  const resolved: SectionBlock[] =
    blocks ??
    [
      ...(paragraphs?.map((p) => typeof p === "string" ? { p } : p) ?? []),
      ...(bullets ? [{ ul: bullets }] : []),
    ];

  return (
    <section className="mx-auto max-w-3xl px-6 py-6">
      {title && (
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
          {title}
        </h2>
      )}
      <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-neutral-800">
        {resolved.map((block, i) =>
          "steps" in block ? (
            <ol key={i} className="grid gap-8 sm:grid-cols-3">
              {block.steps.map(({ label, text }, index) => (
                <li key={label} className="relative border-t border-neutral-200 pt-3">
                  {index > 0 && (
                    <span aria-hidden="true" className="absolute -top-8 left-0 text-neutral-400 sm:top-2 sm:-left-6">
                      <span className="sm:hidden">↓</span>
                      <span className="hidden sm:inline">→</span>
                    </span>
                  )}
                  <h3 className="mb-1 font-semibold">{label}</h3>
                  <RichText text={text} />
                </li>
              ))}
            </ol>
          ) : "ul" in block ? (
            <Bullets key={i} items={block.ul} />
          ) : (
            <p key={i}>
              <RichText text={block.p} />
            </p>
          ),
        )}
      </div>
    </section>
  );
}

export function Bullets({ items }: { items: BulletItem[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-neutral-300">
      {items.map((item, i) =>
        typeof item === "string" ? (
          <li key={i}>
            <RichText text={item} />
          </li>
        ) : (
          <li key={i}>
            <RichText text={item.text} />
            <ul className="mt-2 list-[circle] space-y-1.5 pl-5 marker:text-neutral-300">
              {item.sub.map((s, j) => (
                <li key={j} className="text-neutral-600">
                  <RichText text={s} />
                </li>
              ))}
            </ul>
          </li>
        ),
      )}
    </ul>
  );
}

export function StatGrid({
  stats,
  asText = false,
}: {
  stats: { label: string; value: string }[];
  asText?: boolean;
}) {
  return (
    <dl
      className={
        asText ? "space-y-4" : "grid grid-cols-2 gap-3 sm:grid-cols-3"
      }
    >
      {stats.map((stat) => (
        // Number stats sit in small tiles, after Family's landing cards;
        // their figures count up on first view (see StatValue).
        <div
          key={stat.label}
          className={asText ? "" : "rounded-2xl bg-black/[0.03] p-4 sm:p-5"}
        >
          <dt className="text-sm text-neutral-500">{stat.label}</dt>
          <dd
            className={
              asText
                ? "mt-1 text-[17px] leading-relaxed text-neutral-800"
                : "mt-2 text-2xl font-semibold tracking-tight"
            }
          >
            {asText ? stat.value : <StatValue value={stat.value} />}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Lesson({
  label,
  paragraphs,
}: {
  label: string;
  paragraphs: string[];
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-6">
      <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
          {label}
        </p>
        <div className="mt-3 space-y-5 text-[17px] leading-relaxed text-neutral-800">
          {paragraphs.map((p, i) => {
            // A lesson that opens with a bold headline reads better with the
            // headline on its own line, above the explanation.
            const lead = /^\*\*(.+?)\*\*\s*([\s\S]*)$/.exec(p);
            if (!lead) {
              return (
                <p key={i}>
                  <RichText text={p} />
                </p>
              );
            }
            const [, headline, body] = lead;
            return (
              <div key={i}>
                {/* Headlines read as titles, so drop a trailing period
                    (question/exclamation marks are left alone). */}
                <p className="font-semibold">{headline.replace(/\.$/, "")}</p>
                {body && (
                  <p className="mt-1.5">
                    <RichText text={body} />
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Shot({
  src,
  alt,
  caption,
  variant = "wide",
}: {
  src: string;
  alt: string;
  caption?: string;
  /** "wide" for landscape composites, "phone" for tall narrow mobile mockups.
   * Phone shots stay near their native width instead of being stretched
   * to the full content column, which would upscale them to an extreme
   * rendered height. */
  variant?: "wide" | "phone";
}) {
  return (
    <figure
      className={`mx-auto px-6 py-6 ${variant === "phone" ? "max-w-xs" : "max-w-4xl"}`}
    >
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50">
        {/* eslint-disable-next-line @next/next/no-img-element -- local
        screenshots have wildly varying aspect ratios; plain img renders each
        at its real intrinsic size instead of the fixed box next/image needs. */}
        <img src={src} alt={alt} className="block h-auto w-full" />
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-neutral-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function LiveGallery({
  images,
  cta,
  href,
}: {
  images: { src: string; alt: string }[];
  cta: string;
  href: string;
}) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-6">
      {/* Three across from `sm`. Narrower, stacking them full width made
          ~1,600px of banners in a row, so they scroll sideways instead,
          with the next one peeking in. */}
      <div className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0">
        {images.map((img) => (
          <div
            key={img.src}
            className="w-[72%] max-w-[18rem] shrink-0 snap-start overflow-hidden rounded-2xl border border-neutral-200 sm:w-auto sm:max-w-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- see Shot above */}
            <img src={img.src} alt={img.alt} className="block h-auto w-full" />
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-center">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          {cta}
        </a>
      </div>
    </div>
  );
}

/** Supporting screenshots, sized as reference material: they follow the
 * results rather than interrupting them. Capped at two per row — these are
 * dense admin/app captures, and three across is too small to read. In print
 * the column is narrower than any screen the site was designed for, so they
 * drop to one per row rather than shrink to illegible. */
export function CaseVideo({ video }: { video: { src: string; caption?: string } }) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-4">
      <figure className="mx-auto max-w-2xl">
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
          <video
            src={video.src}
            className="block h-auto w-full"
            controls
            muted
            playsInline
            preload="metadata"
          />
        </div>
        {video.caption && (
          <figcaption className="mt-2 text-xs leading-snug text-neutral-400">
            {video.caption}
          </figcaption>
        )}
      </figure>
    </div>
  );
}

export function RefShots({
  shots,
  compact = false,
  small = false,
}: {
  shots: { src: string; alt: string; caption?: string }[];
  /** For phone-width UI captures: at full column width their text renders
   * larger than the body copy, so they pair up in a narrower block (one
   * per row on phones, capped near a phone's own width) with tops aligned. */
  compact?: boolean;
  /** Shots with different proportions: a narrower block where every frame
   * shares one ratio, so the captions line up. White fill hides the gap
   * since these images sit on white. */
  small?: boolean;
}) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-4">
      <div
        className={
          compact
            ? "mx-auto grid max-w-[18rem] items-start gap-4 sm:max-w-xl sm:grid-cols-2 print:grid-cols-1"
            : small
              ? "mx-auto grid max-w-[20rem] gap-4 sm:max-w-[40rem] sm:grid-cols-2 print:grid-cols-1"
              : shots.length === 1
              ? "mx-auto max-w-2xl"
              : "grid gap-4 sm:grid-cols-2 print:grid-cols-1"
        }
      >
        {shots.map((shot) => (
          <figure key={shot.src}>
            <div
              className={
                small
                  ? "aspect-[10/9] overflow-hidden rounded-xl border border-neutral-200 bg-white"
                  : "overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50"
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- see Shot above */}
              <img
                src={shot.src}
                alt={shot.alt}
                className={small ? "block h-full w-full object-contain" : "block h-auto w-full"}
              />
            </div>
            {shot.caption && (
              <figcaption className="mt-2 text-xs leading-snug text-neutral-400">
                {shot.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}

/** External coverage, listed as quiet links rather than screenshots. */
export function RefLinks({
  label,
  links,
}: {
  label: string;
  links: { source: string; title: string; href: string }[];
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-4">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
        {label}
      </h3>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex flex-wrap items-baseline gap-x-2 text-[15px]"
            >
              <span className="text-neutral-400">{link.source}</span>
              <span className="text-neutral-700 underline decoration-neutral-300 underline-offset-4 transition-colors group-hover:text-neutral-950 group-hover:decoration-neutral-950">
                {link.title} ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Divider() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <hr className="my-16 border-neutral-200" />
    </div>
  );
}
