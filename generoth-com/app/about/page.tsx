import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import CtaBand from "@/components/CtaBand";
import { breadcrumbLd, pageMetadata, PERSON_LD } from "@/lib/seo";

const PATH = "/about";

export const metadata = pageMetadata({
  title: "About Gene Roth | Gene Roth Advisory",
  description:
    "Gene Roth led national civil rights compliance programs at the FAA Office of Civil Rights and now advises on DBE/ACDBE, Title VI, and ADA/504.",
  path: PATH,
});

export default function AboutPage() {
  return (
    <div className="page">
      <JsonLd nodes={[PERSON_LD, breadcrumbLd([{ name: "About", path: PATH }])]} />
      <div className="shell">
        <PageIntro eyebrow="About" title="About Gene Roth" />

        {/* <!-- REVIEW --> bio drafted from the brief */}
        <div className="prose about-body">
          <Image src="/gene-roth.jpg" alt="Gene Roth" width={720} height={900} className="about-photo" />
          <p>
            Gene Roth is the principal of Gene Roth Advisory, LLC, an Atlanta-based practice that advises
            airports, transit agencies, state DOTs, UCP partners, and DBE/ACDBE firms on civil rights program
            requirements and administration, including DBE and ACDBE programs, Title VI, and ADA/Section 504
            compliance. The work covers program plans, goal setting, certification and
            reevaluation, concessions, Title VI and accessibility programs, and compliance reviews, and it is
            built to leave each client with a program its own staff can run.
          </p>
          <p>
            From January 2011 to September 2025, Gene served at the Federal Aviation Administration. He was
            National Team Lead for Airport DBE/ACDBE Compliance from 2011 to 2020, overseeing how airport
            sponsors across the country ran their DBE and ACDBE programs. From November 2020 to September 2025
            he was Director of National External Operations, Policy &amp; Compliance Programs in the FAA Office
            of Civil Rights. Gene Roth Advisory is independent of the FAA and USDOT and does not speak for either agency.
          </p>
          <p>
            Before the FAA, Gene was Executive Director of the Airport Minority Advisory Council from 2007 to
            2010. From 1994 to 2007 he was with Enterprise Rent-A-Car, finishing as Director of Corporate
            Purchasing and Supplier Diversity. Enterprise operated at airports, where it used ACDBEs in its
            supply chain to meet airport goals. Earlier, he was Director of Rooms at Omni Hotels (1992 to 1994) and Guest Services Manager at
            Marriott International (1986 to 1992).
          </p>
          <p>
            Gene holds an MBA and a BBA (magna cum laude) from American Intercontinental University, and a
            certificate in diversity, equity, and inclusion from Cornell. He is an ACI-NA Associate Member and
            a member of the ACI-NA Business Diversity Committee, and was honored by an ACI-NA resolution
            recognizing his FAA service. The <Link href="/projects">tools on this site</Link> show what can be
            built when compliance work is treated as a system rather than a series of one-time projects.
          </p>
        </div>

        <CtaBand />
      </div>
    </div>
  );
}
