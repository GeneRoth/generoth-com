import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageIndex from "@/components/PageIndex";
import PageIntro from "@/components/PageIntro";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const PATH = "/title-vi-ada";

export const metadata = pageMetadata({
  title: "Title VI and ADA/504 Compliance | Gene Roth Advisory",
  description:
    "Title VI and ADA/Section 504 program support for airports, transit agencies, state DOTs, and local public agencies, including public rights-of-way.",
  path: PATH,
});

export default function TitleViAdaPage() {
  return (
    <div className="page">
      <JsonLd nodes={[breadcrumbLd([{ name: "Title VI and ADA/504", path: PATH }])]} />
      <div className="shell">
        {/* <!-- REVIEW --> intro and sections drafted; highway scope added 2026-10-22 */}
        <PageIntro
          eyebrow="Title VI and ADA/504"
          title="Title VI and ADA/Section 504 program support for transportation agencies"
          lead={
            <p>
              Airports, transit agencies, state DOTs, and local public agencies responsible for highways and public
              rights-of-way all carry nondiscrimination obligations beyond the DBE program: Title VI for race,
              color, and national origin, and Section 504 and the ADA for disability. I help make sure the program
              on paper matches what your staff actually does, and that both hold up in a review.
            </p>
          }
        />

        <PageIndex
          items={[
            { id: "who", label: "Who this covers" },
            { id: "title-vi", label: "Title VI programs" },
            { id: "ada", label: "ADA and Section 504" },
            { id: "reviews", label: "Monitoring and reviews" },
            { id: "training", label: "Training and outreach" },
            { id: "scope", label: "What this does not include" },
          ]}
        />

        <section id="who" className="service-block">
          <h2>Who this covers</h2>
          <ul className="plain">
            <li>
              <strong>Airports</strong> receiving FAA funds: terminals, ground transportation, and services
              tenants provide.
            </li>
            <li>
              <strong>Transit agencies</strong> receiving FTA funds: fixed-route service, facilities, and ADA
              complementary paratransit.
            </li>
            <li>
              <strong>State DOTs and local public agencies</strong> on highway programs: their programs and
              activities, the public rights-of-way they own or operate, and, for state DOTs, oversight of the
              local agencies that receive federal-aid highway funds through them.
            </li>
          </ul>
        </section>

        <section id="title-vi" className="service-block">
          <h2>Title VI programs</h2>
          <ul className="plain">
            <li>program documents, including the nondiscrimination policy and notice to the public</li>
            <li>review of policies and procedures against how the work is actually done</li>
            <li>complaint procedures</li>
            <li>language assistance (LEP) and public participation plans</li>
            <li>
              for transit agencies, the program elements in FTA Circular 4702.1B, including service standards and,
              for larger fixed-route systems, service and fare equity analyses
            </li>
          </ul>
        </section>

        <section id="ada" className="service-block">
          <h2>ADA and Section 504</h2>
          <ul className="plain">
            <li>policy statements, public notices, and the ADA/504 coordinator role</li>
            <li>complaint and grievance procedures, and reasonable modification procedures</li>
            <li>
              self-evaluation and transition-plan documentation, including the public rights-of-way portions such
              as sidewalks and curb ramps
            </li>
            <li>public involvement in self-evaluations and transition plans</li>
          </ul>
        </section>

        <section id="reviews" className="service-block">
          <h2>Monitoring and compliance reviews</h2>
          <p>
            I help set up monitoring procedures, including how a state DOT tracks the local public agencies it
            funds. When a federal review is scheduled, I assemble the document request, check each item against
            the requirement it answers, and prepare staff for the interviews. Afterward, I help you respond to
            findings and close out the corrective action plan.
          </p>
        </section>

        <section id="training" className="service-block">
          <h2>Training and outreach</h2>
          <p>
            Staff training on Title VI and ADA/504 obligations, from front-line employees to the managers who sign
            the reports, and help planning accessible public meetings and outreach.
          </p>
          <p className="tool-line">
            A simple tracker can tie each complaint, barrier, or review item to its deadline, so progress is
            reportable at any time.
          </p>
        </section>

        {/* <!-- REVIEW --> scope limits */}
        <section id="scope" className="service-block">
          <h2>What this work does not include</h2>
          <p>
            This is program and policy advisory work. Engineering design, technical field inspections and
            accessibility surveys of facilities and rights-of-way, and website or digital accessibility testing
            need qualified specialists; I help you scope that work and fold the results into your program
            documents and plans. I do not provide legal advice or legal representation.
          </p>
        </section>

        <section className="section callout">
          <p>
            For DBE and ACDBE work, see <Link href="/public-agencies">Public agencies</Link> and{" "}
            <Link href="/dbe-firms">DBE/ACDBE firms</Link>. Rule text is on the{" "}
            <Link href="/resources">Resources</Link> page.
          </p>
        </section>

        <CtaBand />
      </div>
    </div>
  );
}
