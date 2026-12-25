import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import GithubSlugger from "github-slugger";

export type Heading = { id: string; text: string };

export type LinkKind = "primary" | "live" | "download" | "code" | "link";

export type ProjectMetric = { value: string; label: string; note?: string };

export type ProjectLink = { label: string; href: string; kind?: LinkKind };

export type ProjectDecision = {
  n: string;
  title: string;
  options: { label: string; note?: string }[];
  chosen: string;
  why: string;
};

export type ProjectArtifact = {
  src: string;
  alt: string;
  caption?: string;
  url?: string;
};

export type ProjectFrontmatter = {
  title: string;
  kicker: string;
  oneLiner: string;
  summary: string;
  role: string;
  timeline: string;
  team: string;
  domain: string;
  status: string;
  themes: string[];
  tags: string[];
  featured?: boolean;
  order?: number;
  cover?: string;
  coverAlt?: string;
  coverUrl?: string;
  metrics: ProjectMetric[];
  links?: ProjectLink[];
  tldr: string[];
  decisions?: ProjectDecision[];
  nonGoals?: string[];
  artifacts?: ProjectArtifact[];
  anonymised?: boolean;
  disclosure?: string;
};

export type Project = ProjectFrontmatter & {
  slug: string;
  body: string;
  headings: Heading[];
};

export type ProjectCardData = Pick<
  ProjectFrontmatter,
  | "title"
  | "kicker"
  | "oneLiner"
  | "status"
  | "themes"
  | "tags"
  | "metrics"
  | "cover"
  | "coverAlt"
  | "coverUrl"
> & { slug: string };

export type CaseStudyFrontmatter = {
  title: string;
  category: string;
  focus: string;
  dek: string;
  tags: string[];
  order?: number;
};

export type CaseStudy = CaseStudyFrontmatter & {
  slug: string;
  body: string;
  headings: Heading[];
};

export type ThinkingFrontmatter = {
  title: string;
  dek: string;
  type: "Essay" | "Teardown" | "Framework";
  date: string;
  readingTime: string;
  tags?: string[];
  featured?: boolean;
};

export type Thinking = ThinkingFrontmatter & {
  slug: string;
  body: string;
  headings: Heading[];
};

const CONTENT_DIR = path.join(process.cwd(), "content");

function parseFile<T>(filePath: string): { data: T; body: string } {
  const raw = fs.readFileSync(filePath, "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`Missing frontmatter in ${filePath}`);
  }
  return { data: parseYaml(match[1]) as T, body: match[2].trim() };
}

function extractHeadings(body: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  for (const line of body.split(/\r?\n/)) {
    const match = line.match(/^##\s+(.+?)\s*$/);
    if (match) {
      const text = match[1].replace(/[*_`]/g, "");
      headings.push({ id: slugger.slug(text), text });
    }
  }
  return headings;
}

function readCollection<T>(
  dir: string,
): (T & { slug: string; body: string; headings: Heading[] })[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => {
      const { data, body } = parseFile<T>(path.join(full, file));
      return {
        ...data,
        slug: file.replace(/\.mdx?$/, ""),
        body,
        headings: extractHeadings(body),
      };
    });
}

export function getAllProjects(): Project[] {
  return readCollection<ProjectFrontmatter>("projects").sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99),
  );
}

export function getProject(slug: string): Project | undefined {
  return getAllProjects().find((item) => item.slug === slug);
}

export function getAllCaseStudies(): CaseStudy[] {
  return readCollection<CaseStudyFrontmatter>("case-studies").sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99),
  );
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getAllCaseStudies().find((item) => item.slug === slug);
}

export function getAllThinking(): Thinking[] {
  return readCollection<ThinkingFrontmatter>("thinking").sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getThinking(slug: string): Thinking | undefined {
  return getAllThinking().find((item) => item.slug === slug);
}

export { pad } from "@/lib/format";

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
