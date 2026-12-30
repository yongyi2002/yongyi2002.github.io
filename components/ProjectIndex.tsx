"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Frame } from "@/components/Frame";
import { LoopingCover } from "@/components/LoopingCover";
import { PaperCover } from "@/components/PaperCover";
import { domainLabel, localizeProject } from "@/lib/i18n";
import { DOMAINS, type Project } from "@/lib/projects";
import { useLocale, useT } from "@/lib/use-locale";

type Props = { projects: Project[]; startIndex?: number };

/**
 * Filters wear the same control language as the publication links above them: a
 * hairline box that takes the accent when you reach for it. Left as bare text
 * they were indistinguishable from the page's many non-interactive labels, and
 * nothing said they could be pressed.
 *
 * The one in force is filled rather than merely coloured, so the selected state
 * reads as a state and not as a louder hover.
 */
const FILTER = "label border px-3 py-1.5 transition-colors";
const FILTER_REST = "border-line text-faint hover:border-accent hover:text-accent";
const FILTER_ON = "border-accent bg-accent/10 text-accent";

export function ProjectIndex({ projects: source, startIndex = 1 }: Props) {
  const locale = useLocale();
  const t = useT();
  const [active, setActive] = useState<string>("All");

  // Filtering runs on the English domain keys; only what is printed is translated.
  const projects = useMemo(
    () => source.map((project) => localizeProject(project, locale)),
    [source, locale],
  );

  const counts = useMemo(() => {
    const map = new Map<string, number>([["All", projects.length]]);
    for (const domain of DOMAINS) {
      map.set(domain, projects.filter((p) => p.domains.includes(domain)).length);
    }
    return map;
  }, [projects]);

  const shown = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.domains.includes(active as never)),
    [projects, active],
  );

  const filters = ["All", ...DOMAINS].filter((f) => (counts.get(f) ?? 0) > 0);

  return (
    <>
      <div className="flex flex-wrap gap-2 border-b border-line px-8 py-5 md:px-16">
        {filters.map((filter) => {
          const isActive = filter === active;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={isActive}
              className={`${FILTER} ${isActive ? FILTER_ON : FILTER_REST}`}
            >
              {filter === "All" ? t("index.all") : domainLabel(filter as never, locale)}
              <sup className="ml-1 tracking-normal">{counts.get(filter)}</sup>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col">
        {shown.map((project) => {
          const number = String(
            projects.findIndex((p) => p.slug === project.slug) + startIndex,
          ).padStart(3, "0");

          // A project may point the card at a frame cut from its hero when the
          // hero itself is a board that does not shrink well.
          const cover = project.coverImage ?? project.hero;
          const clip = project.indexCover ?? project.cover;

          return (
            <article
              key={project.slug}
              className="group border-b border-line transition-colors duration-500 hover:bg-subtle"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="block px-8 py-14 md:px-16 md:py-20"
              >
                <div className="relative mb-8 flex items-end justify-between gap-6">
                  <span
                    aria-hidden
                    className="absolute -left-8 top-1 h-8 w-px bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:-left-16"
                  />
                  <div>
                    <span className="label block text-accent">/{number}</span>
                    {/* Sized to the viewport rather than fixed: the title shares its row
                        with the year and kind, and at a fixed 3rem the longest title
                        wrapped on any screen under about 1600px. 2.6vw keeps it on one
                        line from a 1280px laptop up, and the cap holds today's size on
                        wide screens. */}
                    <h3 className="mt-2 text-3xl font-medium tracking-tight text-foreground/90 transition-colors group-hover:text-foreground md:text-[clamp(1.875rem,2.6vw,3rem)]">
                      {project.title}
                    </h3>
                  </div>
                  <div className="hidden shrink-0 items-center gap-3 font-mono text-xs text-faint sm:flex">
                    <span>{project.year}</span>
                    <span className="h-3 w-px bg-line" />
                    <span>{project.kind}</span>
                  </div>
                </div>

                <Frame>
                  <div className="relative aspect-[16/9]">
                    {clip ? (
                      <LoopingCover
                        src={clip.src}
                        poster={clip.poster}
                        label={t("index.clip", { title: project.title })}
                        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    ) : cover ? (
                      <Image
                        src={cover}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 60vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    ) : (
                      <PaperCover project={project} />
                    )}

                    {/* viewfinder readout, revealed on hover */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:p-4"
                    >
                      <span className="label translate-y-1 bg-background/85 px-2 py-1 text-accent backdrop-blur-sm transition-transform duration-500 group-hover:translate-y-0">
                        {t("index.open")}
                      </span>
                      <span className="label hidden translate-y-1 bg-background/85 px-2 py-1 text-faint backdrop-blur-sm transition-transform duration-500 group-hover:translate-y-0 sm:inline-block">
                        {domainLabel(project.domains[0], locale)}
                      </span>
                    </div>
                  </div>
                </Frame>

                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
                  {project.subtitle}
                </p>
                <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-faint">
                  {project.tags.join(" · ")}
                </p>
              </Link>
            </article>
          );
        })}
      </div>

      {shown.length === 0 && (
        <p className="px-8 py-20 text-sm text-muted md:px-16">
          {t("index.empty")}
        </p>
      )}
    </>
  );
}
