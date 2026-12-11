"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/use-locale";

/**
 * How close, in CSS pixels, a year label may sit to the "now" marker before it
 * gives way. Both labels are about 24px wide and centred on their dates, so
 * they touch at 24px apart; the rest is breathing room.
 */
const NOW_CLEARANCE = 32;

type Entry = {
  school: string;
  degree: string;
  period: string;
  start: string;
  end?: string;
  expected?: boolean;
  kind: "education" | "work";
  logo?: { src: string; color?: string; ratio: number; scale?: number };
};

/** Width of the column the marks sit in, in px (3rem). */
const MARK_SLOT = 48;
/**
 * Every mark covers about the same area — that of a 28px square — rather than
 * filling the same box. Fitted to one box, a wide wordmark shrinks to a sliver
 * while a square badge fills it, and the set looks uneven.
 */
const MARK_AREA = 28 * 28;

/**
 * The institution's mark: in its own colours on the light theme; on the dark
 * one, where the black wordmarks would vanish, its shape alone, drawn in the
 * text colour (the file serves only as a mask). globals.css swaps the two.
 */
function Mark({ logo }: { logo?: Entry["logo"] }) {
  if (!logo) return <span aria-hidden className="hidden sm:block" />;
  const width = Math.min(Math.sqrt(MARK_AREA * logo.ratio) * (logo.scale ?? 1), MARK_SLOT);
  const size = { width, height: width / logo.ratio };
  const mask = `url(${logo.src}) center / contain no-repeat`;
  // A fixed-width slot, so on a phone, where the mark leads the name, every
  // name still starts at the same place.
  return (
    <span aria-hidden className="order-first flex w-12 shrink-0 justify-center sm:order-none">
      <img src={logo.color ?? logo.src} alt="" className="mark-color block" style={size} />
      <span
        className="mark-mono bg-current text-muted transition-colors group-hover:text-foreground"
        style={{ ...size, mask, WebkitMask: mask }}
      />
    </span>
  );
}

/** "YYYY-MM" → a decimal year, so bars can be positioned by simple arithmetic. */
function toYear(value: string) {
  const [y, m] = value.split("-").map(Number);
  return y + ((m ?? 1) - 1) / 12;
}

/**
 * Experience drawn as parallel bars on one shared axis. A single stacked list
 * would imply these ran in sequence; several of them overlap — a fellowship
 * inside a master's, an exchange inside a bachelor's — so they are shown as
 * concurrent tracks instead.
 */
export function Timeline({ entries, now }: { entries: Entry[]; now: string }) {
  const t = useT();
  const nowYear = toYear(now);

  const rows = entries
    .map((e) => ({ ...e, from: toYear(e.start), to: e.end ? toYear(e.end) : nowYear }))
    .sort((a, b) => a.from - b.from);

  // The axis ends at the last date rather than the next whole year, so no dead
  // space trails the final bar; ticks are still whole years.
  const min = Math.floor(Math.min(...rows.map((r) => r.from)));
  const max = Math.max(...rows.map((r) => r.to));
  const span = max - min;
  const pct = (year: number) => ((year - min) / span) * 100;

  const ticks = Array.from(
    { length: Math.floor(max) - min + 1 },
    (_, i) => min + i,
  );

  // Collisions are a matter of pixels, not of dates: the same month apart is a
  // clash on a narrow axis and clear on a wide one, so the axis is measured.
  // It starts at its desktop width so the static render already drops the
  // right label rather than flashing it in and out.
  const axisRef = useRef<HTMLDivElement>(null);
  const [axisWidth, setAxisWidth] = useState(496);
  useEffect(() => {
    const axis = axisRef.current;
    if (!axis) return;
    const observer = new ResizeObserver(([entry]) => setAxisWidth(entry.contentRect.width));
    observer.observe(axis);
    return () => observer.disconnect();
  }, []);
  const clearOfNow = (year: number) =>
    (Math.abs(pct(year) - pct(nowYear)) / 100) * axisWidth >= NOW_CLEARANCE;

  return (
    <div className="max-w-3xl">
      {/* axis — starts where the bars do: the 12rem names, the 3rem marks
          and the two 1rem gaps between them */}
      <div ref={axisRef} className="relative mb-3 hidden h-4 sm:ml-[17rem] sm:block">
        {/* A year that would collide with "now" gives way to it; its gridline
            still marks the year in every row below. */}
        {ticks.filter(clearOfNow).map((year) => (
          <span
            key={year}
            className="absolute top-0 -translate-x-1/2 font-mono text-[10px] text-faint"
            style={{ left: `${pct(year)}%` }}
          >
            {year}
          </span>
        ))}
        <span
          className="label absolute top-0 -translate-x-1/2 text-accent"
          style={{ left: `${pct(nowYear)}%` }}
        >
          {t("timeline.now")}
        </span>
      </div>

      <ol className="space-y-5">
        {rows.map((row) => {
          return (
            <li
              key={`${row.school}-${row.start}`}
              className="group grid gap-y-1 sm:grid-cols-[12rem_3rem_1fr] sm:items-center sm:gap-x-4"
            >
              {/* On a phone the mark leads the name; from sm up it gets its
                  own column between the names and the bars. */}
              <div className="flex items-center gap-3 sm:contents">
                <div className="sm:text-right">
                  <h3 className="text-sm font-medium text-foreground/90 transition-colors group-hover:text-foreground">
                    {row.school}
                  </h3>
                  <p className="text-xs leading-snug text-muted">{row.degree}</p>
                </div>
                <Mark logo={row.logo} />
              </div>

              {/* track */}
              <div className="relative h-7">
                {/* today */}
                <span
                  aria-hidden
                  className="absolute inset-y-0 w-px bg-accent/40"
                  style={{ left: `${pct(nowYear)}%` }}
                />

                {/* year gridlines */}
                {ticks.map((year) => (
                  <span
                    key={year}
                    aria-hidden
                    className="absolute inset-y-0 w-px bg-hairline"
                    style={{ left: `${pct(year)}%` }}
                  />
                ))}

                {/* elapsed stretch */}
                <span
                  className={`absolute top-1/2 h-2.5 -translate-y-1/2 rounded-[1px] transition-colors ${
                    row.kind === "work"
                      ? "bg-accent/70 group-hover:bg-accent"
                      : "border border-foreground/30 bg-foreground/5 group-hover:border-accent"
                  }`}
                  style={{
                    left: `${pct(row.from)}%`,
                    width: `${Math.max(pct(Math.min(row.to, nowYear)) - pct(row.from), 1.2)}%`,
                  }}
                  title={row.period}
                />

                {/* still to come — drawn as a dashed projection */}
                {row.to > nowYear && (
                  <span
                    aria-hidden
                    className="absolute top-1/2 h-2.5 -translate-y-1/2 rounded-[1px] border border-dashed border-foreground/25"
                    style={{
                      left: `${pct(nowYear)}%`,
                      width: `${pct(row.to) - pct(nowYear)}%`,
                    }}
                  />
                )}

                <span className="absolute left-0 top-full mt-0.5 font-mono text-[10px] text-faint sm:hidden">
                  {row.period}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      {/* legend */}
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 sm:ml-[17rem]">
        <span className="flex items-center gap-2 font-mono text-[10px] text-faint">
          <span className="h-2.5 w-5 rounded-[1px] border border-foreground/30 bg-foreground/5" />
          {t("timeline.education")}
        </span>
        <span className="flex items-center gap-2 font-mono text-[10px] text-faint">
          <span className="h-2.5 w-5 rounded-[1px] bg-accent/70" />
          {t("timeline.work")}
        </span>
        <span className="flex items-center gap-2 font-mono text-[10px] text-faint">
          <span className="h-2.5 w-5 rounded-[1px] border border-dashed border-foreground/25" />
          {t("timeline.projected")}
        </span>
      </div>
    </div>
  );
}
