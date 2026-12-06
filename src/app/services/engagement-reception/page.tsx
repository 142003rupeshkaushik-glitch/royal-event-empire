import { getService } from "@/config/services";
import { buildMetadata } from "@/lib/metadata";
import { ServicePageTemplate } from "@/components/service/ServicePageTemplate";

const service = getService("engagement-reception");

export const metadata = buildMetadata({
  title: service.seo.title,
  description: service.seo.description,
  keywords: service.seo.keywords,
  path: "/services/engagement-reception",
  image: service.hero.image,
});

export default function Page() {
  return <ServicePageTemplate slug="engagement-reception" />;
}
