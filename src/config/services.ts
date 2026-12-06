/**
 * ---------------------------------------------------------------------------
 * SERVICES CONFIGURATION
 * ---------------------------------------------------------------------------
 * These are PROPOSED service categories for the business owner to approve.
 * `ownerVerified: false` marks content that still needs sign-off. Copy is
 * deliberately written without guarantees, prices, inventory or venue claims.
 *
 * To hide a service everywhere (cards, nav, footer, sitemap, related links),
 * set `published: false`. To add one, copy an entry, create the matching
 * folder under src/app/services/<slug>/page.tsx, and add an event type in
 * src/lib/validation.ts if needed.
 */
import { images, type SiteImage } from "@/config/images";
import type { EventType } from "@/lib/validation";

export type Faq = { question: string; answer: string };
export type Idea = { title: string; text: string };
export type Step = { title: string; text: string };

export type Service = {
  slug: string;
  name: string;
  /** Short label for nav/footer lists. */
  label: string;
  /** Natural noun used in sentences, e.g. "Let's plan your {noun}." */
  noun: string;
  published: boolean;
  ownerVerified: boolean;
  card: { title: string; description: string; image: SiteImage };
  hero: { eyebrow: string; headline: string; supporting: string; image: SiteImage };
  intro: { heading: string; paragraphs: string[] };
  ideas: { heading: string; intro: string; items: Idea[] };
  gallery: SiteImage[];
  process: Step[];
  faqs: Faq[];
  seo: { title: string; description: string; keywords: string[] };
  related: string[];
  /** Pre-selects the event type when the enquiry form is opened from this page. */
  eventType: EventType;
};

const services: Service[] = [
  {
    slug: "wedding-planning",
    name: "Wedding Planning",
    label: "Wedding Planning",
    noun: "wedding",
    published: true,
    ownerVerified: false,
    card: {
      title: "Wedding Planning",
      description: "Thoughtful planning support for your wedding days — from first ideas to the final celebration.",
      image: images.bridalEntrySparklers,
    },
    hero: {
      eyebrow: "Wedding Planning",
      headline: "Wedding Planning in Najafgarh, Delhi",
      supporting: "Create a celebration that reflects your story, your style, and the moments that matter most.",
      image: images.mandapFloralChandeliers,
    },
    intro: {
      heading: "A wedding that feels unmistakably yours.",
      paragraphs: [
        "An Indian wedding is rarely a single day. It is a sequence of rituals, gatherings and emotions — each with its own mood, guest list and rhythm. Good planning brings those moments together so the celebration feels connected and calm rather than rushed.",
        "Whether you are planning an intimate ceremony or a larger family celebration in Najafgarh, Dwarka or elsewhere in West Delhi, we would love to hear about your ideas. Share your dates and requirements, and we will discuss how we can help and confirm what can be arranged.",
      ],
    },
    ideas: {
      heading: "Atmosphere & design inspiration",
      intro: "A few directions couples often explore. Every plan is shaped around your traditions, venue and preferences.",
      items: [
        { title: "Floral mandaps", text: "Fresh florals, draped fabrics and soft lighting that frame the pheras beautifully." },
        { title: "Royal evening palettes", text: "Deep jewel tones, warm candlelight and chandeliers for an elegant night ceremony." },
        { title: "Pastel day weddings", text: "Blush, ivory and mint palettes with airy florals for daytime celebrations." },
        { title: "Grand entrances", text: "Welcoming entryways and aisles that set the tone the moment guests arrive." },
      ],
    },
    gallery: [images.coupleTraditionalAttire, images.ceremonyGarlandsSeaside, images.venueFloralAisle],
    process: [
      { title: "Let's Connect", text: "Tell us about your wedding dates, functions, guest numbers and the feeling you want to create." },
      { title: "Plan & Imagine", text: "We discuss concepts, colour palettes and the requirements for each function." },
      { title: "Design & Coordinate", text: "An agreed plan is prepared and confirmed arrangements are coordinated." },
      { title: "Celebrate", text: "Your approved wedding vision comes to life, so you can be present with family." },
    ],
    faqs: [
      { question: "How early should we enquire about wedding planning?", answer: "As early as possible — popular wedding dates in Delhi fill up quickly. Share your preferred dates and we will confirm availability before anything is agreed." },
      { question: "Do you plan weddings outside Najafgarh?", answer: "We are based in Najafgarh, New Delhi and welcome enquiries from nearby areas such as Dwarka and West Delhi. Tell us your venue location and we will let you know what is possible." },
      { question: "Can you help with only some of our wedding functions?", answer: "Yes, you are welcome to enquire about a single function or several. Let us know which events you need help with and we will discuss your requirements." },
      { question: "How is pricing decided?", answer: "Every wedding is different, so we do not publish fixed packages. Costs depend on your requirements, dates and scale, and are discussed after we understand your plans." },
    ],
    seo: {
      title: "Wedding Planner in Najafgarh, Delhi",
      description: "Planning a wedding in Najafgarh or West Delhi? Share your ideas with The Royal Event Empire and discover thoughtful wedding planning for your celebration.",
      keywords: ["wedding planner in Najafgarh", "wedding planner in West Delhi", "wedding event management in Delhi"],
    },
    related: ["wedding-decoration", "haldi-mehendi", "engagement-reception"],
    eventType: "Wedding",
  },
  {
    slug: "wedding-decoration",
    name: "Wedding Decoration",
    label: "Wedding Decoration",
    noun: "wedding décor",
    published: true,
    ownerVerified: false,
    card: {
      title: "Wedding Decoration",
      description: "Stage, mandap and venue styling ideas designed around the atmosphere of your day.",
      image: images.ceremonySeatingSeaside,
    },
    hero: {
      eyebrow: "Wedding Decoration",
      headline: "Wedding Decoration in Najafgarh, Delhi",
      supporting: "Florals, light and thoughtful styling that turn a venue into a setting worth remembering.",
      image: images.venueFloralAisle,
    },
    intro: {
      heading: "Décor that sets the mood before a word is spoken.",
      paragraphs: [
        "Decoration shapes how a celebration feels — the first glimpse of the entrance, the glow around the stage, the details guests notice up close. We focus on a cohesive look where every element belongs to the same story.",
        "Share photos of your venue, the colours you love and any traditions to honour. We will discuss design directions for your wedding in Najafgarh or nearby and confirm what can be arranged for your dates.",
      ],
    },
    ideas: {
      heading: "Design inspiration",
      intro: "Directions to begin a conversation — the final concept is always built around your venue and preferences.",
      items: [
        { title: "Mandap styling", text: "Floral canopies, pillars and drapes that frame the ceremony." },
        { title: "Stage décor", text: "Elegant backdrops for the varmala, reception and family photographs." },
        { title: "Entrance & aisle", text: "Floral arches, urns and lighting that guide guests in." },
        { title: "Lighting moods", text: "Fairy lights, chandeliers and warm uplighting for evening functions." },
      ],
    },
    gallery: [images.mandapFloralChandeliers, images.palaceEntrance, images.ceremonyPillarDetails],
    process: [
      { title: "Let's Connect", text: "Share your venue, date, colour preferences and reference images." },
      { title: "Plan & Imagine", text: "We discuss design directions, key focal points and requirements." },
      { title: "Design & Coordinate", text: "The agreed décor plan is finalised and confirmed arrangements coordinated." },
      { title: "Celebrate", text: "The approved décor is brought to life for your celebration." },
    ],
    faqs: [
      { question: "Can we share reference photos for our wedding décor?", answer: "Absolutely. Reference images, colour palettes and venue photos help us understand your taste and discuss what is achievable." },
      { question: "Do you work at any venue?", answer: "Please tell us your venue and its location. We will discuss your requirements and let you know what can be arranged for that space." },
      { question: "Can décor be planned for both day and evening functions?", answer: "Yes — day and night functions often call for different palettes and lighting. Share your schedule and we will discuss ideas for each." },
      { question: "What does wedding decoration cost?", answer: "Costs vary with the venue, scale and design. We discuss pricing after understanding your requirements rather than quoting fixed packages." },
    ],
    seo: {
      title: "Wedding Decoration in Najafgarh, Delhi",
      description: "Explore wedding decoration ideas — mandap, stage, entrance and lighting — with The Royal Event Empire, an event planner based in Najafgarh, New Delhi.",
      keywords: ["wedding decoration in Najafgarh", "wedding stage decoration Delhi", "mandap decoration West Delhi"],
    },
    related: ["wedding-planning", "engagement-reception", "haldi-mehendi"],
    eventType: "Wedding Decoration",
  },
  {
    slug: "haldi-mehendi",
    name: "Haldi & Mehendi Events",
    label: "Haldi & Mehendi",
    noun: "haldi & mehendi",
    published: true,
    ownerVerified: false,
    card: {
      title: "Haldi & Mehendi",
      description: "Vibrant marigolds, joyful colour and relaxed seating for your pre-wedding rituals.",
      image: images.haldiMarigoldSetup,
    },
    hero: {
      eyebrow: "Haldi & Mehendi",
      headline: "Beautiful Haldi & Mehendi Decoration in Najafgarh",
      supporting: "Celebrate tradition with vibrant marigolds, beautiful details, and a joyful atmosphere.",
      image: images.haldiPetalShower,
    },
    intro: {
      heading: "The most colourful days of the wedding.",
      paragraphs: [
        "Haldi and mehendi are where families laugh the loudest. These functions call for bright, playful settings — sunshine yellows, marigold strings, floor seating and plenty of space for music and rituals.",
        "Whether your haldi is at home in Najafgarh or your mehendi is at a venue nearby, tell us about your plans and we will discuss décor ideas that suit the space and confirm what can be arranged.",
      ],
    },
    ideas: {
      heading: "Atmosphere & inspiration",
      intro: "Playful, traditional and photogenic — a few starting points for your pre-wedding functions.",
      items: [
        { title: "Marigold backdrops", text: "Layered genda phool strings and brass accents for a classic haldi." },
        { title: "Boho mehendi lounges", text: "Low seating, cushions, umbrellas and colourful drapes." },
        { title: "Phoolon ki holi", text: "Petal moments that make for joyful photographs." },
        { title: "Courtyard & terrace setups", text: "Ideas for celebrating at home with a festive touch." },
      ],
    },
    gallery: [images.haldiBrideChild, images.mehendiBackdrop, images.mehendiBridalHands],
    process: [
      { title: "Let's Connect", text: "Share your function dates, location and the mood you have in mind." },
      { title: "Plan & Imagine", text: "We discuss colour palettes, seating ideas and ritual requirements." },
      { title: "Design & Coordinate", text: "The agreed plan is finalised and confirmed arrangements coordinated." },
      { title: "Celebrate", text: "Your approved haldi and mehendi setup comes to life." },
    ],
    faqs: [
      { question: "Can haldi décor be set up at home?", answer: "Many families host haldi at home. Share the space you have — a courtyard, terrace or hall — and we will discuss ideas that suit it." },
      { question: "Can haldi and mehendi be planned together?", answer: "Yes, you can enquire about one or both functions. Let us know your schedule and we will discuss your requirements." },
      { question: "Do you arrange mehendi artists?", answer: "Please mention it in your enquiry. We will let you know what can be arranged for your date." },
      { question: "Which colours work best for haldi?", answer: "Yellows, oranges and greens are traditional favourites, but your function can follow any palette you love." },
    ],
    seo: {
      title: "Haldi & Mehendi Decoration in Najafgarh",
      description: "Marigold haldi setups and vibrant mehendi décor ideas in Najafgarh, Delhi. Enquire with The Royal Event Empire about your pre-wedding celebrations.",
      keywords: ["haldi decoration in Najafgarh", "mehendi decoration in Najafgarh", "haldi ceremony decoration Delhi"],
    },
    related: ["wedding-planning", "wedding-decoration", "engagement-reception"],
    eventType: "Haldi",
  },
  {
    slug: "engagement-reception",
    name: "Engagement & Reception",
    label: "Engagement & Reception",
    noun: "engagement or reception",
    published: true,
    ownerVerified: false,
    card: {
      title: "Engagement & Reception",
      description: "Romantic stages, soft lighting and elegant settings for ring ceremonies and receptions.",
      image: images.engagementRingCouple,
    },
    hero: {
      eyebrow: "Engagement & Reception",
      headline: "Engagement & Reception Decoration in Najafgarh, Delhi",
      supporting: "Elegant stages and romantic atmospheres for the evenings you will want to relive.",
      image: images.receptionVenueFlorals,
    },
    intro: {
      heading: "Evenings designed around the two of you.",
      paragraphs: [
        "An engagement or ring ceremony marks the beginning, a reception celebrates the new chapter. Both deserve a stage that photographs beautifully and a room that feels warm and welcoming for every guest.",
        "Tell us about your venue in Najafgarh, Dwarka or West Delhi, your guest numbers and the style you love. We will discuss stage and décor ideas and confirm what can be arranged.",
      ],
    },
    ideas: {
      heading: "Design inspiration",
      intro: "Romantic, modern or regal — a few looks couples often explore.",
      items: [
        { title: "Floral couple stages", text: "Soft floral walls and seating for the ring exchange and photographs." },
        { title: "Candlelit receptions", text: "Warm lighting, chandeliers and table florals for elegant dinners." },
        { title: "Ring ceremony trays", text: "Thoughtful details for the rituals and the exchange of rings." },
        { title: "Photo corners", text: "Backdrops where guests can capture memories together." },
      ],
    },
    gallery: [images.ringCeremonyCloseup, images.receptionCoupleDance, images.couplePortraitGlow],
    process: [
      { title: "Let's Connect", text: "Share your date, venue, guest count and preferred style." },
      { title: "Plan & Imagine", text: "We discuss the stage concept, lighting and décor requirements." },
      { title: "Design & Coordinate", text: "The agreed plan is finalised and confirmed arrangements coordinated." },
      { title: "Celebrate", text: "Your approved engagement or reception setting comes to life." },
    ],
    faqs: [
      { question: "Can you decorate both the engagement and the reception?", answer: "You are welcome to enquire about either or both. Share your dates and venues and we will discuss your requirements." },
      { question: "Can the stage match our outfits or wedding palette?", answer: "Yes — sharing your outfit colours or wedding palette helps us suggest a cohesive look." },
      { question: "Do you provide the reception venue or catering?", answer: "We do not own a venue or catering facility. Tell us about your venue and plans, and we will discuss how we can help with the celebration." },
      { question: "How do we get a quote?", answer: "Send an enquiry or message us on WhatsApp with your date, venue and requirements, and we will get back to you to discuss costs." },
    ],
    seo: {
      title: "Engagement & Reception Decoration in Najafgarh",
      description: "Romantic engagement stages and elegant reception décor ideas in Najafgarh and West Delhi. Discuss your celebration with The Royal Event Empire.",
      keywords: ["engagement decoration in Najafgarh", "reception decoration in Najafgarh", "ring ceremony decoration Delhi"],
    },
    related: ["wedding-decoration", "wedding-planning", "birthday-party-decoration"],
    eventType: "Engagement",
  },
  {
    slug: "birthday-party-decoration",
    name: "Birthday Party Decoration",
    label: "Birthday Celebrations",
    noun: "birthday celebration",
    published: true,
    ownerVerified: false,
    card: {
      title: "Birthday Celebrations",
      description: "Balloon installations, themed backdrops and dessert tables for birthdays of every age.",
      image: images.birthdayGardenLights,
    },
    hero: {
      eyebrow: "Birthday Celebrations",
      headline: "Birthday Party Decoration That Makes Every Moment Special",
      supporting: "From dreamy balloon installations to beautiful themed celebrations, explore ideas for your next special occasion.",
      image: images.birthdayTeddyClouds,
    },
    intro: {
      heading: "Birthdays, beautifully styled.",
      paragraphs: [
        "A first birthday, a milestone sixtieth or a surprise for someone you love — every birthday deserves a setting that feels special. Balloons, backdrops and a beautiful cake table can transform any room in an afternoon.",
        "Planning a birthday party in Najafgarh, Dwarka or nearby? Share the age, theme, venue and guest count and we will discuss decoration ideas and confirm what can be arranged.",
      ],
    },
    ideas: {
      heading: "Theme inspiration",
      intro: "Popular directions for birthday décor — every theme can be adapted to your space.",
      items: [
        { title: "Pastel balloon arches", text: "Organic balloon garlands in soft, modern palettes." },
        { title: "First birthday themes", text: "Clouds, teddies, safaris and storybook settings for little ones." },
        { title: "Dessert table styling", text: "Backdrops and props that frame the cake beautifully." },
        { title: "Milestone birthdays", text: "Elegant décor for 25th, 50th or 60th celebrations." },
      ],
    },
    gallery: [images.birthdayDessertColourful, images.birthdayBlueBalloons, images.birthdayCakeMoment],
    process: [
      { title: "Let's Connect", text: "Share the birthday date, age, theme ideas, venue and guest count." },
      { title: "Plan & Imagine", text: "We discuss colours, theme elements and the décor requirements." },
      { title: "Design & Coordinate", text: "The agreed setup is finalised and confirmed arrangements coordinated." },
      { title: "Celebrate", text: "The approved birthday décor is set up for your celebration." },
    ],
    faqs: [
      { question: "Can you decorate a birthday party at home?", answer: "Many birthday parties are celebrated at home. Share the room size and photos, and we will discuss what can be arranged." },
      { question: "How early should we book birthday decoration?", answer: "A little notice helps, especially on weekends. Send your date as soon as you know it and we will confirm availability." },
      { question: "Can we choose a custom theme?", answer: "Yes — share your theme, character or colour ideas and we will discuss how to bring them together." },
      { question: "What does birthday decoration cost?", answer: "It depends on the theme, size and venue. Send us your requirements and we will discuss options with you." },
    ],
    seo: {
      title: "Birthday Party Decoration in Najafgarh, Delhi",
      description: "Balloon décor, themed backdrops and dessert table ideas for birthday parties in Najafgarh and Dwarka. Enquire with The Royal Event Empire.",
      keywords: ["birthday decoration in Najafgarh", "birthday party planner in Najafgarh", "balloon decoration Dwarka"],
    },
    related: ["engagement-reception", "corporate-events", "wedding-decoration"],
    eventType: "Birthday",
  },
  {
    slug: "corporate-events",
    name: "Corporate Events",
    label: "Corporate Events",
    noun: "corporate event",
    published: true,
    ownerVerified: false,
    card: {
      title: "Corporate Events",
      description: "Polished stage and event setups for launches, conferences, award nights and celebrations.",
      image: images.corporateStageTalk,
    },
    hero: {
      eyebrow: "Corporate Events",
      headline: "Corporate Event Management in Najafgarh & West Delhi",
      supporting: "Professional, well-coordinated events that reflect your brand and bring your people together.",
      image: images.corporateConferenceHall,
    },
    intro: {
      heading: "Professional events, thoughtfully executed.",
      paragraphs: [
        "Corporate gatherings carry a different kind of pressure: timings matter, branding matters and every guest should leave with the right impression. Clear planning and coordinated arrangements make the difference.",
        "Tell us about your event — the format, audience size, venue and date — and we will discuss how we can support your team and confirm what can be arranged.",
      ],
    },
    ideas: {
      heading: "Event formats",
      intro: "Formats businesses often plan. Share yours and we will discuss requirements.",
      items: [
        { title: "Conferences & seminars", text: "Stage setups and seating plans focused on clarity and comfort." },
        { title: "Product launches", text: "Branded backdrops and reveal moments that photograph well." },
        { title: "Award & recognition nights", text: "Elegant evenings that celebrate your team." },
        { title: "Office celebrations", text: "Festive décor for Diwali, anniversaries and team milestones." },
      ],
    },
    gallery: [images.corporateSpeaker, images.banquetChandeliers, images.banquetHall],
    process: [
      { title: "Let's Connect", text: "Share the event brief, audience, venue, date and brand guidelines." },
      { title: "Plan & Imagine", text: "We discuss the format, stage concept and event requirements." },
      { title: "Design & Coordinate", text: "The agreed plan is finalised and confirmed arrangements coordinated." },
      { title: "Celebrate", text: "Your approved event runs with your team free to focus on guests." },
    ],
    faqs: [
      { question: "Do you handle office festive celebrations?", answer: "You are welcome to enquire about festive and team celebrations. Share your office location, date and expected headcount." },
      { question: "Can event décor follow our brand guidelines?", answer: "Yes — share your logo, colours and guidelines, and we will discuss how to reflect them in the setup." },
      { question: "Which areas do you cover for corporate events?", answer: "We are based in Najafgarh, New Delhi and welcome enquiries from Dwarka, West Delhi and nearby areas." },
      { question: "How do we request a proposal?", answer: "Send an enquiry with your event brief. We will get back to you to understand the requirements and discuss next steps." },
    ],
    seo: {
      title: "Corporate Event Management in Najafgarh & West Delhi",
      description: "Planning a conference, launch or office celebration in West Delhi? Discuss corporate event management with The Royal Event Empire, Najafgarh.",
      keywords: ["corporate event management Delhi", "event management company in Najafgarh", "event organiser in Najafgarh"],
    },
    related: ["birthday-party-decoration", "engagement-reception", "wedding-planning"],
    eventType: "Corporate Event",
  },
];

export const publishedServices = services.filter((s) => s.published);

export function getService(slug: string): Service {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service slug: ${slug}`);
  return service;
}

export function serviceHref(slug: string) {
  return `/services/${slug}`;
}

/** Display order for the home page / services grid. */
export const serviceOrder = [
  "wedding-planning",
  "wedding-decoration",
  "haldi-mehendi",
  "engagement-reception",
  "birthday-party-decoration",
  "corporate-events",
];

export const orderedServices = serviceOrder
  .map((slug) => publishedServices.find((s) => s.slug === slug))
  .filter((s): s is Service => Boolean(s));
