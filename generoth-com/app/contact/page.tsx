import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { EMAIL, LINKEDIN_URL } from "@/lib/site";

const PATH = "/contact";

export const metadata = pageMetadata({
  title: "Contact | Gene Roth Advisory",
  description:
    "Email Gene Roth Advisory. Based in Atlanta, working with airports, transit agencies, state DOTs, firms, and associations nationwide.",
  path: PATH,
});

export default function ContactPage() {
  return (
    <div className="page">
      <JsonLd nodes={[breadcrumbLd([{ name: "Contact", path: PATH }])]} />
      <div className="shell">
        <PageIntro
          eyebrow="Contact"
          title="Contact"
          lead={<p>Based in Atlanta. Working with airports, transit agencies, and firms nationwide.</p>}
        />
        <ul className="contact-list">
          <li>
            <span className="label">Email</span>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>
            <span className="label">LinkedIn</span>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener">
              linkedin.com/in/generoth
            </a>
          </li>
        </ul>
        {/* <!-- REVIEW --> privacy note drafted */}
        <div className="callout" style={{ marginTop: "2rem" }}>
          <p>
            A short email describing your situation is enough to start. Please do not send personal
            financial statements, tax returns, or narrative drafts before we have spoken; I will set up a secure
            way to share documents once we agree on the work.
          </p>
        </div>
      </div>
    </div>
  );
}
