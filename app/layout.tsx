import type { Metadata, Viewport } from "next";
import { Manrope, Urbanist } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
import { Clarity } from "@/components/tracking/Clarity";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/tracking/GoogleTagManager";
import JsonLd from "@/components/ui/JsonLd";
import { SHARE_IMAGE, getPage } from "@/lib/seo/pages";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

// Brandbook: Urbanist (display — Regular/Medium/Bold; SemiBold for the compact home headings) + Manrope (text — Regular/Medium/SemiBold).
const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const home = getPage("/");

/** Ownership tokens carried over at launch (Search Console, Bing, Meta).
 *  The live WordPress shows none in its HTML, so the properties are verified
 *  another way (DNS or Site Kit): set these only if that changes. */
const env = (v: string | undefined) => (v ?? "").trim() || undefined;
const verification: Metadata["verification"] = {
  google: env(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
  other: {
    ...(env(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION) && { "msvalidate.01": env(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION)! }),
    ...(env(process.env.NEXT_PUBLIC_FACEBOOK_DOMAIN_VERIFICATION) && {
      "facebook-domain-verification": env(process.env.NEXT_PUBLIC_FACEBOOK_DOMAIN_VERIFICATION)!,
    }),
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: home.title, template: "%s" },
  description: home.description,
  applicationName: siteConfig.name,
  openGraph: {
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE.url] },
  verification,
};

export const viewport: Viewport = {
  themeColor: "#15120F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" data-scroll-behavior="smooth" className={`${urbanist.variable} ${manrope.variable}`}>
      <body>
        {/* Tracking: each renders nothing without its env var (components/tracking/config.ts). */}
        <GoogleTagManagerNoScript />
        <GoogleTagManager />
        <Clarity />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
