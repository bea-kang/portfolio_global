import { MorphLink } from "@/components/MorphLink";
import { notFound } from "next/navigation";
import { RichText } from "@/components/RichText";
import { home } from "@/content/home";
import { isLocale } from "@/lib/i18n";
import { EMAIL, LINKEDIN_LABEL, LINKEDIN_URL } from "@/lib/profile";

type Row = {
  title: string;
  /** Quiet text after the title, on the same line. */
  sub?: string;
  /** Right-hand column: a period or a role. */
  right: string;
  /** A line of context under the title. */
  note?: string;
  href?: string;
  /** Small cover shown beside the note. */
  image?: { src: string; alt: string };
};

type Group = { key: string; rows: Row[] };

/** Consecutive items with the same key share one left-column label, the
 * way benji.org groups posts under a year. */
function groupBy<T>(items: T[], key: (item: T) => string, row: (item: T) => Row): Group[] {
  const groups: Group[] = [];
  for (const item of items) {
    const k = key(item);
    const last = groups.at(-1);
    if (last && last.key === k) last.rows.push(row(item));
    else groups.push({ key: k, rows: [row(item)] });
  }
  return groups;
}

/** A labelled list of rows: label column on the left, title in the middle,
 * period on the right. Hovering the list fades every row but the one under
 * the pointer (see .row-list in globals.css). */
function RowList({ label, groups }: { label: string; groups: Group[] }) {
  return (
    <section className="pt-12">
      <h2 className="border-b border-hairline pb-2 text-sm font-medium text-soft">{label}</h2>
      <ul className="row-list">
        {groups.map((group) => (
          <li key={group.key} className="border-b border-hairline last:border-0">
            <ul>
              {group.rows.map((row, i) => {
                const content = (
                  <>
                    <span
                      className={`row-fade text-soft ${i === 0 ? "col-span-2 sm:col-span-1" : "hidden sm:block"}`}
                    >
                      {i === 0 ? group.key : ""}
                    </span>
                    <span className="row-fade min-w-0 font-medium">
                      {/* The title alone (not the arrow or category) is what
                          grows into the case study heading. */}
                      <span data-morph-title>{row.title}</span>
                      {row.sub && <span className="font-normal text-soft"> · {row.sub}</span>}
                      {row.href && (
                        <span aria-hidden className="row-arrow text-soft">
                          {" "}→
                        </span>
                      )}
                    </span>
                    <span className="row-fade whitespace-nowrap text-right tabular-nums text-soft">
                      {row.right}
                    </span>
                    {/* The note spans the title and period columns, so a
                        long description isn't squeezed into the middle. */}
                    {row.note && (
                      <span className="row-fade col-span-2 flex items-start gap-3 text-sm leading-[22px] text-soft sm:col-start-2">
                        {row.image && (
                          // eslint-disable-next-line @next/next/no-img-element -- small static thumbnail
                          <img
                            src={row.image.src}
                            alt={row.image.alt}
                            className="mt-0.5 aspect-[16/10] w-24 shrink-0 rounded-md border border-hairline object-cover"
                          />
                        )}
                        <span>{row.note}</span>
                      </span>
                    )}
                  </>
                );
                const className =
                  "row relative grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)_auto]" +
                  // Rows inside a group are split by a rule that starts after
                  // the label column, so the group still reads as one block.
                  (i < group.rows.length - 1
                    ? " after:absolute after:bottom-0 after:right-0 after:left-0 after:border-b after:border-hairline sm:after:left-[13rem]"
                    : "");
                return (
                  <li key={row.title + row.right}>
                    {row.href ? (
                      // Rows into a whole case study morph their title into
                      // its heading; side projects land on a section of a
                      // shared page, so they navigate plainly.
                      <MorphLink
                        href={row.href}
                        morph={!row.href.includes("#")}
                        className={className}
                      >
                        {content}
                      </MorphLink>
                    ) : (
                      <div className={className}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function Home({
  params,
}: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = home[lang];
  const [city, relocation] = t.availability.split(" · ");

  return (
    <div className="mx-auto max-w-[52rem] px-6 pb-24 pt-8 text-[15px] leading-6 sm:pt-12">
      <div className="stagger">
        {/* Who and where on the left, the pitch on the right. Side by side
            the top stays short, so experience shows up in the first screen.
            The left column is the same width as the row lists' label column,
            so the whole page shares one edge. */}
        <div className="grid gap-8 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-x-4">
          <header>
            <h1 className="text-xl font-semibold tracking-tight">{t.name}</h1>
            <p className="mt-0.5 text-soft">{t.eyebrow}</p>
            {/* Where and how to reach me sit a step below the name: grey,
                smaller, links that only darken on hover. They're there when
                someone looks for them, without competing with the pitch. */}
            <div className="mt-4 text-sm leading-[22px] text-soft">
              <p>{city}</p>
              <p>{relocation}</p>
            </div>
            <p className="mt-3 flex flex-col items-start gap-1 text-sm text-soft">
              <a href={`mailto:${EMAIL}`} className="quiet-link quiet-link--soft">
                {EMAIL}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-link quiet-link--soft"
              >
                {LINKEDIN_LABEL}
              </a>
            </p>
          </header>

          <div>
            <div className="space-y-3 text-[17px] leading-7">
              {t.intro.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            {/* Strengths read as a quiet follow-on to the pitch, not a
                second headline: one column, regular weight, the claim marked
                with a pale grey highlighter and its proof in grey beside it. */}
            <div className="space-y-1.5 pt-5 text-sm leading-[22px]">
              {t.competencies.map((c) => (
                <p key={c.title}>
                  <span className="soft-mark">{c.title}</span>
                  <span className="text-soft">
                    {" — "}
                    <RichText text={c.body} />
                  </span>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div id="experience" className="scroll-mt-24">
          <RowList
            label={t.experienceLabel}
            groups={groupBy(t.experience, (e) => e.org, (e) => ({ title: e.role, right: e.period }))}
          />
        </div>

        <RowList
          label={t.educationLabel}
          groups={groupBy(t.education, (e) => e.org, (e) => ({ title: e.role, right: e.period }))}
        />

        <RowList
          label={t.abroadLabel}
          groups={groupBy(t.abroad, (e) => e.org, (e) => ({ title: e.role, right: e.period, note: e.note }))}
        />

        <div id="projects" className="scroll-mt-24">
          <RowList
            label={t.projectsLabel}
            groups={groupBy(
              t.projects,
              (p) => p.eyebrow.split(" · ")[0],
              (p) => ({ title: p.title, right: p.period, note: p.blurb, href: `/${lang}${p.href}` }),
            )}
          />
        </div>

        <div id="side-projects" className="scroll-mt-24">
          <RowList
            label={t.sideProjectsLabel}
            groups={groupBy(
              t.sideProjects,
              (p) => p.period.slice(0, 4),
              (p) => ({
                title: p.title,
                sub: p.eyebrow.split(" · ")[1],
                right: p.period,
                note: p.blurb,
                href: `/${lang}${p.href}`,
                image: p.image,
              }),
            )}
          />
        </div>
      </div>
    </div>
  );
}
