import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, LEGAL_NAME, ORG_ID, PERSON_ID, EMAIL, LINKEDIN_URL } from "./site";

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Gene Roth Advisory: practical guidance on civil rights programs and operations",
};

type PageMetaInput = {
  // Full <title> text, used exactly as given (no template suffix).
  title: string;
  // Open Graph / Twitter title, when it should differ from the <title> tag.
  socialTitle?: string;
  description: string;
  path: string;
  article?: { publishedTime: string; modifiedTime?: string };
};

export function pageMetadata({ title, socialTitle, description, path, article }: PageMetaInput): Metadata {
  const isHome = path === "/";
  const url = `${SITE_URL}${path}`;
  return {
    title: { absolute: title },
    description,
    // Next strips the root trailing slash from these fields, which would leave
    // the home canonical mismatched against the sitemap. The home page emits
    // its canonical and og:url itself (see app/page.tsx).
    ...(isHome ? {} : { alternates: { canonical: url } }),
    openGraph: {
      title: socialTitle ?? title,
      description,
      ...(isHome ? {} : { url }),
      siteName: LEGAL_NAME,
      locale: "en_US",
      images: [OG_IMAGE],
      ...(article
        ? {
            type: "article",
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime ?? article.publishedTime,
            authors: [`${SITE_URL}/about`],
          }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle ?? title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export const ORGANIZATION_LD = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: LEGAL_NAME,
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
  email: EMAIL,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  image: `${SITE_URL}/opengraph-image`,
  founder: { "@id": PERSON_ID },
  areaServed: "United States",
  address: { "@type": "PostalAddress", addressRegion: "GA", addressCountry: "US" },
  knowsAbout: [
    "DBE certification",
    "ACDBE certification",
    "49 CFR Part 26",
    "49 CFR Part 23",
    "DBE program plans",
    "DBE and ACDBE goal setting",
    "Airport concessions",
    "Title VI compliance",
    "Limited English proficiency (LEP) plans",
    "ADA / Section 504 accessibility",
    "ADA transition plans",
    "Federal civil rights compliance",
  ],
  sameAs: [LINKEDIN_URL],
};

export const PERSON_LD = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Gene Roth",
  url: `${SITE_URL}/about`,
  jobTitle: "Principal",
  worksFor: { "@id": ORG_ID },
  description:
    "Former FAA Director of National External Operations, Policy & Compliance Programs.",
  // Positive facts only; entity extraction does not reliably parse negation.
  disambiguatingDescription:
    "Based in Atlanta, Georgia. Principal of Gene Roth Advisory, LLC, and former FAA Director of National External Operations, Policy & Compliance Programs.",
  sameAs: [LINKEDIN_URL],
};

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}
