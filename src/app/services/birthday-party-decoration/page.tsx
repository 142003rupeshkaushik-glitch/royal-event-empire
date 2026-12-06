import { getService } from "@/config/services";
import { buildMetadata } from "@/lib/metadata";
import { ServicePageTemplate } from "@/components/service/ServicePageTemplate";

const service = getService("birthday-party-decoration");

export const metadata = buildMetadata({
  title: service.seo.title,
  description: service.seo.description,
  keywords: service.seo.keywords,
  path: "/services/birthday-party-decoration",
  image: service.hero.image,
});

export default function Page() {
  return <ServicePageTemplate slug="birthday-party-decoration" />;
}
