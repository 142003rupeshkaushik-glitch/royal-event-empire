import { buildMetadata } from "@/lib/metadata";
import { seo } from "@/config/seo";
import { Hero } from "@/components/sections/home/Hero";
import { Intro } from "@/components/sections/home/Intro";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Signature } from "@/components/sections/home/Signature";
import { FeaturedCelebrations } from "@/components/sections/home/FeaturedCelebrations";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Process } from "@/components/sections/Process";
import { ReviewInvite } from "@/components/sections/ReviewInvite";
import { LocationSection } from "@/components/sections/LocationSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: seo.defaultTitle,
  absoluteTitle: true,
  description: seo.defaultDescription,
  path: "/",
  keywords: seo.keywords,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesGrid />
      <Signature />
      <FeaturedCelebrations />
      <WhyChooseUs />
      <Process />
      <ReviewInvite />
      <LocationSection />
      <div className="pt-3 md:pt-5">
        <FinalCta />
      </div>
    </>
  );
}
