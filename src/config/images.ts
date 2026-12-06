/**
 * ---------------------------------------------------------------------------
 * IMAGE REGISTRY
 * ---------------------------------------------------------------------------
 * Every photograph on the site is registered here. To replace a demonstration
 * photo with the company's own work:
 *   1. Add the new file to src/assets/images/ (JPG/PNG/WebP — Next.js converts
 *      to AVIF/WebP and generates responsive sizes automatically).
 *   2. Point the matching `src` import below at the new file.
 *   3. Update `alt`, and set `illustrative: false` + `source: "own"` so the
 *      "illustrative image" label disappears for that photo.
 *
 * All current photos are licensed demonstration images from Pexels
 * (https://www.pexels.com/license/ — free for commercial use, no attribution
 * required). They are NOT events produced by The Royal Event Empire and are
 * labelled as illustrative wherever they appear in a portfolio context.
 */
import type { StaticImageData } from "next/image";

import heroGardenStageLights from "@/assets/images/hero-garden-stage-lights.webp";
import bridalEntrySparklers from "@/assets/images/bridal-entry-sparklers.webp";
import birthdayGardenLights from "@/assets/images/birthday-garden-lights.webp";
import mandapFloralChandeliers from "@/assets/images/mandap-floral-chandeliers.webp";
import mandapFortOutdoor from "@/assets/images/mandap-fort-outdoor.webp";
import ceremonyGarlandsSeaside from "@/assets/images/ceremony-garlands-seaside.webp";
import ceremonySeatingSeaside from "@/assets/images/ceremony-seating-seaside.webp";
import ceremonyPillarDetails from "@/assets/images/ceremony-pillar-details.webp";
import varmalaNight from "@/assets/images/varmala-night-celebration.webp";
import venueFloralAisle from "@/assets/images/venue-floral-aisle.webp";
import palaceEntrance from "@/assets/images/palace-entrance-decor.webp";
import haldiMarigoldSetup from "@/assets/images/haldi-marigold-setup.webp";
import haldiBrideChild from "@/assets/images/haldi-bride-child.webp";
import haldiPetalShower from "@/assets/images/haldi-petal-shower.webp";
import haldiPortrait from "@/assets/images/haldi-portrait.webp";
import marigoldGarlands from "@/assets/images/marigold-garlands.webp";
import mehendiBackdrop from "@/assets/images/mehendi-backdrop.webp";
import mehendiHandsCeremony from "@/assets/images/mehendi-hands-ceremony.webp";
import mehendiBridalHands from "@/assets/images/mehendi-bridal-hands.webp";
import mehendiHandsDetail from "@/assets/images/mehendi-hands-detail.webp";
import engagementRingCouple from "@/assets/images/engagement-ring-couple.webp";
import ringCeremonyCloseup from "@/assets/images/ring-ceremony-closeup.webp";
import engagementSetup from "@/assets/images/engagement-setup.webp";
import receptionCoupleDance from "@/assets/images/reception-couple-dance.webp";
import couplePortraitGlow from "@/assets/images/couple-portrait-glow.webp";
import bridePortrait from "@/assets/images/bride-portrait.webp";
import coupleTraditionalAttire from "@/assets/images/couple-traditional-attire.webp";
import birthdayPastelArch from "@/assets/images/birthday-pastel-arch.webp";
import birthdayTeddyClouds from "@/assets/images/birthday-teddy-clouds.webp";
import birthdayDessertColourful from "@/assets/images/birthday-dessert-colourful.webp";
import birthdayBlueBalloons from "@/assets/images/birthday-blue-balloons.webp";
import pastelBalloons from "@/assets/images/pastel-balloons.webp";
import birthdayCakeMoment from "@/assets/images/birthday-cake-moment.webp";
import corporateStageTalk from "@/assets/images/corporate-stage-talk.webp";
import corporateConferenceHall from "@/assets/images/corporate-conference-hall.webp";
import corporateSpeaker from "@/assets/images/corporate-speaker.webp";
import banquetHall from "@/assets/images/banquet-hall.webp";
import receptionVenueFlorals from "@/assets/images/reception-venue-florals.webp";
import banquetChandeliers from "@/assets/images/banquet-chandeliers.webp";

export type SiteImage = {
  src: StaticImageData;
  alt: string;
  /** true = demonstration/stock photo, not the company's own event. */
  illustrative: boolean;
  /** "supplied" = provided by the business for the site; confirm usage rights before replacing. */
  source: "pexels" | "own" | "supplied";
  /** Original page, kept for licence records. */
  sourceUrl?: string;
};

const pexels = (src: StaticImageData, alt: string, id: number): SiteImage => ({
  src,
  alt,
  illustrative: true,
  source: "pexels",
  sourceUrl: `https://www.pexels.com/photo/${id}/`,
});

export const images = {
  /** Home hero. Supplied by the business (not a Pexels photo). */
  heroGardenStageLights: {
    src: heroGardenStageLights,
    alt: "Evening garden celebration under a canopy of string lights, with a white floral stage, quilted lounge seating and dressed tables",
    illustrative: false,
    source: "supplied",
  },
  /** Supplied by the business. */
  bridalEntrySparklers: {
    src: bridalEntrySparklers,
    alt: "Bride in a red embroidered lehenga walking down a mirrored, flower-lined aisle between cold-pyro sparklers at a palace wedding",
    illustrative: false,
    source: "supplied",
  },
  /** Supplied by the business. */
  birthdayGardenLights: {
    src: birthdayGardenLights,
    alt: "Evening garden birthday setup with a black and white balloon ring around a Happy Birthday sign, fairy-light canopy and rose-topped cake table",
    illustrative: false,
    source: "supplied",
  },
  mandapFloralChandeliers: pexels(mandapFloralChandeliers, "Indian wedding mandap framed by pink and white floral installations and crystal chandeliers", 34079355),
  mandapFortOutdoor: pexels(mandapFortOutdoor, "Outdoor Indian wedding mandap with floral pillars and a decorated stage in a historic courtyard", 33485973),
  ceremonyGarlandsSeaside: pexels(ceremonyGarlandsSeaside, "Wedding ceremony setting with hanging jasmine and rose garlands, brass lamps and carved seating", 39797462),
  ceremonySeatingSeaside: pexels(ceremonySeatingSeaside, "Ornate wedding seating beneath cascading white flower strands at an Indian ceremony", 39797458),
  ceremonyPillarDetails: pexels(ceremonyPillarDetails, "Close detail of carved pillars with marigold strings and coconut décor at an Indian wedding", 39797460),
  varmalaNight: pexels(varmalaNight, "Bride and groom exchanging varmala garlands during an evening wedding celebration", 28074925),
  venueFloralAisle: pexels(venueFloralAisle, "Grand wedding aisle lined with floral urns, hanging lights and a chandelier-lit canopy", 38302968),
  palaceEntrance: pexels(palaceEntrance, "Palace wedding entrance decorated with draped fabric, floral arches and a red carpet", 16137163),
  haldiMarigoldSetup: pexels(haldiMarigoldSetup, "Haldi ceremony décor with golden urns, marigold garlands and a painted kalash", 31002035),
  haldiBrideChild: pexels(haldiBrideChild, "Bride in yellow sharing a joyful haldi moment with a young girl in front of a marigold backdrop", 20465888),
  haldiPetalShower: pexels(haldiPetalShower, "Bride laughing under a shower of yellow flower petals at a haldi ceremony", 33508493),
  haldiPortrait: pexels(haldiPortrait, "Bride surrounded by family in yellow and orange outfits during a haldi celebration", 30706032),
  marigoldGarlands: pexels(marigoldGarlands, "Fresh orange marigold garlands cascading from a woven vessel", 38697658),
  mehendiBackdrop: pexels(mehendiBackdrop, "Mehendi function with a festive banner, shimmering tinsel backdrop and freshly applied henna", 31032216),
  mehendiHandsCeremony: pexels(mehendiHandsCeremony, "Hands decorated with intricate mehendi during a traditional Indian wedding ritual", 39440951),
  mehendiBridalHands: pexels(mehendiBridalHands, "Bridal mehendi with red bangles and gold jewellery against a magenta saree", 34245192),
  mehendiHandsDetail: pexels(mehendiHandsDetail, "Close-up of detailed bridal mehendi patterns on both hands", 32029488),
  engagementRingCouple: pexels(engagementRingCouple, "Smiling couple in Indian festive wear showing an engagement ring and mehendi", 28411908),
  ringCeremonyCloseup: pexels(ringCeremonyCloseup, "Groom placing an engagement ring on the bride's hennaed finger", 14819859),
  engagementSetup: pexels(engagementSetup, "Traditional engagement ceremony table with decorative tray, sweets and gold-toned décor", 38697701),
  receptionCoupleDance: pexels(receptionCoupleDance, "Couple dancing at an evening wedding reception under stage lights", 26558731),
  couplePortraitGlow: pexels(couplePortraitGlow, "Couple in embellished outfits sharing a quiet moment in warm evening light", 35635687),
  bridePortrait: pexels(bridePortrait, "Indian bride in a red lehenga adjusting her earrings under warm lighting", 17133419),
  coupleTraditionalAttire: pexels(coupleTraditionalAttire, "Bride and groom in traditional red and ivory wedding attire with floral garlands", 30707333),
  birthdayPastelArch: pexels(birthdayPastelArch, "Pastel pink, lilac and silver balloon arch over a floral birthday dessert table", 14457430),
  birthdayTeddyClouds: pexels(birthdayTeddyClouds, "Cloud-themed first birthday setup with white balloons, teddy bears and hot-air balloon props", 10577004),
  birthdayDessertColourful: pexels(birthdayDessertColourful, "Colourful balloon wall behind a birthday dessert table with cupcakes and treats", 16220888),
  birthdayBlueBalloons: pexels(birthdayBlueBalloons, "Blue balloon garland beside a birthday cake and dessert table", 37296132),
  pastelBalloons: pexels(pastelBalloons, "Soft pastel balloons floating against a light background", 3905885),
  birthdayCakeMoment: pexels(birthdayCakeMoment, "Birthday cake-cutting moment with balloons and a dessert spread", 31972418),
  corporateStageTalk: pexels(corporateStageTalk, "Speaker on a lit conference stage with a large presentation screen", 29708258),
  corporateConferenceHall: pexels(corporateConferenceHall, "Conference hall with round tables and an audience facing a presentation screen", 261014),
  corporateSpeaker: pexels(corporateSpeaker, "Presenter speaking with a microphone at a corporate event", 29708266),
  banquetHall: pexels(banquetHall, "Elegant banquet hall with dressed chairs, round tables and chandeliers", 36028895),
  receptionVenueFlorals: pexels(receptionVenueFlorals, "Reception venue with white floral arrangements and crystal chandeliers", 17315483),
  banquetChandeliers: pexels(banquetChandeliers, "Warmly lit banquet space with chandeliers, floral walls and set tables", 12688995),
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
