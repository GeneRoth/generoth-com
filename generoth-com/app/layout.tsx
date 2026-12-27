import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import LeadTracking from "@/components/LeadTracking";
import { ORGANIZATION_LD } from "@/lib/seo";
import { DEFAULT_DESCRIPTION, LEGAL_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Self-hosted via next/font (no render-blocking request to Google Fonts).
const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], display: "swap", variable: "--font-serif" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

// Site-wide defaults. Every page overrides title, description, canonical, and
// Open Graph fields through pageMetadata() in lib/seo.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Gene Roth Advisory", template: "%s | Gene Roth Advisory" },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: "Gene Roth", url: `${SITE_URL}/about` }],
  creator: LEGAL_NAME,
  publisher: LEGAL_NAME,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  alternates: {
    types: { "application/rss+xml": [{ url: "/feed.xml", title: "Gene Roth Advisory Insights" }] },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd nodes={[ORGANIZATION_LD]} />
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <LeadTracking />
        <Analytics />
      </body>
    </html>
  );
}
