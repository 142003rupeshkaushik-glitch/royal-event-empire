import { business } from "@/config/business";

/** Builds a properly URL-encoded WhatsApp click-to-chat link. */
export function whatsappLink(message: string = business.whatsapp.defaultMessage): string {
  return `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export type EnquirySummary = {
  fullName?: string;
  phone?: string;
  email?: string;
  eventType?: string;
  eventDate?: string;
  eventLocation?: string;
  guestCount?: string;
  message?: string;
};

/** Converts a filled enquiry form into a readable WhatsApp message (fallback path). */
export function whatsappEnquiryLink(data: EnquirySummary): string {
  const fields: [string, string | undefined][] = [
    ["Name", data.fullName],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Event type", data.eventType],
    ["Event date", data.eventDate],
    ["Location", data.eventLocation],
    ["Guests", data.guestCount],
    ["Details", data.message],
  ];
  const details = fields.filter(([, v]) => v && v.trim()).map(([k, v]) => `${k}: ${v!.trim()}`);
  return whatsappLink(
    ["Hello The Royal Event Empire! I would like to enquire about planning an event.", "", ...details].join("\n"),
  );
}

export function serviceWhatsappLink(serviceName: string): string {
  return whatsappLink(
    `Hello The Royal Event Empire! I would like to enquire about ${serviceName}. Please share more details.`,
  );
}
