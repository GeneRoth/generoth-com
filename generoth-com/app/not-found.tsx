import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Gene Roth Advisory" },
  robots: { index: false },
};

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <div className="page">
      <div className="shell">
        <div className="page-intro">
          <p className="eyebrow">Error 404</p>
          <h1>This page could not be found</h1>
          <p className="lead">The page may have moved. These links will get you back on track.</p>
        </div>
        <ul className="plain">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
