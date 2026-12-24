import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import GithubSlugger from "github-slugger";

export type Heading = { id: string; text: string };

export type LinkKind = "primary" | "live" | "download" | "code" | "link";

export type WorkMetric = { value: string; label: string; note?: string };

export type WorkLink = { label: string; href: string; kind?: LinkKind };

export type WorkDecision = {
  n: string;
  title: string;
  options: { label: string; note?: string }[];
  chosen: string;
  why: string;
};

export type WorkArtifact = {
  src: string;
  alt: string;
  caption?: string;
  url?: string;
};

export type WorkFrontmatter = {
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
  coverKind?: "image" | "enterprise";
  metrics: WorkMetric[];
  links?: WorkLink[];
  tldr: string[];
  decisions?: WorkDecision[];
  nonGoals?: string[];
  artifacts?: WorkArtifact[];
  anonymised?: boolean;
  disclosure?: string;
};

export type Work = WorkFrontmatter & {
  slug: string;
  body: string;
  headings: Heading[];
};

export type WorkCardData = Pick<
  WorkFrontmatter,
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
  | "coverKind"
  | "anonymised"
> & { slug: string };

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

export type TeardownSnapshotRow = { label: string; value: string };

export type TeardownOpportunity = {
  n: string;
  title: string;
  body: string;
  signal: string;
};

export type TeardownStep = { title: string; body: string };

export type TeardownFrontmatter = {
  title: string;
  product: string;
  category: string;
  dek: string;
  verdict: string;
  date: string;
  readingTime: string;
  tags: string[];
  featured?: boolean;
  order?: number;
  diagram: "groww" | "cred" | "swiggy";
  snapshot: TeardownSnapshotRow[];
  opportunities: TeardownOpportunity[];
  proposal: {
    title: string;
    promise: string;
    steps: TeardownStep[];
  };
  metrics: {
    northStar: { value: string; label: string; note?: string };
    guardrails: string[];
  };
};

export type Teardown = TeardownFrontmatter & {
  slug: string;
  body: string;
  headings: Heading[];
};

export type TeardownCardData = Pick<
  TeardownFrontmatter,
  | "title"
  | "product"
  | "category"
  | "dek"
  | "verdict"
  | "date"
  | "readingTime"
  | "tags"
  | "diagram"
  | "order"
  | "featured"
> & { slug: string };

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

function readCollection<T>(dir: string): (T & { slug: string; body: string; headings: Heading[] })[] {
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

export function getAllWork(): Work[] {
  return readCollection<WorkFrontmatter>("work").sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99),
  );
}

export function getFeaturedWork(): Work[] {
  const work = getAllWork();
  const featured = work.filter((item) => item.featured);
  return (featured.length ? featured : work).sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99),
  );
}

export function getWork(slug: string): Work | undefined {
  return getAllWork().find((item) => item.slug === slug);
}

export function getAllThinking(): Thinking[] {
  return readCollection<ThinkingFrontmatter>("thinking").sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getThinking(slug: string): Thinking | undefined {
  return getAllThinking().find((item) => item.slug === slug);
}

export function getAllTeardowns(): Teardown[] {
  return readCollection<TeardownFrontmatter>("teardowns").sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99),
  );
}

export function getTeardown(slug: string): Teardown | undefined {
  return getAllTeardowns().find((item) => item.slug === slug);
}

export function toTeardownCard(item: Teardown): TeardownCardData {
  return {
    slug: item.slug,
    title: item.title,
    product: item.product,
    category: item.category,
    dek: item.dek,
    verdict: item.verdict,
    date: item.date,
    readingTime: item.readingTime,
    tags: item.tags,
    diagram: item.diagram,
    order: item.order,
    featured: item.featured,
  };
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

