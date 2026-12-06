import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { business } from "@/config/business";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How The Royal Event Empire collects, uses and protects the information you share through our website, phone and WhatsApp enquiries.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" updated="6 December 2026">
      <p>
        This Privacy Policy explains how {business.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal information
        you share with us through this website, by phone or on WhatsApp. We only ask for what we need to respond to your
        enquiry and plan your event.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Enquiry details</strong> you submit through our form: your name, phone number, email address (optional),
          event type, event date, location, estimated guest count and message.
        </li>
        <li>
          <strong>Messages</strong> you send us on WhatsApp or by phone.
        </li>
        <li>
          <strong>Technical information</strong> such as your IP address, used briefly to protect the enquiry form from
          spam and abuse.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and discuss your event.</li>
        <li>To plan and coordinate arrangements you have agreed to.</li>
        <li>To keep basic records of our communication with you.</li>
      </ul>
      <p>We do not sell your personal information, and we do not use it for unrelated marketing without your consent.</p>

      <h2>Services that help us operate</h2>
      <p>
        Enquiry form submissions are delivered to us by an email or form-handling provider. Our location map is provided
        by Google Maps, and WhatsApp links open WhatsApp (Meta). These services process information under their own
        privacy policies.
      </p>

      <h2>How long we keep information</h2>
      <p>
        We keep enquiry details only for as long as needed to respond to you, deliver any agreed event, and meet any legal
        or accounting obligations.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to access, correct or delete the personal information we hold about you, or to stop contacting you,
        by calling or messaging us on <a href={business.phone.href}>{business.phone.display}</a>.
      </p>

      <h2>Cookies</h2>
      <p>
        This website does not use advertising or analytics cookies. The embedded Google Map may set its own cookies when it
        loads; see Google&rsquo;s privacy policy for details.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The &ldquo;Last updated&rdquo; date above shows the latest version.</p>

      <h2>Contact</h2>
      <p>
        {business.name}, {business.address.singleLine}. Phone: <a href={business.phone.href}>{business.phone.display}</a>.
        See also our <Link href="/terms">Terms &amp; Conditions</Link>.
      </p>
    </LegalPage>
  );
}
