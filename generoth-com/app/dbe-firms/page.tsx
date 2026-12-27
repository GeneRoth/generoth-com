import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageIndex from "@/components/PageIndex";
import PageIntro from "@/components/PageIntro";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const PATH = "/dbe-firms";

export const metadata = pageMetadata({
  title: "DBE/ACDBE Firm Support | Gene Roth Advisory",
  description:
    "Personal Narrative development and certification advisory support for DBE and ACDBE firm owners, including interstate certification and program concerns.",
  path: PATH,
});

export default function DbeFirmsPage() {
  return (
    <div className="page">
      <JsonLd nodes={[breadcrumbLd([{ name: "DBE/ACDBE Firms", path: PATH }])]} />
      <div className="shell">
        {/* <!-- REVIEW --> intro drafted */}
        <PageIntro
          eyebrow="DBE/ACDBE firms"
          title="Certification support for DBE/ACDBE firm owners"
          lead={
            <p>
              Under the final rule published September 25, 2026, each owner of an individually owned firm has
              to establish disadvantage in their own words and with their own numbers. I help you do that
              clearly, accurately, and before the deadlines.
            </p>
          }
        />

        <PageIndex
          items={[
            { id: "narrative", label: "Your Personal Narrative" },
            { id: "requirements", label: "What the rule requires" },
            { id: "deadlines", label: "Deadlines" },
            { id: "other-support", label: "Other support" },
            { id: "concerns", label: "When a concern affects your business" },
          ]}
        />

        {/* <!-- REVIEW --> narrative process, interview-based drafting */}
        <section id="narrative" className="service-block">
          <h2>How I help with your Personal Narrative</h2>
          <ol className="plain">
            <li>
              <strong>Review what you have:</strong> your draft, earlier certification materials, and records of
              what happened and what it cost the business.
            </li>
            <li>
              <strong>Interview:</strong> a structured conversation about your own experiences, the objective
              distinguishing feature, and the economic harm that followed.
            </li>
            <li>
              <strong>Organize and draft</strong> the narrative from what you told me, in your words wherever
              possible.
            </li>
            <li>
              <strong>Ask follow-up questions</strong> where the showing is thin or a figure is missing, rather
              than fill the gap.
            </li>
            <li>
              <strong>Your review:</strong> you check every statement, correct anything that is not right, and
              approve the final version.
            </li>
          </ol>
          <div className="callout">
            <p>
              The narrative is your own statement and you sign it. Every incident and every number comes from
              you.
            </p>
          </div>
        </section>

        {/* <!-- REVIEW --> rule summary drafted */}
        <section id="requirements" className="service-block">
          <h2>What the final rule requires</h2>
          <ul className="plain">
            <li>
              <strong>A Personal Narrative</strong> that identifies at least one objective distinguishing
              feature and shows how, and to what extent, the resulting impediments caused economic harm. You
              may describe specific incidents, including race- or sex-based discrimination, but must establish
              disadvantage by a preponderance of the evidence.
            </li>
            <li>
              <strong>A current Personal Net Worth statement</strong> showing the owner is under the cap.
            </li>
            <li>
              <strong>Economic disadvantage in fact.</strong> Being under the cap does not settle the question;
              a certifier with a reasonable basis may look at income, assets, and access to credit and capital.
            </li>
          </ul>
          <p>
            Your narrative is confidential business information under § 26.109(a)(2), and your PNW statement is
            protected from third-party release without your written consent under § 26.68(e), subject to the
            exceptions stated there.
          </p>
        </section>

        <section id="deadlines" className="service-block">
          <h2>Deadlines, and why filing early matters</h2>
          <ul className="plain">
            <li>
              <strong>December 24, 2026:</strong> the date by which each UCP had to finish reevaluation, unless it
              received DOT&apos;s one extension of up to 90 days.
            </li>
            <li>
              <strong>March 24, 2027:</strong> the outside date for a firm that received a notice of nonresponse
              (or 90 days after an extended deadline). After that, the firm is disqualified without further
              administrative proceedings.
            </li>
          </ul>
          <p>
            Filing early leaves time to answer the certifier&apos;s questions and positions you to compete when
            counting resumes.
          </p>
        </section>

        <section id="other-support" className="service-block">
          <h2>Other support</h2>
          <ul className="plain">
            <li>
              <strong>Certification questions:</strong> what the certifier will ask for, how your Personal
              Narrative and other submissions fit together, and how to respond to follow-up requests.
            </li>
            <li>
              <strong>Interstate certification:</strong> once your home state completes your reevaluation, other
              states should accept it on simple notification. I map which states to notify and the one-year
              window for reaffirmation under § 26.85.
            </li>
          </ul>
          <p className="tool-line">
            Some firms may need an accountant&rsquo;s assistance with personal net worth statements and supporting
            financial records. I do not provide accounting services.
          </p>
        </section>

        <section id="concerns" className="service-block">
          <h2>When a concern affects your business</h2>
          <p>
            When a certification decision, payment issue, or other program concern affects your business, I can
            help you organize the facts, understand the published procedures, and prepare questions and
            supporting materials for the appropriate agency or legal counsel. I can also help you organize the
            relevant facts and supporting documents and prepare and file a program-related complaint with the
            appropriate agency. The scope of assistance is agreed
            in advance and is subject to applicable professional and former-government employment restrictions.
            I do not provide legal advice or legal representation.
          </p>
        </section>

        <section className="section callout">
          <p>
            Please do not email personal financial statements, tax returns, or narrative drafts before we have
            spoken. I will set up a secure way to share documents once we agree on the work.
          </p>
        </section>

        <section className="section prose">
          <p>
            The <Link href="/projects">Personal Narrative Builder</Link> is an example of an AI-assisted
            interview that drafts a narrative for the owner to review. Rule text and DOT guidance are on the{" "}
            <Link href="/resources">Resources</Link> page.
          </p>
        </section>

        <CtaBand heading="Get your filing in order" />
      </div>
    </div>
  );
}
