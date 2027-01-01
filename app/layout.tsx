import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { AnalyticsListener } from "@/components/AnalyticsListener";
import { ApolloRouteTracker } from "@/components/ApolloRouteTracker";
import { AttributionTracker } from "@/components/AttributionTracker";
import { ConsentTrackers } from "@/components/ConsentTrackers";
import { PrivacyConsent } from "@/components/PrivacyConsent";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ANNOUNCEMENT_BOOT_SCRIPT } from "@/lib/announcement-bar";
import { SITE_NAME, SITE_URL, DESCRIPTION } from "@/lib/constants";
import { ORGANIZATION_JSON_LD } from "@/lib/organization-json";
import { DEFAULT_SHARE_IMAGE } from "@/lib/metadata";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#15161A",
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
    <html lang="en" className={plusJakarta.variable} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ORGANIZATION_JSON_LD }}
        />
        <script dangerouslySetInnerHTML={{ __html: ANNOUNCEMENT_BOOT_SCRIPT }} />
        <a href="#main-content" className="sr-only-focusable">
          Skip to main content
        </a>
        <AnnouncementBar />
        <Navbar />
        <ScrollProgress />
        <main id="main-content">{children}</main>
        <Footer />
        <Suspense fallback={null}>
          <AttributionTracker />
        </Suspense>
        <Suspense fallback={null}>
          <ApolloRouteTracker />
        </Suspense>
        <AnalyticsListener />
        <Analytics />
        <ConsentTrackers />
        <PrivacyConsent />
      </body>
    </html>
  );
}
