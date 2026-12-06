import { business } from "@/config/business";
import { absoluteUrl, siteUrl } from "@/config/seo";
import { images } from "@/config/images";
import { orderedServices, serviceHref } from "@/config/services";

/** Renders JSON-LD safely (escapes "<" to prevent script injection). */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * LocalBusiness structured data — verified facts only.
 * schema.org has no "EventPlanner"/"WeddingPlanner" type, so the generic
 * LocalBusiness type is used. No ratings, reviews, prices or social profiles
 * are included (none are verified; self-serving review markup is not allowed).
 */
export function localBusinessSchema() {
  const sameAs = [business.social.instagram, business.social.facebook].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: business.name,
    description: business.description,
    url: siteUrl,
    telephone: business.phone.e164,
    image: absoluteUrl(images.mandapFloralChandeliers.src.src),
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: business.hours.opens,
        closes: business.hours.closes,
      },
    ],
    areaServed: [business.address.locality, ...business.serviceAreas.secondary].map((name) => ({
      "@type": "Place",
      name,
    })),
    hasMap: `https://www.google.com/maps?q=${business.geo.latitude},${business.geo.longitude}`,
    knowsAbout: orderedServices.map((s) => s.name),
    ...(business.email ? { email: business.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: business.name,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteUrl}/#business` },
  };
}

export function serviceSchema(slug: string) {
  const s = orderedServices.find((x) => x.slug === slug)!;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.seo.description,
    url: absoluteUrl(serviceHref(s.slug)),
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: [business.address.locality, ...business.serviceAreas.secondary].map((name) => ({ "@type": "Place", name })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
