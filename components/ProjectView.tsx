"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/lib/projects";
import { sizeOf } from "@/lib/image-sizes";
import { domainLabel, localizeProject, type UIKey } from "@/lib/i18n";
import { useLocale, useT } from "@/lib/use-locale";
import { PageNav } from "@/components/PageNav";
import { PaperCover } from "@/components/PaperCover";

const META_KEYS = ["type", "instructor", "collaborators", "role", "publication"] as const;

export function ProjectView({ slug }: { slug: string }) {
  const locale = useLocale();
  const t = useT();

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
        {project.hero ? (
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

      {project.table && (
        <section className="border-t border-line pt-12 sm:pt-16">
          {project.table.caption && (
            <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
              {project.table.caption}
            </h2>
          )}
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-foreground/25">
                  {project.table.columns.map((column, i) => (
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
                {project.table.rows.map((row) => (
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
          {project.table.note && (
            <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted">
              {project.table.note}
            </p>
          )}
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

      <section className="space-y-12 border-t border-line pt-12 sm:space-y-16 sm:pt-16">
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
                {String(i + 1).padStart(2, "0")} — {image.caption}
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
