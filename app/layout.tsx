import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { AnalyticsListener } from "@/components/AnalyticsListener";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
  DESCRIPTION,
  CONTACT_EMAIL,
  LINKEDIN_URL,
} from "@/lib/constants";
import { DEFAULT_SHARE_IMAGE } from "@/lib/metadata";
import { getTalentIntakeConfig } from "@/lib/talent-network";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#15161A",
};

// Organization schema for search engines. Deliberately carries no pricing
// (offers/priceRange), see the internal pricing-confidentiality direction
// elsewhere in this codebase (lib/internal-pricing.ts) — that applies to
// structured data exactly as much as visible copy.
const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  alternateName: SITE_SHORT_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  image: `${SITE_URL}${DEFAULT_SHARE_IMAGE.url}`,
  description: DESCRIPTION,
  email: CONTACT_EMAIL,
  areaServed: "US",
  founder: [
    { "@type": "Person", name: "Derek Johnson", jobTitle: "Co-Founder & Chief Executive Officer" },
    { "@type": "Person", name: "Simone King", jobTitle: "Co-Founder & Chief Operating Officer" },
  ],
  ...(LINKEDIN_URL ? { sameAs: [LINKEDIN_URL] } : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Fractional Recruiting for Growing Teams | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    "fractional recruiting",
    "fractional recruiter",
    "healthcare recruiting",
    "SaaS recruiting",
    "startup recruiting",
    "fractional talent acquisition",
    "healthcare startup recruiting",
    "SaaS startup recruiting",
    "recruiting consulting",
    "ATS optimization",
    "recruiting process optimization",
    "hiring strategy",
    "talent sourcing",
    "JGR Talent",
  ],
  authors: [{ name: SITE_NAME }],
  alternates: {
    canonical: "/",
  },
  appleWebApp: {
    title: SITE_NAME,
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `Fractional Recruiting for Growing Teams | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [DEFAULT_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Fractional Recruiting for Growing Teams | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [DEFAULT_SHARE_IMAGE.url],
  },
  verification: {
    other: { "msvalidate.01": "DCBD8DB3828BEE8C4B60970787EC8FAE" },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <a href="#main-content" className="sr-only-focusable">
          Skip to main content
        </a>
        <Navbar showTalentNetwork={Boolean(getTalentIntakeConfig())} />
        <main id="main-content">{children}</main>
        <Footer />
        <AnalyticsListener />
        <Analytics />
      </body>
    </html>
  );
}
