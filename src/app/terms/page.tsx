import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { business } from "@/config/business";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "Terms for using The Royal Event Empire website and making event enquiries.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms" updated="6 December 2026">
      <p>
        These terms apply to your use of the {business.name} website. By using the website, you agree to them. Terms for
        any event we agree to plan or decorate will be set out separately and confirmed with you in writing.
      </p>

      <h2>Website information</h2>
      <p>
        Content on this website is provided for general information. Service descriptions describe the kinds of
        celebrations we can discuss with you; availability, scope and pricing are confirmed individually for each enquiry.
        Sending an enquiry does not create a booking or a contract.
      </p>

      <h2>Photographs</h2>
      <p>
        Some photographs on this website are licensed, illustrative images used to show styles and ideas. Where marked as
        illustrative, they are not events produced by {business.name}.
      </p>

      <h2>Enquiries and communication</h2>
      <p>
        When you send an enquiry, please provide accurate details so we can respond properly. We will use your information
        as described in our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Do not misuse the enquiry form, submit false information or attempt to disrupt the website.</li>
        <li>Do not copy or reuse website content or images without permission.</li>
      </ul>

      <h2>External links</h2>
      <p>
        The website links to third-party services such as WhatsApp and Google Maps. We are not responsible for their
        content or practices.
      </p>

      <h2>Liability</h2>
      <p>
        We work to keep the website accurate and available but cannot guarantee it will always be error-free or
        uninterrupted. To the extent permitted by law, we are not liable for losses arising from use of the website.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. Courts in Delhi will have jurisdiction over any disputes.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Call or WhatsApp us on <a href={business.phone.href}>{business.phone.display}</a>.
      </p>
    </LegalPage>
  );
}
