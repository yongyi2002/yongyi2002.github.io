"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject, type ResultsTable } from "@/lib/projects";
import { sizeOf } from "@/lib/image-sizes";
import { domainLabel, localizeProject, type UIKey } from "@/lib/i18n";
import { useLocale, useT } from "@/lib/use-locale";
import { PageNav } from "@/components/PageNav";
import { PaperCover } from "@/components/PaperCover";
import { SyneSoundFigure } from "@/components/SyneSoundFigure";
import { LoopingCover } from "@/components/LoopingCover";

const META_KEYS = ["type", "instructor", "collaborators", "role", "publication"] as const;

export function ProjectView({ slug }: { slug: string }) {
  const locale = useLocale();
  const t = useT();
  const demoRef = useRef<HTMLVideoElement>(null);

  const source = getProject(slug);
  if (!source) notFound();
  const project = localizeProject(source, locale);

  const index = projects.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  // Only the selected works carry an index number; other works are unnumbered.
  const number =
    project.category === "selected"
      ? String(
          projects.filter((p) => p.category === "selected").indexOf(source) + 1,
        ).padStart(2, "0")
      : null;

  // Figures are numbered once across the page: those placed in report sections
  // first, then whatever is left in the gallery after them.
  const sectionFigures = project.sections?.flatMap((s) => s.figures ?? []) ?? [];
  const tableInSection = project.sections?.some((s) => s.table) ?? false;
  let figureNo = 0;

  const metaEntries = META_KEYS.flatMap((key) => {
    const value = project.meta[key];
    return value ? [[key, value] as const] : [];
  });

  return (
    <>
      <PageNav marker={number ? t("page.project", { n: number }) : t("page.otherWork")} />
      <article className="mx-auto max-w-5xl px-6">
      <header className="py-12 sm:py-16">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
          {project.subtitle}
        </p>
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 border-t border-line pt-6 font-mono text-sm text-muted">
          <div>
            <dt className="label mb-1 text-faint">{t("project.year")}</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt className="label mb-1 text-faint">{t("project.type")}</dt>
            <dd>{project.kind}</dd>
          </div>
          <div>
            <dt className="label mb-1 text-faint">{t("project.domain")}</dt>
            <dd>{project.domains.map((d) => domainLabel(d, locale)).join(" / ")}</dd>
          </div>
        </dl>
      </header>

      <figure className="relative aspect-[16/9] overflow-hidden bg-line">
        {project.walkthrough ? (
          <video
            ref={demoRef}
            className="size-full bg-black"
            src={project.walkthrough.src}
            poster={project.walkthrough.poster}
            aria-label={project.walkthrough.caption}
            controls playsInline preload="metadata"
          />
        ) : project.cover ? (
          <LoopingCover
            src={project.cover.src}
            poster={project.cover.poster}
            label={project.title}
            className="size-full object-cover"
          />
        ) : project.hero ? (
          <Image
            src={project.hero}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
            priority
          />
        ) : (
          <PaperCover project={project} />
        )}
      </figure>

      {project.walkthrough && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-4 text-sm">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="font-mono text-xs text-muted">{project.walkthrough.caption}</p>
            <button
              type="button"
              className="cursor-pointer underline underline-offset-4 hover:text-accent"
              data-seek={project.walkthrough.resultStart}
              onClick={() => {
                const video = demoRef.current;
                if (!video || !project.walkthrough) return;
                video.currentTime = project.walkthrough.resultStart;
                void video.play().catch(() => video.focus());
              }}
            >
              {locale === "zh" ? "试听生成结果" : "Hear the result"} · 0:{project.walkthrough.resultStart}
            </button>
          </div>
          <a className="underline underline-offset-4 hover:text-accent" target="_blank" rel="noreferrer"
            href={project.walkthrough.youtube}>
            {locale === "zh" ? "在 YouTube 观看原版演示" : "Original demo on YouTube"} ↗
          </a>
        </div>
      )}

      {project.stats && project.stats.length > 0 && (
        <dl className="grid gap-8 border-b border-line py-10 sm:grid-cols-3 sm:gap-6">
          {project.stats.map((stat) => (
            <div key={stat.label}>
              <dd className="text-2xl font-medium tracking-tight tabular-nums sm:text-3xl">
                {stat.value}
              </dd>
              <dt className="mt-1 text-sm font-medium">{stat.label}</dt>
              {stat.detail && (
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {stat.detail}
                </p>
              )}
            </div>
          ))}
        </dl>
      )}

      <div className="grid gap-10 py-12 sm:py-16 md:grid-cols-[1fr_2fr] md:gap-12">
        <aside className="md:sticky md:top-10 md:self-start">
          {metaEntries.length > 0 && (
            <dl className="space-y-4 text-sm">
              {metaEntries.map(([key, value]) => (
                <div key={key}>
                  <dt className="font-mono text-xs uppercase tracking-wide text-muted">
                    {t(`meta.${key}` as UIKey)}
                  </dt>
                  <dd className="mt-1 leading-relaxed">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {project.tags.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-2 gap-y-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-line px-2 py-1 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
          {project.links && project.links.length > 0 && (
            <ul className="mt-8 space-y-2 text-sm">
              {project.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 transition-colors hover:text-muted"
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
        </aside>

        <div>
          {project.sections && (
            <h2 className="mb-4 font-mono text-xs uppercase tracking-wide text-muted">
              {t("project.abstract")}
            </h2>
          )}
          {project.description.map((paragraph, i) => (
            <p
              key={i}
              className="mb-5 text-[15px] leading-relaxed text-foreground/90 last:mb-0 sm:text-base"
            >
              {paragraph}
            </p>
          ))}
          {project.note && (
            <p className="mt-8 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              {project.note}
            </p>
          )}
        </div>
      </div>

      {project.introFigure && <SyneSoundFigure kind={project.introFigure} zh={locale === "zh"} />}

      {project.sections?.map((section, i) => (
        <section key={section.heading} className="border-t border-line py-12 sm:py-16">
          <div className="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-12">
            <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
              <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="ml-3">{section.heading}</span>
            </h2>
            <div>
              {section.body.map((paragraph, j) => (
                <p
                  key={j}
                  className="mb-5 text-[15px] leading-relaxed text-foreground/90 last:mb-0 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          {section.illustration && <SyneSoundFigure kind={section.illustration} zh={locale === "zh"} />}
          {section.reference && (
            <div className="mt-4 text-right">
              <a className="text-sm underline underline-offset-4 hover:text-accent"
                href={section.reference.href} target="_blank" rel="noreferrer">
                {section.reference.label} ↗
              </a>
            </div>
          )}
          {section.clip && (
            <figure className="mx-auto mt-10 max-w-3xl">
              <video className="w-full" controls playsInline preload="none"
                src={section.clip.src} poster={section.clip.poster}
                aria-label={section.clipCaption ?? section.heading} />
              {section.clipCaption && (
                <figcaption className="mt-3 font-mono text-xs text-muted">{section.clipCaption}</figcaption>
              )}
            </figure>
          )}
          {section.audio && (
            <figure className="mx-auto mt-6 flex max-w-3xl flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <figcaption className="text-sm text-muted">{section.audio.caption}</figcaption>
              <audio controls preload="metadata" className="w-full sm:max-w-xs"
                src={section.audio.src} aria-label={section.audio.caption} />
            </figure>
          )}
          {section.table && project.table && (
            <div className="mt-10">
              <ResultsTableBlock table={project.table} />
            </div>
          )}
          {section.figures?.map((image) => {
            const { width, height } = sizeOf(image.src);
            const n = ++figureNo;
            return (
              <figure key={image.src} className="mt-10">
                <Image
                  src={image.src}
                  alt={image.caption ?? t("project.imageAlt", { title: project.title, n })}
                  width={width}
                  height={height}
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="mx-auto h-auto max-h-[85vh] w-auto max-w-full"
                  style={image.maxWidth ? { maxWidth: `min(100%, ${image.maxWidth}px)` } : undefined}
                />
                {image.caption && (
                  <figcaption className="mt-3 font-mono text-xs text-muted">
                    {String(n).padStart(2, "0")} — {image.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </section>
      ))}

      {project.table && !tableInSection && (
        <section className="border-t border-line pt-12 sm:pt-16">
          <ResultsTableBlock table={project.table} />
        </section>
      )}

      {project.video && (
        <section className="border-t border-line pt-12 sm:pt-16">
          <figure>
            {/* preload="none" so the clip costs nothing until the viewer asks for it */}
            <video
              src={project.video.src}
              poster={project.video.poster}
              controls
              preload="none"
              playsInline
              className="w-full bg-line"
            />
            {project.video.caption && (
              <figcaption className="mt-3 font-mono text-xs text-muted">
                {t("project.video")} — {project.video.caption}
              </figcaption>
            )}
          </figure>
        </section>
      )}

      <section className="space-y-12 border-t border-line pt-12 empty:hidden sm:space-y-16 sm:pt-16">
        {project.gallery.map((image, i) => {
          const { width, height } = sizeOf(image.src);
          return (
          <figure key={image.src}>
            <Image
              src={image.src}
              alt={image.caption ?? t("project.imageAlt", { title: project.title, n: i + 1 })}
              width={width}
              height={height}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="mx-auto h-auto max-h-[85vh] w-auto max-w-full"
            />
            {image.caption && (
              <figcaption className="mt-3 font-mono text-xs text-muted">
                {String(sectionFigures.length + i + 1).padStart(2, "0")} — {image.caption}
              </figcaption>
            )}
          </figure>
          );
        })}
      </section>

      <nav className="mt-16 grid gap-px border-t border-line sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="group border-b border-line py-6 sm:border-b-0 sm:border-r sm:pr-6"
          >
            <span className="font-mono text-xs text-muted">{t("project.prev")}</span>
            <p className="mt-1 text-lg font-medium tracking-tight transition-colors group-hover:text-muted">
              {prev.title}
            </p>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}

        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="group border-b border-line py-6 sm:border-b-0 sm:text-right"
          >
            <span className="font-mono text-xs text-muted">{t("project.next")}</span>
            <p className="mt-1 text-lg font-medium tracking-tight transition-colors group-hover:text-muted">
              {next.title}
            </p>
          </Link>
        )}
      </nav>

      <div className="border-t border-line py-8">
        <Link
          href="/"
          className="label text-faint transition-colors hover:text-foreground"
        >
          {t("project.allWorks")}
        </Link>
      </div>
      </article>
    </>
  );
}

/** The results table, shared by its own section and by a report section that claims it. */
function ResultsTableBlock({ table }: { table: ResultsTable }) {
  return (
    <>
      {table.caption && (
        <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
          {table.caption}
        </h2>
      )}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-foreground/25">
              {table.columns.map((column, i) => (
                <th
                  key={column}
                  scope="col"
                  className={`py-2 pr-4 font-mono text-xs font-normal uppercase tracking-wide text-muted ${
                    i === 0 ? "text-left" : "text-right"
                  }`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr
                key={row.cells[0]}
                className={`border-b border-line ${
                  row.highlight ? "font-medium" : ""
                }`}
              >
                {row.cells.map((cell, i) => (
                  <td
                    key={i}
                    className={`py-2.5 pr-4 ${
                      i === 0
                        ? "text-left"
                        : "text-right tabular-nums"
                    } ${row.highlight ? "" : "text-foreground/80"}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && (
        <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted">
          {table.note}
        </p>
      )}
    </>
  );
}
