"use client";

import Link from "next/link";
import { localizePublication } from "@/lib/i18n";
import { profile } from "@/lib/profile";
import { publications, type Author } from "@/lib/publications";
import { useLocale, useT } from "@/lib/use-locale";

/**
 * A paper with hundreds of authors is printed by its leading names and a count.
 * Setting out all of them would bury the title and the venue, which are what
 * this list is for, and the complete roll is one click away on the paper
 * itself. Past the leads these lists run alphabetically, so no position is
 * given: a number there would read as a ranking of contribution and is not one.
 *
 * The owner is named either way. Locating them is the one job this line has.
 */
function Authors({
  authors,
  total,
  open,
}: {
  authors: Author[];
  total?: number;
  open?: boolean;
}) {
  const t = useT();
  const uncounted = total && total > authors.length ? total - authors.length : 0;
  // An open list is quoted to the fifty below it, so growth never makes the
  // line wrong — only slightly modest.
  const counted = open ? `${Math.floor(uncounted / 50) * 50}+` : `${uncounted}`;
  const ownerListed = authors.some((author) => author.name === profile.name);

  return (
    <p className="mt-2 text-sm text-muted">
      {authors.map((author, i) => (
        <span key={author.name}>
          <span
            className={
              author.name === profile.name ? "font-medium text-foreground" : undefined
            }
          >
            {author.name}
          </span>
          {author.first && <sup aria-hidden>*</sup>}
          {i < authors.length - 1 && ", "}
        </span>
      ))}
      {uncounted > 0 && (
        <>
          {t("pubs.andOthers", { n: counted })}
          {!ownerListed && (
            <>
              {t("pubs.including")}
              <span className="font-medium text-foreground">{profile.name}</span>
            </>
          )}
        </>
      )}
    </p>
  );
}

const pill =
  "label border border-line px-3 py-1.5 text-faint transition-colors hover:border-accent hover:text-accent";

export function Publications() {
  const locale = useLocale();
  const t = useT();
  if (publications.length === 0) return null;

  return (
    <section id="publications" className="scroll-mt-4 border-b border-line px-8 py-16 md:px-16 md:py-20">
      <span className="label mb-8 block text-accent">{t("pubs.heading")}</span>

      <ol className="space-y-14">
        {publications.map((source) => {
          const p = localizePublication(source, locale);
          const firstAuthors = p.authors.filter((a) => a.first).length;
          const isFirstAuthor = p.authors.find((a) => a.name === profile.name)?.first;

          return (
            <li key={p.title} className="max-w-3xl border-l border-line pl-6 transition-colors hover:border-accent">
              <div className="flex flex-wrap items-center gap-2">
                {isFirstAuthor && (
                  <span className="label border border-accent/40 px-2 py-1 text-accent">
                    {firstAuthors > 1 ? t("pubs.coFirstAuthor") : t("pubs.firstAuthor")}
                  </span>
                )}
                {/* Outlined like the authorship badge but in the quiet ink:
                    it states a role without borrowing the weight of leading
                    the paper. */}
                {p.contribution && (
                  <span className="label border border-line px-2 py-1 text-muted">
                    {p.contribution}
                  </span>
                )}
                {p.status && <span className="label text-faint">{p.status}</span>}
              </div>

              <h3 className="mt-3 text-lg font-medium tracking-tight sm:text-xl">
                {p.title}
                {p.subtitle && (
                  <span className="block text-base font-normal leading-snug text-foreground/85 sm:text-lg">
                    {p.subtitle}
                  </span>
                )}
              </h3>

              <Authors authors={p.authors} total={p.totalAuthors} open={p.authorsOpen} />

              {firstAuthors > 0 && (
                <p className="mt-1 text-xs text-muted">
                  {firstAuthors > 1 ? t("pubs.noteEqual") : t("pubs.noteFirst")}
                </p>
              )}

              <p className="mt-2 text-sm leading-relaxed text-muted">
                {p.venue} · {p.year}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {/* The paper's own site leads, where there is one: for a
                    benchmark it is the better front door than the preprint. */}
                {p.homepage && (
                  <a href={p.homepage} target="_blank" rel="noreferrer" className={pill}>
                    {t("pubs.website")} ↗
                  </a>
                )}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noreferrer" className={pill}>
                    {t("pubs.paper")} ↗
                  </a>
                )}
                {p.pdf && (
                  <a href={p.pdf} target="_blank" rel="noreferrer" className={pill}>
                    {t("pubs.pdf")} ↗
                  </a>
                )}
                {p.doi && (
                  <a
                    href={`https://doi.org/${p.doi}`}
                    target="_blank"
                    rel="noreferrer"
                    className={pill}
                  >
                    {t("pubs.doi")} ↗
                  </a>
                )}
                {p.code && (
                  <a href={p.code} target="_blank" rel="noreferrer" className={pill}>
                    {t("pubs.code")} ↗
                  </a>
                )}
                {p.dataset && (
                  <a href={p.dataset} target="_blank" rel="noreferrer" className={pill}>
                    {t("pubs.dataset")} ↗
                  </a>
                )}
                {p.project && (
                  <Link href={`/projects/${p.project}`} className={pill}>
                    {t("pubs.project")} →
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
