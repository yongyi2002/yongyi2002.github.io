import type { Domain, Project } from "@/lib/projects";
import { profile } from "@/lib/profile";
import type { Publication } from "@/lib/publications";
import {
  profileZh,
  projectsZh,
  publicationsZh,
  domainsZh,
  linkLabelsZh,
} from "@/lib/content-zh";

/**
 * Two languages. English is the source of truth and the default: the data
 * files (`projects.ts`, `profile.ts`, `publications.ts`) hold the English, and
 * `content-zh.ts` holds the Chinese beside them, keyed by slug or position.
 * Anything the Chinese side leaves out falls back to the English, so a new
 * project is never blank in the other language — it just reads in English
 * until it is translated.
 */
export type Locale = "en" | "zh";

export const DEFAULT_LOCALE: Locale = "en";

/** Interface strings. Every key must exist in both languages. */
const en = {
  // sections of the home feed
  "section.publications": "Publications",
  "section.work": "Selected Work",
  "section.stack": "System Configuration",
  "section.experience": "Experience Log",
  "nav.index": "Index",
  "nav.sections": "Sections",

  // publications
  "pubs.heading": "Selected Publications",
  "pubs.firstAuthor": "First author",
  "pubs.coFirstAuthor": "Co-first author",
  "pubs.noteFirst": "* First author",
  "pubs.noteEqual": "* Equal contribution — co-first authors",
  "pubs.andOthers": " and {n} others",
  "pubs.including": ", including ",
  "pubs.website": "Website",
  "pubs.paper": "Paper",
  "pubs.pdf": "PDF",
  "pubs.doi": "DOI",
  "pubs.code": "Code",
  "pubs.dataset": "Dataset",
  "pubs.project": "Project",

  // project index
  "index.all": "All",
  "index.open": "▸ Open project",
  "index.empty": "Nothing in this category yet.",
  "index.clip": "{title} — looping clip",

  // page chrome
  "page.back": "Back to Index",
  "page.project": "Project {n}",
  "page.otherWork": "Other work",
  "page.about": "About",
  "footer.about": "About",

  // project page
  "project.year": "Year",
  "project.type": "Type",
  "project.domain": "Domain",
  "meta.type": "Type",
  "meta.instructor": "Instructor",
  "meta.collaborators": "Collaborators",
  "meta.role": "Role",
  "meta.publication": "Publication",
  "project.video": "Video",
  "project.abstract": "Abstract",
  "project.prev": "← Previous",
  "project.next": "Next →",
  "project.allWorks": "← All works",
  "project.imageAlt": "{title} — image {n}",

  // about
  "about.domainMap": "Domain Map",
  "about.domainMapDesc":
    "Every selected project against the domains it works in. Rows are ordered by the domains they span, so the reach from AI and machine learning through fabrication to computational design reads down the table.",
  "about.education": "Education",
  "about.contact": "Contact",
  "about.email": "Email",
  "matrix.project": "Project",
  "matrix.yes": "yes",
  "matrix.no": "no",

  // timeline
  "timeline.now": "Now",
  "timeline.education": "Education",
  "timeline.work": "Work & Research",
  "timeline.projected": "Projected",

  // controls
  "theme.toLight": "Switch to light theme",
  "theme.toDark": "Switch to dark theme",
  "lang.switch": "Switch language to Chinese",
  "lang.short": "中",
  "social.email": "Email",
} as const;

export type UIKey = keyof typeof en;

const zh: Record<UIKey, string> = {
  "section.publications": "论文发表",
  "section.work": "精选作品",
  "section.stack": "技能配置",
  "section.experience": "经历",
  "nav.index": "目录",
  "nav.sections": "章节",

  "pubs.heading": "精选论文",
  "pubs.firstAuthor": "第一作者",
  "pubs.coFirstAuthor": "共同第一作者",
  "pubs.noteFirst": "* 第一作者",
  "pubs.noteEqual": "* 同等贡献——共同第一作者",
  "pubs.andOthers": " 等 {n} 位作者",
  "pubs.including": "，其中包括 ",
  "pubs.website": "网站",
  "pubs.paper": "论文",
  "pubs.pdf": "PDF",
  "pubs.doi": "DOI",
  "pubs.code": "代码",
  "pubs.dataset": "数据集",
  "pubs.project": "项目",

  "index.all": "全部",
  "index.open": "▸ 查看项目",
  "index.empty": "该分类下暂无项目。",
  "index.clip": "{title} — 循环短片",

  "page.back": "返回首页",
  "page.project": "项目 {n}",
  "page.otherWork": "其他作品",
  "page.about": "关于",
  "footer.about": "关于",

  "project.year": "年份",
  "project.type": "类型",
  "project.domain": "领域",
  "meta.type": "类型",
  "meta.instructor": "指导教师",
  "meta.collaborators": "合作者",
  "meta.role": "担任角色",
  "meta.publication": "发表",
  "project.video": "视频",
  "project.abstract": "摘要",
  "project.prev": "← 上一个",
  "project.next": "下一个 →",
  "project.allWorks": "← 全部作品",
  "project.imageAlt": "{title} — 图 {n}",

  "about.domainMap": "领域图谱",
  "about.domainMapDesc":
    "每个精选项目所涉及的领域。各行按其跨越的领域排序，因此从 AI 与机器学习，经由建造，到计算设计的跨度，可以顺着表格一路读下来。",
  "about.education": "教育背景",
  "about.contact": "联系方式",
  "about.email": "邮箱",
  "matrix.project": "项目",
  "matrix.yes": "是",
  "matrix.no": "否",

  "timeline.now": "现在",
  "timeline.education": "教育",
  "timeline.work": "工作与研究",
  "timeline.projected": "预计",

  "theme.toLight": "切换到浅色主题",
  "theme.toDark": "切换到深色主题",
  "lang.switch": "切换为英文",
  "lang.short": "EN",
  "social.email": "邮箱",
};

const UI: Record<Locale, Record<UIKey, string>> = { en, zh };

/** Looks a string up, filling `{name}` placeholders from `vars`. */
export function translate(
  locale: Locale,
  key: UIKey,
  vars?: Record<string, string | number>,
): string {
  let text = UI[locale][key] ?? en[key];
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

export type Translator = (key: UIKey, vars?: Record<string, string | number>) => string;

export function translator(locale: Locale): Translator {
  return (key, vars) => translate(locale, key, vars);
}

/** `<html lang>` value for each locale. */
export const HTML_LANG: Record<Locale, string> = { en: "en", zh: "zh-CN" };

// ---------------------------------------------------------------- content

/** Name as printed in headings. `profile.name` stays English: it is the key authors are matched on. */
export const DISPLAY_NAME: Record<Locale, string> = {
  en: profile.name,
  zh: "熊咏熠",
};

/**
 * The heading is the name as a logotype, in Latin letters in both languages:
 * it is sampled into a field of specks, and three Chinese characters are too
 * fine for that to resolve. The Chinese name is printed beside it as ordinary
 * text instead. A stable array also means the field is not rebuilt on a switch.
 */
export const TITLE_LINES = ["Yongyi", "Xiong."];

export function domainLabel(domain: Domain, locale: Locale): string {
  return locale === "zh" ? domainsZh[domain] ?? domain : domain;
}

export function linkLabel(label: string, locale: Locale): string {
  return locale === "zh" ? linkLabelsZh[label] ?? label : label;
}

export type LocalizedProfile = Omit<typeof profile, "role" | "bio" | "education" | "stack" | "title" | "seoDescription" | "footerLine"> & {
  title: string;
  seoDescription: string;
  role: string[];
  bio: string[];
  education: (typeof profile.education)[number][];
  stack: (typeof profile.stack)[number][];
  footerLine: string;
};

export function localizeProfile(locale: Locale): LocalizedProfile {
  if (locale === "en") return profile as unknown as LocalizedProfile;
  const t = profileZh;
  return {
    ...profile,
    title: t.title,
    seoDescription: t.seoDescription,
    role: t.role,
    bio: t.bio,
    footerLine: t.footerLine,
    education: profile.education.map((entry, i) => ({ ...entry, ...t.education[i] })),
    stack: profile.stack.map((group, i) => ({
      group: t.stack[i]?.group ?? group.group,
      items: group.items.map((item, j) => t.stack[i]?.items[j] ?? item),
    })),
  };
}

/**
 * Bibliographic details — title, subtitle, authors, venue — are the paper's
 * own and are never translated. Only the labels around them are.
 */
export function localizePublication(publication: Publication, locale: Locale): Publication {
  if (locale === "en") return publication;
  const t = publicationsZh[publication.title];
  if (!t) return publication;
  return {
    ...publication,
    status: t.status ?? publication.status,
    contribution: t.contribution ?? publication.contribution,
  };
}

/**
 * Project names are proper names and stay as published. Everything that
 * describes the project is translated; numbers, model names and authors are
 * carried over from the English record so they can never drift.
 */
export function localizeProject(project: Project, locale: Locale): Project {
  if (locale === "en") return project;
  const t = projectsZh[project.slug];
  if (!t) return project;

  return {
    ...project,
    subtitle: t.subtitle ?? project.subtitle,
    blurb: t.blurb ?? project.blurb,
    kind: t.kind ?? project.kind,
    meta: { ...project.meta, ...t.meta },
    tags: t.tags ?? project.tags,
    description: t.description ?? project.description,
    note: t.note ?? project.note,
    stats: project.stats?.map((stat, i) => ({
      ...stat,
      label: t.stats?.[i]?.label ?? stat.label,
      detail: t.stats?.[i]?.detail ?? stat.detail,
    })),
    table: project.table && {
      ...project.table,
      caption: t.table?.caption ?? project.table.caption,
      columns: t.table?.columns ?? project.table.columns,
      note: t.table?.note ?? project.table.note,
      rows: project.table.rows.map((row, i) => {
        const label = t.table?.rowLabels?.[i];
        return label ? { ...row, cells: [label, ...row.cells.slice(1)] } : row;
      }),
    },
    walkthrough: project.walkthrough && {
      ...project.walkthrough,
      caption: t.walkthroughCaption ?? project.walkthrough.caption,
    },
    video: project.video && {
      ...project.video,
      caption: t.videoCaption ?? project.video.caption,
    },
    links: project.links?.map((link) => ({ ...link, label: linkLabel(link.label, locale) })),
    gallery: project.gallery.map((image, i) => ({
      ...image,
      caption: t.galleryCaptions?.[i] ?? image.caption,
    })),
    sections: project.sections?.map((section, i) => {
      const zh = t.sections?.[i];
      return {
        ...section,
        heading: zh?.heading ?? section.heading,
        body: zh?.body ?? section.body,
        clipCaption: zh?.clipCaption ?? section.clipCaption,
        audio: section.audio && {
          ...section.audio,
          caption: zh?.audioCaption ?? section.audio.caption,
        },
        reference: section.reference && {
          ...section.reference,
          label: zh?.referenceLabel ?? section.reference.label,
        },
        figures: section.figures?.map((figure, j) => ({
          ...figure,
          caption: zh?.captions?.[j] ?? figure.caption,
        })),
      };
    }),
  };
}
