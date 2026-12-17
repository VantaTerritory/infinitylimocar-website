import { siteConfig } from "@/lib/site-config";

export const BUSINESS_ID = `${siteConfig.url}/#organization`;

export const WEBSITE_ID = `${siteConfig.url}/#website`;

/** Main areas from the Strategic Intake (3.2). Not the only ones served:
 *  long-distance and nationwide trips go through affiliates. */
const AREAS_SERVED = [
  { "@type": "City", name: "Washington, DC" },
  { "@type": "State", name: "Virginia" },
  { "@type": "State", name: "Maryland" },
];

/** Site-wide entity, emitted once by the root layout. Facts come from
 *  lib/site-config.ts (Intake 1.2). Ported from the live WordPress: name,
 *  logo and the same social profiles in `sameAs`; its contact email there
 *  (a third-party address) is replaced by the real one. No aggregateRating:
 *  self-served review stars are not eligible and the review count changes. */
export function organizationJsonLd() {
  const { address, social, reviews, phone, tollFree } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "LimousineService",
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/brand/logo-light.png`,
    image: `${siteConfig.url}/images/og/infinity-limo-car-fleet-washington-dc.jpg`,
    telephone: phone.tel,
    email: siteConfig.email,
    foundingDate: "2013",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    contactPoint: [
      { "@type": "ContactPoint", contactType: "reservations", telephone: phone.tel, email: siteConfig.email, areaServed: "US" },
      { "@type": "ContactPoint", contactType: "customer service", telephone: tollFree.tel, contactOption: "TollFree", areaServed: "US" },
    ],
    areaServed: AREAS_SERVED,
    sameAs: [social.facebook, social.instagram, social.x, social.pinterest, social.youtube, social.tiktok, reviews.google, reviews.yelp, reviews.tripadvisor].filter(Boolean),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "en-US",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}
