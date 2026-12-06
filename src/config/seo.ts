import { business } from "@/config/business";
import { images } from "@/config/images";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

if (!rawSiteUrl && process.env.NODE_ENV === "production") {
  console.warn(
    "[seo] NEXT_PUBLIC_SITE_URL is not set — canonical URLs, sitemap and Open Graph tags will point at http://localhost:3000. Set it before going live.",
  );
}

export const siteUrl = rawSiteUrl || "http://localhost:3000";

export const seo = {
  siteName: business.name,
  locale: "en_IN",
  titleTemplate: `%s | ${business.name}`,
  defaultTitle: `Event Planner in Najafgarh, Delhi | ${business.name}`,
  defaultDescription:
    "Looking for an event planner in Najafgarh? Discover The Royal Event Empire for wedding planning, event decoration, birthdays and beautiful celebrations in Delhi.",
  defaultImage: images.mandapFloralChandeliers,
  keywords: [
    "event planner in Najafgarh",
    "best event planner in Najafgarh",
    "wedding planner in Najafgarh",
    "event management company in Najafgarh",
    "event organiser in Najafgarh",
    "event planner near me",
    "wedding planner near me",
    "event planner in Dwarka Delhi",
    "wedding planner in West Delhi",
  ],
};

export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
