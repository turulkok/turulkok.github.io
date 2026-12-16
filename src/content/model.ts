import type { Locale, Localized } from "./copy";
import type { ImageMetadata } from "astro";

export const locales = ["en", "tr"] as const;
export const home = (locale: Locale) => locale === "en" ? "/" : "/tr/";
export const casePath = (locale: Locale, slug: string) => home(locale) + "work/" + slug + "/";

export type Approved<T> = { approved: true; value: T };
export type Service = Localized<{ title: string; description: string }>;
export type SkillGroup = { title: string; tags: string[] };
export type CaseText = { title: string; summary: string; problem: string; solution: string; contribution: string };
type Reviewable<T> = { approved: boolean; value: T };
export type ProjectAccess = "live-sites" | "live-platform" | "team-demo" | "private-case" | "internal-tool";
export type ProjectSite = {
  url: string;
  title: Localized<string>;
  summary?: Localized<string>;
  technologies?: string[];
};
export type DiagramNode = {
  kind: "input" | "process" | "storage" | "interface" | "output";
  label: Localized<string>;
  next: number[];
};
export type Diagram = {
  description: Localized<string>;
  nodes: DiagramNode[];
};
export type ResearchContext = {
  label: Localized<string>;
  program: Localized<string>;
  period: string;
};
export type AcademicReference = {
  title: string;
  author: string;
  institution: string;
  date: string;
  dateLabel: Localized<string>;
  authorNote?: Localized<string>;
  url?: string;
};
export type Education = Approved<{
  status: "completed" | "ongoing";
  title: Localized<string>;
  institution: Localized<string>;
  period: Localized<string>;
  detail: Localized<string>;
  distinction?: Localized<string>;
}>;

export type Project = {
  slug: string;
  publication: "pending" | "approved-public" | "approved-anonymous" | "approved-link-only" | "do-not-publish";
  featured?: boolean;
  access?: ProjectAccess;
  category?: Reviewable<Localized<string>>;
  highlights?: Reviewable<Localized<string[]>>;
  sites?: Reviewable<ProjectSite[]>;
  diagram?: Reviewable<Diagram>;
  researchContext?: Reviewable<ResearchContext>;
  reference?: Reviewable<AcademicReference>;
  description?: Reviewable<Localized<CaseText>>;
  linkLabel?: Reviewable<Localized<string>>;
  technologies?: Reviewable<Localized<string[]>>;
  outcome?: Reviewable<Localized<string>>;
  architecture?: Reviewable<Localized<string>>;
  client?: Reviewable<string>;
  logo?: Reviewable<{ image: ImageMetadata; alt: Localized<string> }>;
  live?: Reviewable<string>;
  source?: Reviewable<string>;
  visual?: Reviewable<{ image: ImageMetadata; alt: Localized<string> }>;
};

export type Experience = Approved<Localized<{ title: string; summary: string; responsibilities: string[] }>> & { startYear: string };
export type Contact = Approved<{ kind: "email" | "linkedin" | "github"; label: Localized<string>; url: string }>;
export type PublishedProject = Project & { description: Approved<Localized<CaseText>> };

export function publicProjectLinks(entries: Project[]) {
  return entries.flatMap((entry) => {
    if (entry.publication !== "approved-link-only" || !entry.live?.approved || !entry.linkLabel?.approved) return [];
    return [{ label: entry.linkLabel.value, url: externalUrl(entry.live.value) }];
  });
}

export function publicProjectList(entries: Project[]): PublishedProject[] {
  const slugs = new Set<string>();
  return entries.filter((entry): entry is PublishedProject => {
    if (entry.publication !== "approved-public" && entry.publication !== "approved-anonymous") return false;
    if (!entry.description?.approved) throw new Error("Published projects require an approved bilingual description.");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug) || slugs.has(entry.slug) || entry.slug === "layout-preview") {
      throw new Error("Case-study slugs must be unique and URL-safe.");
    }
    const referenceUrl = valueOf(entry.reference)?.url;
    if (entry.publication === "approved-anonymous" && (referenceUrl || [entry.client, entry.logo, entry.live, entry.source, entry.sites].some((field) => field?.approved))) {
      throw new Error("Anonymous case studies cannot publish identifying names, logos or links.");
    }
    for (const field of [entry.live, entry.source]) if (field?.approved) externalUrl(field.value);
    for (const site of valueOf(entry.sites) ?? []) externalUrl(site.url);
    if (referenceUrl) externalUrl(referenceUrl);
    slugs.add(entry.slug);
    return true;
  });
}

export function approved<T>(value: T): Approved<T> {
  return { approved: true, value };
}

export function bilingual<T>(en: T, tr: T): Localized<T> {
  return { en, tr };
}

export function valueOf<T>(field?: Reviewable<T>) {
  return field?.approved ? field.value : undefined;
}

export function externalUrl(value: string) {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.hostname === "localhost") {
    throw new Error("Portfolio links require a public HTTPS URL without credentials.");
  }
  return url.href;
}

export function contactUrl(value: string) {
  if (/^mailto:[\w.!+-]+@[\w.-]+\.[a-z]{2,}$/i.test(value)) return value;
  return externalUrl(value);
}
