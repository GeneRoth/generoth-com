import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import InsightList from "@/components/InsightList";
import { formatDate, getInsight, getInsights } from "@/lib/insights";
import { breadcrumbLd, OG_IMAGE, pageMetadata } from "@/lib/seo";
import { ORG_ID, PERSON_ID, SERVICE_PAGES, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getInsights().map((i) => ({ slug: i.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};
  const meta = pageMetadata({
    title: insight.seoTitle ?? `${insight.title} | Gene Roth Advisory`,
    socialTitle: insight.title,
    description: insight.description ?? insight.summary,
    path: `/insights/${insight.slug}`,
    article: { publishedTime: insight.date, modifiedTime: insight.updated },
  });
  if (insight.canonical) meta.alternates = { canonical: insight.canonical };
  return meta;
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();

  const path = `/insights/${insight.slug}`;
  const url = insight.canonical ?? `${SITE_URL}${path}`;
  const more = getInsights()
    .filter((i) => i.slug !== insight.slug)
    .slice(0, 3);

  const articleLd = {
    "@type": "Article",
    headline: insight.title,
    description: insight.summary,
    datePublished: insight.date,
    dateModified: insight.updated ?? insight.date,
    author: { "@type": "Person", "@id": PERSON_ID, name: "Gene Roth", url: `${SITE_URL}/about` },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: `${SITE_URL}${OG_IMAGE.url}`,
    keywords: insight.tags.join(", "),
    ...(insight.linkedin ? { sameAs: [insight.linkedin] } : {}),
  };
  const related = insight.services.map((key) => SERVICE_PAGES[key]);
  const companion = insight.companion ? getInsight(insight.companion) : undefined;

  return (
    <div className="page">
      <JsonLd
        nodes={[
          articleLd,
          breadcrumbLd([
            { name: "Insights", path: "/insights" },
            { name: insight.title, path },
          ]),
        ]}
      />
      <article className="shell">
        <header className="article-header">
          <p className="eyebrow">
            <Link href="/insights">Insights</Link>
          </p>
          <h1>{insight.title}</h1>
          <div className="article-meta">
            <p>
              By Gene Roth &middot; Published{" "}
              <time dateTime={insight.date}>{formatDate(insight.date)}</time>
              {insight.updated && (
                <>
                  {" "}
                  &middot; Revised <time dateTime={insight.updated}>{formatDate(insight.updated)}</time>
                </>
              )}
            </p>
            {insight.asOf && <p>As of {insight.asOf}</p>}
            {insight.edition && <p className="article-edition">{insight.edition}</p>}
            {insight.linkedin && (
              <p>
                Also published on{" "}
                <a href={insight.linkedin} target="_blank" rel="noopener">
                  LinkedIn
                </a>
              </p>
            )}
          </div>
        </header>

        {(insight.editionNote || companion) && (
          <div className="callout article-note">
            <p>
              {insight.editionNote}
              {companion && (
                <>
                  {" "}
                  Companion article:{" "}
                  <Link href={`/insights/${companion.slug}`}>{companion.title}</Link>
                  {companion.edition ? ` (${companion.edition})` : ""}.
                </>
              )}
            </p>
          </div>
        )}

        <div className="article-body" dangerouslySetInnerHTML={{ __html: insight.html }} />

        {related.length > 0 && (
          <aside className="related-services" aria-labelledby="related-heading">
            <h2 id="related-heading">If this affects your program</h2>
            <ul>
              {related.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}>{s.label}</Link>: {s.blurb}.
                </li>
              ))}
            </ul>
          </aside>
        )}

        <p className="section">
          <Link href="/about">About Gene Roth</Link>
        </p>

        {more.length > 0 && (
          <section className="section" aria-labelledby="more-heading">
            <h2 id="more-heading">More insights</h2>
            <InsightList items={more} />
          </section>
        )}
        <p className="section">
          <Link href="/insights" className="text-link">
            All insights
          </Link>
        </p>
      </article>
    </div>
  );
}
