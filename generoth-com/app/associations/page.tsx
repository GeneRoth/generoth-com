import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const PATH = "/associations";

export const metadata = pageMetadata({
  title: "Association Support and Training | Gene Roth Advisory",
  description:
    "Member education, webinars, practical guidance, facilitation, and program support for trade associations and nonprofits, from a former association leader.",
  path: PATH,
});

// <!-- REVIEW --> offerings drafted; confirm each is something you offer
const SUPPORT = [
  {
    title: "Member education and webinars",
    text: "Sessions on the final DBE/ACDBE rule, reevaluation, Personal Narratives, Title VI, and ADA/504, built around your members' actual questions.",
  },
  {
    title: "Practical guidance",
    text: "Plain-language guides, checklists, and articles your association can share with members, written from the rule text.",
  },
  {
    title: "Program development",
    text: "Mentoring and capacity-building programs for small firms, training series, and resource libraries.",
  },
  {
    title: "Facilitation",
    text: "Committee meetings, working groups, and listening sessions, including turning member input into clear comments or requests.",
  },
  {
    title: "Executive and operational support",
    text: "Planning, project management, and hands-on help when a priority needs to move and staff time is short.",
  },
];

export default function AssociationsPage() {
  return (
    <div className="page">
      <JsonLd nodes={[breadcrumbLd([{ name: "Associations", path: PATH }])]} />
      <div className="shell">
        <PageIntro
          eyebrow="Associations and nonprofits"
          title="Support and training for trade associations and nonprofits"
          lead={
            <p>
              Your members are working through the same rule changes at the same time, and most of them want a
              plain answer: what do I do now? I help association leaders give them that answer.
            </p>
          }
        />

        {/* <!-- REVIEW --> experience summary drawn from the About page */}
        <section className="callout" aria-label="Association experience">
          <p>
            <strong>I have run an association.</strong> From 2007 to 2010 I served as Executive Director of the
            Airport Minority Advisory Council, so I know the work from the staff side: member programs, events,
            board relationships, and limited time. Today I am an ACI-NA Associate Member and a member of its
            Business Diversity Committee.
          </p>
        </section>

        <section className="section" aria-labelledby="support-heading">
          <h2 id="support-heading">What I can do for your association</h2>
          <div className="card-grid">
            {SUPPORT.map((s) => (
              <div key={s.title} className="card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section prose">
          <p>
            For hands-on operational help, see{" "}
            <Link href="/operations-support">operations support</Link>. For examples of the
            guidance I write, see <Link href="/insights">Insights</Link>.
          </p>
        </section>

        <CtaBand
          heading="Plan a session or program"
          text="Tell me who your members are and what they are asking. I will suggest a format that fits."
        />
      </div>
    </div>
  );
}
