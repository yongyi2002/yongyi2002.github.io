"use client";

import { useMemo } from "react";
import { DomainMatrix } from "@/components/DomainMatrix";
import { PageNav } from "@/components/PageNav";
import { DISPLAY_NAME, localizeProfile } from "@/lib/i18n";
import { useLocale, useT } from "@/lib/use-locale";

export function AboutView() {
  const locale = useLocale();
  const t = useT();
  const profile = useMemo(() => localizeProfile(locale), [locale]);

  const contact = [
    profile.email && { label: t("about.email"), value: profile.email, href: `mailto:${profile.email}` },
    ...profile.links.map((l) => ({ label: l.label, value: l.href.replace(/^https?:\/\//, ""), href: l.href })),
  ].filter(Boolean) as { label: string; value: string; href: string }[];

  return (
    <>
      <PageNav marker={t("page.about")} />
      <div className="mx-auto max-w-5xl px-6">
      <section className="max-w-2xl py-16 sm:py-24">
        <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">
          {DISPLAY_NAME[locale]}
        </h1>
        {profile.bio.map((paragraph, i) => (
          <p
            key={i}
            className="mt-4 text-[15px] leading-relaxed text-foreground/90 sm:text-base"
          >
            {paragraph}
          </p>
        ))}
      </section>

      <section className="border-t border-line py-12">
        <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
          {t("about.domainMap")}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          {t("about.domainMapDesc")}
        </p>
        <DomainMatrix />
      </section>

      {profile.education.length > 0 && (
        <section className="border-t border-line py-12">
          <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
            {t("about.education")}
          </h2>
          <ul className="mt-6 space-y-5">
            {profile.education.map((e) => (
              <li
                key={`${e.school}-${e.start}`}
                className="grid gap-1 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
              >
                <div>
                  <p className="font-medium">{e.school}</p>
                  <p className="text-sm text-muted">{e.degree}</p>
                </div>
                <p className="font-mono text-xs text-muted">{e.period}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {contact.length > 0 && (
        <section className="border-t border-line py-12">
          <h2 className="font-mono text-xs uppercase tracking-wide text-muted">
            {t("about.contact")}
          </h2>
          <dl className="mt-6 space-y-4 text-sm">
            {contact.map((c) => (
              <div key={c.href} className="flex gap-6">
                <dt className="w-20 shrink-0 font-mono text-xs text-muted">
                  {c.label}
                </dt>
                <dd>
                  <a
                    href={c.href}
                    target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="underline underline-offset-4 transition-colors hover:text-muted"
                  >
                    {c.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="py-8" />
    </div>
    </>
  );
}
