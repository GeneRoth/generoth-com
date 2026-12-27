import Link from "next/link";
import Image from "next/image";
import MobileNav from "@/components/MobileNav";
import { PRIMARY_NAV, SECONDARY_NAV } from "@/lib/site";

// Server-rendered header with two rows: practice areas, then the rest of the
// site. The phone menu (MobileNav) is a small client component built on a
// native <details> element.
export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label="Gene Roth Advisory home">
          <Image
            src="/brand/logo-header-color.svg"
            alt="Gene Roth Advisory"
            width={310}
            height={58}
            priority
            className="brand-logo"
          />
        </Link>
        <nav aria-label="Main" className="nav-desktop">
          <ul className="nav-secondary">
            {SECONDARY_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <ul className="nav-primary">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
