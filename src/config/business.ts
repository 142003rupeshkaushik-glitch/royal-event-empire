/**
 * ---------------------------------------------------------------------------
 * BUSINESS CONFIGURATION — single source of truth for verified business facts.
 * ---------------------------------------------------------------------------
 * Only information supplied by the business is filled in. Anything that has
 * not been confirmed is left as `null` / empty and is NOT rendered (or is
 * rendered as an obvious placeholder while NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS
 * is "true"). Never add invented facts, numbers, awards or reviews here.
 */

export const business = {
  name: "The Royal Event Empire",
  shortName: "Royal Event Empire",
  wordmark: { top: "The Royal", bottom: "Event Empire" },
  category: "Wedding Planner | Event Planner | Event Management Company",
  tagline: "Celebrations, beautifully curated",
  description:
    "The Royal Event Empire is an event planning and wedding planning company based in Najafgarh, New Delhi, welcoming enquiries for weddings, family functions and celebrations across Najafgarh, Dwarka and West Delhi.",

  phone: {
    display: "+91 87912 13201",
    e164: "+918791213201",
    href: "tel:+918791213201",
  },
  whatsapp: {
    /** International format without "+" — required by wa.me links. */
    number: "918791213201",
    defaultMessage:
      "Hello The Royal Event Empire! I would like to enquire about planning an event. Please share more details.",
  },
  /** Public email address — not yet confirmed by the business. */
  email: null as string | null,

  address: {
    street: "Najafgarh Rd, Deenpur, Munirka Kunj",
    locality: "Najafgarh",
    city: "New Delhi",
    region: "Delhi",
    postalCode: "110043",
    country: "India",
    countryCode: "IN",
    lines: ["Najafgarh Rd, Deenpur, Munirka Kunj,", "Najafgarh, New Delhi, Delhi 110043, India."],
    singleLine: "Najafgarh Rd, Deenpur, Munirka Kunj, Najafgarh, New Delhi, Delhi 110043, India",
  },
  geo: { latitude: 28.590288, longitude: 76.993522 },

  hours: {
    display: "Every day, 8:00 AM – 11:00 PM",
    short: "Open daily · 8 AM – 11 PM",
    schema: "Mo-Su 08:00-23:00",
    opens: "08:00",
    closes: "23:00",
  },

  serviceAreas: {
    primary: "Najafgarh, New Delhi",
    secondary: ["Dwarka", "West Delhi", "South West Delhi", "Delhi"],
  },

  /**
   * Google Business Profile rating as reported by the business (5.0 from 15
   * reviews). It is hidden until someone confirms the figure on the live
   * Google profile, records the date checked, and adds the profile URL.
   * It is never added to structured data (self-serving review markup).
   */
  googleRating: {
    value: 5.0,
    count: 15,
    verified: false,
    verifiedOn: null as string | null, // e.g. "2026-12-06"
    profileUrl: null as string | null,
  },

  /** Direct "write a review" link from Google Business Profile. Add once verified. */
  googleReviewUrl: null as string | null,

  /** Social profiles — add real URLs only. Empty values are not linked anywhere. */
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
  },

  /** Owner-supplied story content (About page). Leave null until provided. */
  story: {
    ownerName: null as string | null,
    founded: null as string | null,
    ownerStory: null as string | null,
    history: null as string | null,
  },

  foundingCopyrightYear: 2026,
} as const;

export const maps = {
  /** Interactive embed (no API key required). Replace with an official
   *  "Share → Embed a map" URL from the Google Business Profile if preferred. */
  embedUrl: `https://maps.google.com/maps?q=${business.geo.latitude},${business.geo.longitude}&z=16&output=embed`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${business.geo.latitude},${business.geo.longitude}`,
  placeSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${business.name} Najafgarh New Delhi`,
  )}`,
};

/** Where "Share Your Experience" points: the verified review link, or the Maps listing search. */
export const reviewLink = business.googleReviewUrl ?? maps.placeSearchUrl;

export const showContentPlaceholders =
  process.env.NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS !== "false";
