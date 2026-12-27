import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import InsightList from "@/components/InsightList";
import { getInsights } from "@/lib/insights";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const PATH = "/insights";

export const metadata = pageMetadata({
  title: "Insights | Gene Roth Advisory",
  description:
    "Analysis of civil rights programs, transportation policy, business development, and organizational leadership, and what they mean in practice.",
  path: PATH,
});

export default function InsightsPage() {
  const insights = getInsights();
  return (
    <div className="page">
      <JsonLd nodes={[breadcrumbLd([{ name: "Insights", path: PATH }])]} />
      <div className="shell">
        <PageIntro
          eyebrow="Insights"
          title="Insights"
          lead={
            <p>
              Analysis of civil rights programs, transportation policy, business development, and
              organizational leadership, and what they mean in practice. Written for public agencies,
              businesses, DBE/ACDBE firms, and associations.
            </p>
          }
        />
        <InsightList items={insights} showTags headingLevel={2} />
        <p style={{ marginTop: "1.5rem" }}>
          <a href="/feed.xml">RSS feed</a>
        </p>
      </div>
    </div>
  );
}
