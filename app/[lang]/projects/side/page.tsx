import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CaseStudyHeader,
  Divider,
  Lesson,
  RefLinks,
  RefShots,
  CaseVideo,
  Section,
  StatGrid,
} from "@/components/CaseStudy";
import { CaseNav } from "@/components/CaseNav";
import { sideCases, sideHeader } from "@/content/side";
import { ui } from "@/content/ui";
import { isLocale } from "@/lib/i18n";

const caseId = (number: string) => `case-${number}`;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projects/side">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: `Side Projects | ${lang === "ko" ? "강예빈" : "Yebeen (Bea) Kang"}` };
}

export default async function SidePage({
  params,
}: PageProps<"/[lang]/projects/side">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const header = sideHeader[lang];
  const cases = sideCases[lang];
  const t = ui[lang];

  return (
    <div className="pb-24">
      <CaseStudyHeader
        eyebrow={header.eyebrow}
        title={header.title}
        meta={header.meta}
      />

      <CaseNav
        items={cases.map((c) => ({
          id: caseId(c.number),
          number: c.number,
          title: c.title,
        }))}
      />

      {/* In print, every case after the first starts its own page. */}
      {cases.map((c, i) => (
        <div
          key={c.number}
          className={i > 0 ? "print:break-before-page" : undefined}
        >
          <div
            id={caseId(c.number)}
            className="mx-auto max-w-3xl scroll-mt-32 px-6 pt-8"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
              {c.number} · {c.period}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {c.title}
            </h2>
          </div>

          {c.video && <CaseVideo video={c.video} />}
          {c.demoFrames && (
            <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 px-6 pt-6">
              {c.demoFrames.map((frame) => (
                <div key={frame.src} className="flex flex-col gap-1.5">
                  <p className="text-xs font-medium text-neutral-400">
                    {frame.label}
                  </p>
                  <div className="relative h-[280px] w-full overflow-hidden rounded-lg border border-neutral-200 bg-white">
                    <iframe
                      src={frame.src}
                      className="absolute inset-0 h-[200%] w-[200%] origin-top-left scale-50 border-0"
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          <Section title={t.backgroundLabel} paragraphs={c.background} />
          <Section title={t.actionLabel} paragraphs={c.action} />

          <div className="mx-auto max-w-3xl px-6 py-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
              {t.resultsLabel}
            </h3>
            <div className="mt-4">
              <StatGrid stats={c.results} asText={c.resultsAsText} />
              {c.resultsNote && (
                <p className="mt-4 text-sm text-neutral-500">
                  {c.resultsNote}
                </p>
              )}
            </div>
          </div>

          {c.media.length > 0 && <RefShots shots={c.media} small={c.mediaSize === "small"} />}

          {c.links && (
            <RefLinks label={t.referencesLabel} links={c.links} />
          )}

          <Lesson label={t.lessonLabel} paragraphs={c.lesson} />

          {i < cases.length - 1 && <Divider />}
        </div>
      ))}
    </div>
  );
}
