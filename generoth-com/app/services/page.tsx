import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const PATH = "/services";

export const metadata = pageMetadata({
  title: "Services | Gene Roth Advisory",
  description:
    "DBE/ACDBE program support, Personal Narratives, Title VI and ADA/504 programs, association support, and operations support.",
  path: PATH,
});

// <!-- REVIEW --> overview summaries drafted; each links to its detail page.
const AREAS = [
  {
    href: "/public-agencies",
    title: "DBE and ACDBE programs",
    who: "Airports, transit agencies, and state DOTs",
    text: "Program plans rewritten to the final rule, goal methodologies that hold up, reevaluation and certification support, and small business elements.",
  },
  {
    href: "/dbe-firms",
    title: "DBE/ACDBE firms",
    who: "Certified and prospective firm owners",
    text: "Interview-based Personal Narrative drafting with your review and sign-off, certification and interstate questions, and help organizing the facts when a program concern affects your business.",
  },
  {
    href: "/title-vi-ada",
    title: "Title VI and ADA/504",
    who: "Airports, transit agencies, state DOTs, and local public agencies",
    text: "Program documents, policy and procedure review, monitoring, training, outreach, and ADA self-evaluation and transition-plan documentation.",
  },
  {
    href: "/associations",
    title: "Associations and nonprofits",
    who: "Association and nonprofit leaders",
    text: "Member education and webinars, practical guidance, program development, facilitation, and executive support.",
  },
  {
    href: "/operations-support",
    title: "Operations support",
    who: "Small firms, DBE/ACDBE firms, nonprofits, and associations",
    text: "Operational priorities, coordination, project management, processes, and follow-through, with business development as a supporting service.",
  },
];

export default function ServicesPage() {
  return (
    <div className="page">
      <JsonLd nodes={[breadcrumbLd([{ name: "Services", path: PATH }])]} />
      <div className="shell">
        <PageIntro
          eyebrow="Services"
          title="Services"
          lead={
            <p>
              Every engagement starts with understanding what you need to accomplish. Where a task is
              repetitive, error-prone, or dependent on one person&apos;s memory, a tool can be built to handle
              it, so the work becomes routine instead of a recurring project.
            </p>
          }
        />

        <div className="card-grid card-grid-five">
          {AREAS.map((a) => (
            <Link key={a.href} href={a.href} className="card">
              <h2>{a.title}</h2>
              <p className="card-who">{a.who}</p>
              <p>{a.text}</p>
              <span className="card-link">Learn more</span>
            </Link>
          ))}
        </div>

        {/* <!-- REVIEW --> training summary drafted */}
        <section className="section prose">
          <h2>Training and speaking</h2>
          <p>
            Staff training on the final DBE rule, small business elements, Title VI, and ADA/504, built around
            your own program documents, and sessions for committees, boards, and conferences.
          </p>
        </section>

        <section className="section prose">
          <p>
            None of this requires new software on your end. Tools are built to fit how your office already
            works, and your staff owns them when I&apos;m done.
          </p>
          {/* <!-- REVIEW --> the single permitted mention of AI on this page */}
          <p className="tool-line">
            Some tools use AI to draft, compare, or summarize documents. Every output is checked by a person,
            and the method is written down so your staff can see how it works.
          </p>
          <p>
            See <Link href="/projects">Projects</Link> for working examples, and{" "}
            <Link href="/resources">Resources</Link> for the rule text and DOT guidance.
          </p>
        </section>

        <CtaBand />
      </div>
    </div>
  );
}
