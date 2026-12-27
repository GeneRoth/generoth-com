import Link from "next/link";
import { EMAIL, FOOTER_LINKS, LEGAL_NAME, LINKEDIN_URL, SITE_NAME } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-id">
          <p className="footer-name">{SITE_NAME}</p>
          <p>{LEGAL_NAME}</p>
          <p className="footer-cred">ACI-NA Associate Member</p>
        </div>
        <nav aria-label="Footer" className="footer-nav">
          <ul>
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <ul>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener">
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="shell footer-legal">
        {/* <!-- REVIEW --> non-affiliation and legal-advice line */}
        <p>
          {LEGAL_NAME} is an independent firm and is not affiliated with or endorsed by the FAA, USDOT, or any
          other agency. Nothing on this site is legal advice.
        </p>
        <p>&copy; {new Date().getFullYear()} {LEGAL_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
}
