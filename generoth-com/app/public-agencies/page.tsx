import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageIndex from "@/components/PageIndex";
import PageIntro from "@/components/PageIntro";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const PATH = "/public-agencies";

export const metadata = pageMetadata({
  title: "Airport, Transit & DOT DBE Advisory | Gene Roth Advisory",
  description:
    "Civil rights program support for airports, transit agencies, state DOTs, and UCP partners: program documents, goals, monitoring, training, and outreach.",
  path: PATH,
});

export default function PublicAgenciesPage() {
  return (
    <div className="page">
      <JsonLd nodes={[breadcrumbLd([{ name: "Public agencies", path: PATH }])]} />
      <div className="shell">
        {/* <!-- REVIEW --> intro and sections drafted */}
        <PageIntro
          eyebrow="Public agencies"
          title="DBE and ACDBE advisory for airports, transit agencies, and state DOTs"
          lead={
            <>
              <p>
                I help airports, transit agencies, state DOTs and UCP partners develop, review and strengthen their
                civil rights programs, with practical support for program documents, goals, monitoring, training
                and outreach.
              </p>
              <p>
                For current rule changes and deadlines, see <Link href="/insights">Insights</Link> and{" "}
                <Link href="/resources">Resources</Link>.
              </p>
            </>
          }
        />

        <PageIndex
          items={[
            { id: "plans", label: "Program plans" },
            { id: "certification", label: "Certification and reevaluation" },
            { id: "small-business", label: "Small business element" },
            { id: "by-agency", label: "Airports, transit, and state DOTs" },
          ]}
        />

        <section id="plans" className="service-block">
          <h2>Program plans</h2>
          <p>
            Most plans on file were written for the presumption-based rule. I review your DBE and ACDBE plans
            against the final rule, mark what must change, and rewrite them for submission. Where it helps, a
            plan tool can generate the next update from your own data.
          </p>
        </section>

        <section id="certification" className="service-block">
          <h2>Certification and reevaluation support</h2>
          <p>
            DOT has reserved the right to review the reevaluation process and the file behind any reported firm.
            I supply:
          </p>
          <ul className="plain">
            <li>file review protocols</li>
            <li>notice of nonresponse and disqualification templates with DOT&apos;s appeal instructions</li>
            <li>documentation standards for economic disadvantage in fact under § 26.67(b)</li>
          </ul>
        </section>

        <section id="small-business" className="service-block">
          <h2>Small business element</h2>
          <p>
            Every DBE and ACDBE program must include one, and DOT expressly encourages DBE-neutral strategies,
            including this one, during the transition and after it. I design or revise the element, train
            staff, and set up the intake and tracking that keep it running.
          </p>
        </section>

        {/* Approved copy (Gene, 2026-10-22). Do not edit without his approval. */}
        <section id="by-agency" className="service-block">
          <h2>Airports, transit agencies, and state DOTs</h2>
          <h3>Airports</h3>
          <p>
            I help airports develop, review and administer their DBE and ACDBE programs, including program
            documents, goal methodologies, small-business program elements, monitoring, staff training,
            consultation and outreach.
          </p>
          <h3>Transit agencies</h3>
          <p>
            I provide the same comprehensive support for transit agencies&rsquo; DBE programs, including program
            documents, goal methodologies, small-business program elements, monitoring, staff training,
            consultation and outreach.
          </p>
          <h3>State DOTs and UCPs</h3>
          <p>
            I support state DOTs&rsquo; DBE programs for FHWA-funded projects, including program documents, goal
            methodologies, small-business program elements, monitoring, staff training, consultation and
            outreach. I also help UCP partners review and update their agreements and certification operations.
          </p>
          <p>
            Across these agencies, I also provide <Link href="/title-vi-ada">Title VI and ADA/Section 504</Link>{" "}
            program support.
          </p>
        </section>

        <section className="section callout">
          <p>
            Related: <Link href="/title-vi-ada">Title VI and ADA/504 compliance</Link>,{" "}
            <Link href="/insights/final-dbe-acdbe-rule-airports">the final rule for airports</Link>, and{" "}
            <Link href="/resources">rule text and DOT guidance</Link>.
          </p>
        </section>

        <CtaBand />
      </div>
    </div>
  );
}
