// Single source for site-wide identity, navigation, and contact details.

export const SITE_URL = "https://generoth.com";
export const SITE_NAME = "Gene Roth Advisory";
export const LEGAL_NAME = "Gene Roth Advisory, LLC";
export const EMAIL = "gene@generoth.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/generoth/";

// Google Analytics 4 runs only on the live site. Hostnames are matched exactly,
// so localhost, local IP addresses, and *.vercel.app preview deployments never
// load the script or send events. generoth.com serves the site; Vercel
// redirects www.generoth.com to it (verified 2026-10-22), and www is listed so
// tracking survives if that redirect ever changes.
export const GA_MEASUREMENT_ID = "G-E8ZPZ0VT2T";
export const PRODUCTION_HOSTNAMES: readonly string[] = ["generoth.com", "www.generoth.com"];

export function isProductionHost(hostname: string): boolean {
  return PRODUCTION_HOSTNAMES.includes(hostname.toLowerCase());
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#gene`;

export const DEFAULT_DESCRIPTION =
  "Civil rights program and operations advisory for public agencies, DBE/ACDBE firms, businesses, and associations.";

// Service pages an article can point readers to in its closing "related
// services" note. Keys are used in article front matter (`services:`).
export const SERVICE_PAGES = {
  "public-agencies": {
    label: "DBE and ACDBE advisory for public agencies",
    href: "/public-agencies",
    blurb: "program plans, goals, and reevaluation for airports, transit agencies, and state DOTs",
  },
  "dbe-firms": {
    label: "Support for DBE/ACDBE firms",
    href: "/dbe-firms",
    blurb: "Personal Narratives, certification and interstate questions, and help when a program concern affects your business",
  },
  "title-vi-ada": {
    label: "Title VI and ADA/504 compliance",
    href: "/title-vi-ada",
    blurb: "Title VI and ADA/504 programs for airports, transit agencies, state DOTs, and local public agencies",
  },
  associations: {
    label: "Association support and training",
    href: "/associations",
    blurb: "member education, webinars, guidance, and facilitation",
  },
  "operations-support": {
    label: "Operations support",
    href: "/operations-support",
    blurb: "operational priorities, coordination, processes, and follow-through, with business development",
  },
} as const;

export type ServiceKey = keyof typeof SERVICE_PAGES;

// Header, first row: the practice areas, each with its own page.
export const PRIMARY_NAV = [
  { label: "Public Agencies", href: "/public-agencies" },
  { label: "DBE/ACDBE Firms", href: "/dbe-firms" },
  { label: "Title VI & ADA", href: "/title-vi-ada" },
  { label: "Associations", href: "/associations" },
  { label: "Operations Support", href: "/operations-support" },
];

// Header, second row: the rest of the site.
export const SECONDARY_NAV = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
  { label: "Insights", href: "/insights" },
];

// Every static route, used by the sitemap.
export const STATIC_ROUTES = [
  "/",
  "/public-agencies",
  "/dbe-firms",
  "/title-vi-ada",
  "/associations",
  "/operations-support",
  "/services",
  "/projects",
  "/insights",
  "/resources",
  "/about",
  "/contact",
];
