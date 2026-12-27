import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import { SERVICE_PAGES, type ServiceKey } from "./site";

const CONTENT_DIR = path.join(process.cwd(), "content", "insights");

export type Audience = "airports" | "transit" | "dots" | "firms" | "associations";

export type InsightMeta = {
  title: string;
  slug: string;
  date: string; // original publication date, ISO yyyy-mm-dd
  updated?: string; // revised date, shown only when the text changed after publication
  summary: string;
  description?: string; // meta description when the summary is too long for search results
  tags: string[];
  audience: Audience[];
  asOf?: string;
  canonical?: string;
  linkedin?: string; // URL of the LinkedIn version, when one exists
  seoTitle?: string; // shorter <title> for search results (60 chars max); the page keeps the full title
  edition?: string; // short label distinguishing related versions, e.g. "Airport edition"
  editionNote?: string; // one or two sentences shown under the article header
  companion?: string; // slug of a related version of this article
  services: ServiceKey[]; // related service pages linked at the end of the article
  draft: boolean;
};

export type Insight = InsightMeta & { html: string };

// YAML parses bare dates into Date objects; normalize everything to yyyy-mm-dd.
function isoDate(value: unknown): string | undefined {
  if (value == null || value === "") return undefined;
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

function isRealDate(iso: string | undefined): boolean {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  return new Date(`${iso}T00:00:00Z`).toISOString().slice(0, 10) === iso;
}

const markdown = new Marked({ gfm: true });
markdown.use({
  renderer: {
    link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
      const text = this.parser.parseInline(token.tokens);
      const href = token.href;
      const title = token.title ? ` title="${token.title}"` : "";
      const external = /^https?:\/\//i.test(href) && !href.startsWith("https://generoth.com");
      const attrs = external ? ` target="_blank" rel="noopener"` : "";
      return `<a href="${href}"${title}${attrs}>${text}</a>`;
    },
  },
});

// Text that means an article is not finished. A published article containing
// any of these fails the build rather than going live.
const PLACEHOLDER = /\b(TODO|TBD|FIXME|XXX)\b|\[(insert|add|link|date|url)[^\]]*\]/i;

function readFile(file: string): Insight {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const meta: InsightMeta = {
    title: String(data.title ?? "").trim(),
    slug: String(data.slug ?? file.replace(/\.md$/, "")),
    date: isoDate(data.date) ?? "",
    updated: isoDate(data.updated),
    summary: String(data.summary ?? "").trim(),
    description: data.description ? String(data.description).trim() : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    audience: Array.isArray(data.audience) ? data.audience : [],
    asOf: data.asOf ? String(data.asOf) : undefined,
    canonical: data.canonical ? String(data.canonical) : undefined,
    linkedin: data.linkedin ? String(data.linkedin).trim() : undefined,
    seoTitle: data.seoTitle ? String(data.seoTitle).trim() : undefined,
    edition: data.edition ? String(data.edition).trim() : undefined,
    editionNote: data.editionNote ? String(data.editionNote).trim() : undefined,
    companion: data.companion ? String(data.companion).trim() : undefined,
    services: Array.isArray(data.services) ? (data.services.map(String) as ServiceKey[]) : [],
    // Only an explicit `draft: false` publishes. A missing flag stays private.
    draft: data.draft !== false,
  };
  if (!meta.draft) validate(file, meta, content);
  // Editorial notes in HTML comments stay in the source file, not the published page.
  const published = content.replace(/<!--[\s\S]*?-->/g, "");
  return { ...meta, html: markdown.parse(published, { async: false }) as string };
}

// Published articles must be complete. Fail the build instead of guessing.
function validate(file: string, m: InsightMeta, body: string) {
  const problems: string[] = [];
  if (!m.title) problems.push("missing title");
  if (!m.summary) problems.push("missing summary");
  if (!isRealDate(m.date)) problems.push(`date "${m.date}" is not a real yyyy-mm-dd date`);
  if (m.updated !== undefined) {
    if (!isRealDate(m.updated)) problems.push(`updated "${m.updated}" is not a real yyyy-mm-dd date`);
    else if (m.updated <= m.date) problems.push("updated must be later than date");
  }
  if (m.linkedin && !/^https:\/\/(www\.)?linkedin\.com\/\S+$/.test(m.linkedin))
    problems.push(`linkedin "${m.linkedin}" is not a linkedin.com URL`);
  for (const s of m.services) if (!(s in SERVICE_PAGES)) problems.push(`unknown service "${s}"`);
  if (m.seoTitle && m.seoTitle.length > 60) problems.push(`seoTitle is ${m.seoTitle.length} characters (60 max)`);
  if (body.trim().length < 200) problems.push("body is empty or too short");
  const hit = body.match(PLACEHOLDER) ?? m.title.match(PLACEHOLDER) ?? m.summary.match(PLACEHOLDER);
  if (hit) problems.push(`placeholder text "${hit[0]}"`);
  if (problems.length) throw new Error(`content/insights/${file}: ${problems.join("; ")}`);
}

// Published insights, newest first. Files starting with "_" (templates) are skipped.
export function getInsights(): Insight[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const published = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readFile)
    .filter((i) => !i.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
  const slugs = new Set<string>();
  for (const i of published) {
    if (slugs.has(i.slug)) throw new Error(`Duplicate insight slug "${i.slug}"`);
    slugs.add(i.slug);
  }
  for (const i of published)
    if (i.companion && !slugs.has(i.companion))
      throw new Error(`Insight "${i.slug}" names companion "${i.companion}", which is not published`);
  return published;
}

export function getInsight(slug: string): Insight | undefined {
  return getInsights().find((i) => i.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
