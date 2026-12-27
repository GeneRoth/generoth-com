import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageIndex from "@/components/PageIndex";
import PageIntro from "@/components/PageIntro";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const PATH = "/operations-support";

export const metadata = pageMetadata({
  title: "Operations Support | Gene Roth Advisory",
  description:
    "Operational priorities, coordination, processes, and follow-through for small firms, DBE/ACDBE firms, nonprofits, and associations.",
  path: PATH,
});

export default function OperationsSupportPage() {
  return (
    <div className="page">
      <JsonLd nodes={[breadcrumbLd([{ name: "Operations Support", path: PATH }])]} />
      <div className="shell">
        {/* <!-- REVIEW --> repositioned 2026-10-22 from Business Development to Operations Support */}
        <PageIntro
          eyebrow="Operations support"
          title="Operations support"
          lead={
            <p>
              Small firms, DBE/ACDBE firms, nonprofits, and associations often need senior operational help
              without a full-time hire. I help leadership set priorities, coordinate people and projects, fix the
              processes that slow the work down, and make sure the follow-through happens.
            </p>
          }
        />

        <PageIndex
          items={[
            { id: "priorities", label: "Priorities and follow-through" },
            { id: "coordination", label: "Coordination and projects" },
            { id: "processes", label: "Processes" },
            { id: "business-development", label: "Business development" },
            { id: "background", label: "Background" },
          ]}
        />

        <section id="priorities" className="service-block">
          <h2>Priorities and follow-through</h2>
          <p>
            Fractional chief of staff support: a part-time senior partner to the person running the organization,
            setting the agenda, tracking decisions and commitments, preparing for board and leadership meetings,
            and making sure the follow-through happens.
          </p>
        </section>

        <section id="coordination" className="service-block">
          <h2>Coordination and project management</h2>
          <p>
            Planning and running a defined project from scope and schedule to status reporting and close-out,
            whether it is a program launch, a certification push, an event, or a systems change.
          </p>
        </section>

        <section id="processes" className="service-block">
          <h2>Processes</h2>
          <p>
            A practical look at how the work gets done, where it stalls, and what process, role, or simple tool
            would fix it, followed by help putting the change in place.
          </p>
        </section>

        <section id="business-development" className="service-block">
          <h2>Business development</h2>
          <p>
            As a supporting service: finding the right opportunities in public contracting and airport
            concessions, building relationships with primes and agencies, preparing capability statements and
            other materials, and following up after conferences and outreach events so contacts turn into
            conversations.
          </p>
        </section>

        <section id="background" className="service-block">
          <h2>Background</h2>
          <p>
            I ran hotel operations as Guest Services Manager at Marriott International and Director of Rooms at
            Omni Hotels from 1986 to 1994. From 1994 to 2007 I was at Enterprise Rent-A-Car, finishing as
            Director of Corporate Purchasing and Supplier Diversity, and from 2007 to 2010 I ran the Airport
            Minority Advisory Council as its Executive Director. I have been the buyer, the association
            executive, and the operator, which is the view a growing firm or organization needs. See{" "}
            <Link href="/about">About</Link>.
          </p>
        </section>

        <section className="section callout">
          <p>
            For DBE/ACDBE firms, this pairs with{" "}
            <Link href="/dbe-firms">certification and narrative support</Link>. For associations, see{" "}
            <Link href="/associations">association support and training</Link>.
          </p>
        </section>

        <CtaBand heading="Tell me what needs to move" />
      </div>
    </div>
  );
}
