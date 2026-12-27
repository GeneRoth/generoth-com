import Image from "next/image";
import Link from "next/link";
import HashRedirect from "@/components/HashRedirect";
import InsightList from "@/components/InsightList";
import { getInsights } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo";
import { EMAIL, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "DBE, Title VI & Business Advisory | Gene Roth Advisory",
  description:
    "I help public agencies, DBE/ACDBE firms, businesses, and associations with civil rights programs, operations support, and business development.",
  path: "/",
});

// <!-- REVIEW --> one-line summaries for each practice area
const AREAS = [
  {
    href: "/public-agencies",
    title: "Public agencies",
    text: "DBE and ACDBE program plans, goals, and reevaluation for airports, transit agencies, and state DOTs.",
  },
  {
    href: "/dbe-firms",
    title: "DBE/ACDBE firms",
    text: "Personal Narratives, certification and interstate questions, and help when a program concern affects your business.",
  },
  {
    href: "/title-vi-ada",
    title: "Title VI and ADA/504",
    text: "Title VI and ADA/Section 504 program support for airports, transit agencies, state DOTs, and local public agencies.",
  },
  {
    href: "/associations",
    title: "Associations and nonprofits",
    text: "Member education, webinars, practical guidance, and program support for association leaders.",
  },
  {
    href: "/operations-support",
    title: "Operations support",
    text: "Operational priorities, coordination, processes, and follow-through, with business development as a supporting service.",
  },
];

export default function Home() {
  const latest = getInsights().slice(0, 3);
  return (
    <div className="page">
      {/* React hoists these into <head>; kept here so the trailing slash survives. */}
      <link rel="canonical" href={`${SITE_URL}/`} />
      <meta property="og:url" content={`${SITE_URL}/`} />
      <HashRedirect />
      <div className="shell">
        <div className="page-intro hero hero-split">
          <div className="hero-copy">
          <h1>Practical guidance. Clear next steps.</h1>
          <div className="lead">
            <p>
              I help public agencies, DBE/ACDBE firms, businesses, and associations with civil rights
              programs, day-to-day operational challenges, and business development.
            </p>
            <p>
              More than 30 years across civil rights, supplier diversity, association leadership, and
              operations, including nearly 15 years in the FAA Office of Civil Rights.
            </p>
          </div>
          <p className="hero-actions">
            <a href={`mailto:${EMAIL}`} className="button">
              Email me
            </a>
            <Link href="/services" className="button button-secondary">
              Explore services
            </Link>
          </p>
          </div>
          <figure className="hero-photo">
            <Image src="/gene-roth.jpg" alt="Gene Roth" width={720} height={900} priority />
            <figcaption>
              <strong>Gene Roth, Principal</strong>
              Former Director, National External Operations, Policy &amp; Compliance Programs, FAA Office of
              Civil Rights
            </figcaption>
          </figure>
        </div>

        <section className="section cred-strip" aria-label="Background">
          <ul className="cred-list">
            <li>
              <strong>Airport Minority Advisory Council</strong>
              Former Executive Director
            </li>
            <li>
              <strong>Enterprise Rent-A-Car</strong>
              Former Director of Corporate Purchasing and Supplier Diversity
            </li>
            <li>
              <strong>ACI-NA</strong>
              Associate Member and Business Diversity Committee member
            </li>
          </ul>
        </section>

        <section className="section" aria-labelledby="areas-heading">
          <h2 id="areas-heading">How I can help</h2>
          <div className="card-grid card-grid-five">
            {AREAS.map((a) => (
              <Link key={a.href} href={a.href} className="card">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <span className="card-link">Learn more</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section home-insights" aria-labelledby="latest-heading">
          <h2 id="latest-heading">Latest insights</h2>
          <InsightList items={latest} />
          <p style={{ marginTop: "1rem" }}>
            <Link href="/insights" className="text-link">
              All insights
            </Link>
          </p>
        </section>

        <section className="section">
          <p>
            The best first step is a short email describing what you need.{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </section>
      </div>
    </div>
  );
}
