import Image from "next/image";
import { Ear, Flower2, Lamp, Route, Users } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { images } from "@/config/images";
import { business } from "@/config/business";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentPlaceholder } from "@/components/ui/ContentPlaceholder";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { Process } from "@/components/sections/Process";
import { FinalCta } from "@/components/sections/FinalCta";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { ButtonLink } from "@/components/ui/Button";
import { Flourish } from "@/components/icons/BrandIcons";

export const metadata = buildMetadata({
  title: "About Us — Event Planner in Najafgarh, Delhi",
  description:
    "Meet The Royal Event Empire, an event and wedding planning company based in Najafgarh, New Delhi. Discover our planning philosophy and creative approach.",
  path: "/about",
  image: images.palaceEntrance,
});

const philosophy = [
  { title: "Listen first", text: "Every plan starts with understanding your family, traditions, guest list and the feeling you want the day to have.", Icon: Ear },
  { title: "Design with intention", text: "Colours, florals and light are chosen to work together, so the celebration feels cohesive rather than busy.", Icon: Flower2 },
  { title: "Coordinate with care", text: "Clear communication and agreed arrangements, so you can be present with the people who matter.", Icon: Route },
];

const approach = [
  { title: "Palette & mood", text: "We begin with the atmosphere — royal evening, sunlit haldi, pastel birthday — and build every choice around it.", Icon: Lamp },
  { title: "Guest experience", text: "From the entrance to the stage, we think about how guests arrive, gather, celebrate and take photographs.", Icon: Users },
];

export default function AboutPage() {
  const { story } = business;
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Celebrations Begin With a <em className="text-periwinkle-deep">Vision.</em>
          </>
        }
        description="Every special occasion deserves thoughtful planning and a beautiful setting."
        image={images.palaceEntrance}
        crumbs={[{ label: "About", href: "/about" }]}
        actions={
          <>
            <EnquiryButton size="lg">Plan Your Event</EnquiryButton>
            <ButtonLink href="/services" variant="secondary" size="lg">
              Explore Our Services
            </ButtonLink>
          </>
        }
      />

      {/* Brand introduction */}
      <section className="section-y bg-cream-soft">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Who We Are" title="An event planning company rooted in Najafgarh." />
            <Flourish className="mt-8 h-4 w-16 text-coral" />
          </div>
          <div className="space-y-8 lg:col-span-7 lg:pt-10">
            <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
              <p>
                The Royal Event Empire is an event planning and wedding planning company based in Najafgarh, New Delhi.
                We welcome enquiries for weddings, pre-wedding functions, engagements, receptions, birthdays and
                corporate celebrations across Najafgarh, Dwarka and West Delhi.
              </p>
              <p>
                Our belief is simple: the finest events are created through thoughtful details, beautiful design and
                meaningful experiences. Whether the gathering is intimate or grand, we want it to feel personal to you.
              </p>
            </Reveal>

            {story.ownerStory ? (
              <Reveal>
                <h3 className="display-3">Our story</h3>
                <p className="mt-4 text-lg text-muted">{story.ownerStory}</p>
              </Reveal>
            ) : (
              <ContentPlaceholder
                title="Our story & the people behind it"
                hint="Add the owner's name, how The Royal Event Empire began and what inspires the team. Please use real details only."
                configPath="src/config/business.ts → story.ownerStory / story.ownerName"
              />
            )}
            {story.history ? (
              <Reveal>
                <h3 className="display-3">Our journey</h3>
                <p className="mt-4 text-lg text-muted">{story.history}</p>
              </Reveal>
            ) : (
              <ContentPlaceholder
                title="Company history & milestones"
                hint="Add verified milestones (founding year, notable moments). Avoid unverifiable numbers or awards."
                configPath="src/config/business.ts → story.history / story.founded"
              />
            )}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-y">
        <div className="container-site">
          <SectionHeading align="center" eyebrow="Our Philosophy" title="Thoughtful planning, felt in every moment." />
          <RevealGroup as="ul" className="mt-16 grid gap-6 md:grid-cols-3">
            {philosophy.map(({ title, text, Icon }) => (
              <RevealItem as="li" key={title} className="rounded-[2rem] bg-mint p-8 md:p-10">
                <Icon className="size-8 text-mint-deep" strokeWidth={1.3} aria-hidden="true" />
                <h3 className="mt-6 font-serif text-3xl">{title}</h3>
                <p className="mt-3 text-muted">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Creative approach */}
      <section className="section-y bg-cream-soft">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <Reveal variant="scaleIn" className="relative row-span-2 aspect-[3/5] overflow-hidden rounded-arch">
              <Image src={images.haldiPortrait.src} alt={images.haldiPortrait.alt} fill placeholder="blur" quality={70} sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover" />
            </Reveal>
            <Reveal variant="scaleIn" delay={0.1} className="relative aspect-square overflow-hidden rounded-[1.75rem]">
              <Image src={images.mehendiBridalHands.src} alt={images.mehendiBridalHands.alt} fill placeholder="blur" quality={70} sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover" />
            </Reveal>
            <Reveal variant="scaleIn" delay={0.2} className="relative aspect-square overflow-hidden rounded-[1.75rem]">
              <Image src={images.marigoldGarlands.src} alt={images.marigoldGarlands.alt} fill placeholder="blur" quality={70} sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover" />
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Creative Approach"
              title="Design that tells your story."
              description="We see every celebration as a composition — light, colour, florals and flow working together. Here is how we think about it."
            />
            <RevealGroup as="ul" className="mt-10 space-y-6">
              {approach.map(({ title, text, Icon }) => (
                <RevealItem as="li" key={title} className="flex gap-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-periwinkle/40 text-ink">
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-serif text-2xl">{title}</span>
                    <span className="mt-1 block text-muted">{text}</span>
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
            <p className="mt-10 text-sm text-muted">Photos on this page are illustrative (Pexels) and not events produced by The Royal Event Empire.</p>
          </div>
        </div>
      </section>

      <Process />

      <div className="pt-4">
        <FinalCta
          title="Let's begin with your vision."
          description="Share your celebration plans with us — we would love to hear what you have in mind."
          image={images.coupleTraditionalAttire}
        />
      </div>
    </>
  );
}
