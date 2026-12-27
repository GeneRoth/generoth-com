import { getInsights } from "@/lib/insights";
import { LEGAL_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const insights = getInsights();
  const items = insights
    .map((i) => {
      const url = `${SITE_URL}/insights/${i.slug}`;
      const categories = i.tags.map((t) => `      <category>${esc(t)}</category>`).join("\n");
      return [
        "    <item>",
        `      <title>${esc(i.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${new Date(`${i.date}T12:00:00Z`).toUTCString()}</pubDate>`,
        `      <description>${esc(i.summary)}</description>`,
        categories,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const newest = insights[0];
  const lastBuild = newest ? new Date(`${newest.updated ?? newest.date}T12:00:00Z`) : new Date();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(LEGAL_NAME)}: Insights</title>
    <link>${SITE_URL}/insights</link>
    <description>Analysis of DBE and ACDBE program rules and what they mean in practice.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
