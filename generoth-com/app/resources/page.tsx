import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const PATH = "/resources";

export const metadata = pageMetadata({
  title: "Resources | Gene Roth Advisory",
  description:
    "Reference links for DBE/ACDBE, Title VI, and ADA/504 programs: the final DBE rule, DOT guidance, FTA Circular 4702.1B, and 49 CFR on eCFR.",
  path: PATH,
});

// <!-- REVIEW --> link descriptions drafted from the brief
const LINKS = [
  {
    label: "Final rule, 91 FR 60885 (September 25, 2026)",
    href: "https://www.federalregister.gov/d/2026-19688",
    note: "USDOT's final DBE/ACDBE rule, effective on publication.",
  },
  {
    label: "Interim final rule, 90 FR 47969 (October 3, 2025)",
    href: "https://www.federalregister.gov/d/2025-19460",
    note: "The IFR that eliminated presumptions of disadvantage and required reevaluation.",
  },
  {
    label: "USDOT DBE IFR FAQs (updated December 1, 2025)",
    href: "https://www.transportation.gov/mission/civil-rights/disadvantaged-business-enterprise/dbe-ifr-faqs-updated-12-1-2025",
    note: "Predates the final rule. Where the two differ, the final rule controls.",
  },
  {
    label: "USDOT DBE Final Rule FAQs (September 28, 2026)",
    href: "https://www.transportation.gov/mission/civil-rights/disadvantaged-business-enterprise/dbe-final-rule-faqs-09-28-2026",
    note: "DOT's questions and answers on the September 2026 final rule.",
  },
  {
    label: "USDOT UCP reevaluation status",
    href: "https://www.transportation.gov/UCPstatus",
    note: "DOT's page tracking UCP reevaluation progress.",
  },
  {
    label: "49 CFR Part 23 (ACDBE) on eCFR",
    href: "https://www.ecfr.gov/current/title-49/subtitle-A/part-23",
    note: "Participation of disadvantaged business enterprise in airport concessions.",
  },
  {
    label: "49 CFR Part 26 (DBE) on eCFR",
    href: "https://www.ecfr.gov/current/title-49/subtitle-A/part-26",
    note: "Participation by disadvantaged business enterprises in DOT financial assistance programs.",
  },
  {
    label: "49 CFR Part 21 (Title VI) on eCFR",
    href: "https://www.ecfr.gov/current/title-49/subtitle-A/part-21",
    note: "DOT's Title VI regulations: nondiscrimination in federally assisted programs.",
  },
  {
    label: "FTA Circular 4702.1B, Title VI Requirements and Guidelines",
    href: "https://www.transit.dot.gov/regulations-and-guidance/fta-circulars/title-vi-requirements-and-guidelines-federal-transit",
    note: "Title VI program requirements for FTA recipients.",
  },
  {
    label: "49 CFR Part 27 (Section 504) on eCFR",
    href: "https://www.ecfr.gov/current/title-49/subtitle-A/part-27",
    note: "Nondiscrimination on the basis of disability in DOT-assisted programs.",
  },
  {
    label: "49 CFR Part 37 (ADA transportation services) on eCFR",
    href: "https://www.ecfr.gov/current/title-49/subtitle-A/part-37",
    note: "Transportation services for individuals with disabilities.",
  },
  {
    label: "49 CFR Part 38 (ADA vehicle specifications) on eCFR",
    href: "https://www.ecfr.gov/current/title-49/subtitle-A/part-38",
    note: "Accessibility specifications for transportation vehicles.",
  },
];

export default function ResourcesPage() {
  return (
    <div className="page">
      <JsonLd nodes={[breadcrumbLd([{ name: "Resources", path: PATH }])]} />
      <div className="shell">
        <PageIntro
          eyebrow="Resources"
          title="Resources"
          lead={<p>Primary sources for DBE/ACDBE, Title VI, and ADA/504 program work.</p>}
        />

        <section className="section">
          <h2>Reference links</h2>
          <ul className="resource-list">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener">
                  {l.label}
                </a>
                <p>{l.note}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Downloads: add a "Downloads" section here when checklists or worksheets are ready to post. */}
      </div>
    </div>
  );
}
