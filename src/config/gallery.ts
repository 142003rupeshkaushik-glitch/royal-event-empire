import { images, type SiteImage } from "@/config/images";

export const galleryCategories = [
  "Weddings",
  "Haldi",
  "Mehendi",
  "Engagement",
  "Reception",
  "Birthdays",
  "Corporate Events",
] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

/** Layout hint for the editorial grid: tall = 1x2, wide = 2x1, square = 1x1. */
export type GallerySpan = "tall" | "wide" | "square";

export type GalleryItem = {
  id: string;
  image: SiteImage;
  category: GalleryCategory;
  caption: string;
  span: GallerySpan;
  featured?: boolean;
};

export const galleryItems: GalleryItem[] = [
  { id: "bridal-entry", image: images.bridalEntrySparklers, category: "Weddings", caption: "Bridal entry between sparklers", span: "tall", featured: true },
  { id: "birthday-garden", image: images.birthdayGardenLights, category: "Birthdays", caption: "Black & white garden birthday", span: "tall", featured: true },
  { id: "mandap-chandeliers", image: images.mandapFloralChandeliers, category: "Weddings", caption: "Floral mandap with chandeliers", span: "wide", featured: true },
  { id: "haldi-petals", image: images.haldiPetalShower, category: "Haldi", caption: "A shower of haldi petals", span: "tall", featured: true },
  { id: "mehendi-backdrop", image: images.mehendiBackdrop, category: "Mehendi", caption: "Festive mehendi backdrop", span: "tall", featured: true },
  { id: "ring-closeup", image: images.ringCeremonyCloseup, category: "Engagement", caption: "The ring exchange", span: "square", featured: true },
  { id: "reception-florals", image: images.receptionVenueFlorals, category: "Reception", caption: "Reception florals & crystal light", span: "wide", featured: true },
  { id: "birthday-arch", image: images.birthdayPastelArch, category: "Birthdays", caption: "Pastel balloon arch", span: "square", featured: true },
  { id: "corporate-stage", image: images.corporateStageTalk, category: "Corporate Events", caption: "Conference stage", span: "square", featured: true },
  { id: "fort-mandap", image: images.mandapFortOutdoor, category: "Weddings", caption: "Courtyard mandap", span: "tall", featured: true },
  { id: "haldi-setup", image: images.haldiMarigoldSetup, category: "Haldi", caption: "Marigold & brass haldi setup", span: "square", featured: true },
  { id: "varmala-night", image: images.varmalaNight, category: "Weddings", caption: "Varmala under the night sky", span: "wide", featured: true },
  { id: "engagement-couple", image: images.engagementRingCouple, category: "Engagement", caption: "Engagement joy", span: "tall" },
  { id: "mehendi-hands", image: images.mehendiHandsCeremony, category: "Mehendi", caption: "Mehendi during the rituals", span: "square" },
  { id: "reception-dance", image: images.receptionCoupleDance, category: "Reception", caption: "First dance at the reception", span: "wide" },
  { id: "birthday-clouds", image: images.birthdayTeddyClouds, category: "Birthdays", caption: "Cloud-themed first birthday", span: "wide" },
  { id: "garland-ceremony", image: images.ceremonyGarlandsSeaside, category: "Weddings", caption: "Hanging garlands & brass lamps", span: "tall" },
  { id: "haldi-family", image: images.haldiPortrait, category: "Haldi", caption: "Haldi with family", span: "wide" },
  { id: "mehendi-bridal", image: images.mehendiBridalHands, category: "Mehendi", caption: "Bridal mehendi & bangles", span: "square" },
  { id: "engagement-setup", image: images.engagementSetup, category: "Engagement", caption: "Engagement ceremony details", span: "wide" },
  { id: "corporate-hall", image: images.corporateConferenceHall, category: "Corporate Events", caption: "Conference hall seating", span: "wide" },
  { id: "birthday-blue", image: images.birthdayBlueBalloons, category: "Birthdays", caption: "Milestone birthday table", span: "tall" },
  { id: "palace-entrance", image: images.palaceEntrance, category: "Weddings", caption: "Palace wedding entrance", span: "tall" },
  { id: "reception-glow", image: images.couplePortraitGlow, category: "Reception", caption: "Golden-hour couple portrait", span: "square" },
  { id: "haldi-bride", image: images.haldiBrideChild, category: "Haldi", caption: "Little hands, big smiles", span: "tall" },
  { id: "mehendi-detail", image: images.mehendiHandsDetail, category: "Mehendi", caption: "Intricate bridal patterns", span: "tall" },
  { id: "banquet-chandeliers", image: images.banquetChandeliers, category: "Reception", caption: "Chandelier-lit banquet", span: "wide" },
  { id: "birthday-colour", image: images.birthdayDessertColourful, category: "Birthdays", caption: "Colourful dessert table", span: "square" },
  { id: "corporate-speaker", image: images.corporateSpeaker, category: "Corporate Events", caption: "Keynote moment", span: "tall" },
  { id: "bride-portrait", image: images.bridePortrait, category: "Weddings", caption: "Bridal portrait", span: "tall" },
];

export const featuredGalleryItems = galleryItems.filter((i) => i.featured);
