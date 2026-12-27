import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import CtaBand from "@/components/CtaBand";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const PATH = "/projects";

export const metadata = pageMetadata({
  title: "Projects | Gene Roth Advisory",
  description:
    "Compliance tools, transportation data dashboards, and technical work, each labeled by type, data source, and what it does today.",
  path: PATH,
});

type Project = {
  title: string;
  href: string;
  kind: string; // demonstration, prototype, working application, case study
  data: string; // live, historical, synthetic, or none
  text: string;
};

// <!-- REVIEW --> all eight projects, re-checked against the live sites on
// 2026-10-19. Labels describe what each one does today.
const GROUPS: { heading: string; intro: string; projects: Project[] }[] = [
  {
    heading: "Compliance tools",
    intro: "Examples of how a repetitive compliance task can be turned into something staff or a firm owner can run.",
    projects: [
      {
        title: "DBE/ACDBE Personal Narrative Builder",
        href: "https://dbe-narrative-builder.netlify.app",
        kind: "Working tool (prototype)",
        data: "The owner's own answers",
        text: "An AI-assisted interview that asks a firm owner about their experiences, topic by topic, and drafts a Personal Narrative from the answers as the conversation goes. The draft is a starting point: the owner reviews and corrects every statement, and the narrative remains the owner's own. It does not assess or decide eligibility; certifiers make that determination. Built during the interim final rule, so its prompts should be checked against the final rule before real use.",
      },
      {
        title: "DBE/ACDBE Reevaluation Dashboard",
        href: "https://splendid-beignet-93e302.netlify.app",
        kind: "Demonstration",
        data: "Sample data (invented)",
        text: "Shows how a national or statewide reevaluation caseload could be tracked by jurisdiction, with a map, filters, and a detail view. Every figure is invented for the demonstration and does not reflect any UCP's actual progress. Its wording follows the September 2026 final rule.",
      },
    ],
  },
  {
    heading: "Transportation data and analysis",
    intro: "Dashboards and analyses built from public transportation data. Each is independent work and is not affiliated with or endorsed by the agencies or carriers whose data it uses.",
    projects: [
      {
        title: "U.S. Airport Operational Performance",
        href: "https://zippy-bavarois-98956a.netlify.app",
        kind: "Working tool",
        data: "Historical, calendar year 2024",
        text: "On-time performance for 140 large, medium, and small hub airports, built from about 7 million Bureau of Transportation Statistics flight records and FAA enplanement data. Compares delay rates by airport, hub size, and cause.",
      },
      {
        title: "Airline Passenger Experience Intelligence",
        href: "https://beautiful-pasca-3ed075.netlify.app",
        kind: "Case study",
        data: "Historical, 2022 to 2024",
        text: "A business intelligence case study of consumer complaints, mishandled baggage, denied boardings, and on-time performance for nine major U.S. airlines, using DOT Air Travel Consumer Report and BTS data, with Power BI, Tableau, and Python views and a statistical anomaly check.",
      },
      {
        title: "MARTA Transit Intelligence",
        href: "https://marta-p7.netlify.app",
        kind: "Working tool",
        data: "Live public transit feeds",
        text: "A live map of MARTA buses and trains on the NextGen bus network, refreshed every 30 seconds from MARTA's public real-time feeds, with a paratransit coverage view showing how the ADA service area follows the fixed-route network. Independent of MARTA.",
      },
    ],
  },
  {
    heading: "Other technical work",
    intro: "Projects outside compliance that show the range of what can be built.",
    projects: [
      {
        title: "Environmental Intelligence Platform",
        href: "https://enviro-intelligence-platform.netlify.app",
        kind: "Working tool (prototype)",
        data: "Live public weather, air quality, and news data",
        text: "Compares up to five cities on weather, air quality, and news sentiment pulled from public sources in real time, and can generate an AI-written briefing comparing them. It does not make compliance or health determinations.",
      },
      {
        title: "GPU Path Tracer",
        href: "https://lovely-pithivier-a966bf.netlify.app/raytracer.html",
        kind: "Technical demonstration",
        data: "None",
        text: "A physically based renderer written from scratch in WebGL shader code that runs in the browser on your graphics card. It demonstrates low-level programming rather than any compliance use.",
      },
    ],
  },
];

export default function ProjectsPage() {
  return (
    <div className="page">
      <JsonLd nodes={[breadcrumbLd([{ name: "Projects", path: PATH }])]} />
      <div className="shell">
        <PageIntro
          eyebrow="Projects"
          title="Projects"
          lead={
            <>
              <p>
                These projects show what can be built when compliance and transportation work is treated as a
                system. None is a client deliverable. Each one is labeled with what it is and what data it uses.
              </p>
            </>
          }
        />
        {/* <!-- REVIEW --> label key and limits statement */}
        <section className="callout" aria-label="How projects are labeled">
          <ul className="plain">
            <li>
              <strong>Working tool:</strong> runs today on real or live public data. A prototype is usable but
              not a finished product.
            </li>
            <li>
              <strong>Demonstration:</strong> shows how something could work. Sample data is invented and does
              not describe any real program.
            </li>
            <li>
              <strong>Case study:</strong> an analysis of past, published data.
            </li>
          </ul>
          <p>
            None of these tools makes eligibility, certification, or compliance decisions, and none guarantees
            compliance. Those decisions rest with the responsible agency.
          </p>
        </section>

        {GROUPS.map((g) => (
          <section key={g.heading} className="service-group" aria-label={g.heading}>
            <h2>{g.heading}</h2>
            <p className="group-note">{g.intro}</p>
            <div className="card-grid">
              {g.projects.map((p) => (
                <div key={p.href} className="card">
                  <h3>{p.title}</h3>
                  <dl className="project-facts">
                    <div>
                      <dt>Type</dt>
                      <dd>{p.kind}</dd>
                    </div>
                    <div>
                      <dt>Data</dt>
                      <dd>{p.data}</dd>
                    </div>
                  </dl>
                  <p>{p.text}</p>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener"
                    className="card-link"
                    aria-label={`Open ${p.title} (opens in a new tab)`}
                  >
                    Open project
                  </a>
                </div>
              ))}
            </div>
          </section>
        ))}
        <CtaBand
          heading="Have a task that should be routine?"
          text="If your office repeats the same compliance work every cycle, it can probably be turned into a tool your staff owns."
        />
      </div>
    </div>
  );
}
