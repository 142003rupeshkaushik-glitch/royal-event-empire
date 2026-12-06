import "server-only";
import { Resend } from "resend";
import { business } from "@/config/business";
import type { Enquiry } from "@/lib/validation";

/**
 * ---------------------------------------------------------------------------
 * ENQUIRY DELIVERY — configurable integration layer
 * ---------------------------------------------------------------------------
 * Provider is chosen from environment variables (see .env.example):
 *   1. Resend      → RESEND_API_KEY + ENQUIRY_TO_EMAIL + ENQUIRY_FROM_EMAIL
 *   2. Webhook     → ENQUIRY_WEBHOOK_URL (receives the enquiry as JSON)
 * If neither is configured, delivery throws `EnquiryNotConfiguredError` and the
 * visitor is shown a WhatsApp / call fallback. Success is NEVER simulated.
 */

export class EnquiryNotConfiguredError extends Error {
  constructor() {
    super("No enquiry delivery provider is configured");
    this.name = "EnquiryNotConfiguredError";
  }
}

export class EnquiryDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EnquiryDeliveryError";
  }
}

export type DeliveryProvider = "resend" | "webhook" | "none";

export function activeProvider(): DeliveryProvider {
  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL, ENQUIRY_WEBHOOK_URL } = process.env;
  if (RESEND_API_KEY && ENQUIRY_TO_EMAIL && ENQUIRY_FROM_EMAIL) return "resend";
  if (ENQUIRY_WEBHOOK_URL) return "webhook";
  return "none";
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(e: Enquiry): [string, string][] {
  return [
    ["Name", e.fullName],
    ["Phone", e.phone],
    ["Email", e.email || "—"],
    ["Event type", e.eventType],
    ["Event date", e.eventDate || "—"],
    ["Location", e.eventLocation || "—"],
    ["Guests", e.guestCount || "—"],
    ["Message", e.message || "—"],
  ];
}

async function sendWithResend(e: Enquiry, receivedAt: string) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const table = rows(e)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#6D6866;vertical-align:top">${k}</td><td style="padding:8px 0;color:#252329;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  const { error } = await resend.emails.send({
    from: process.env.ENQUIRY_FROM_EMAIL!,
    to: process.env.ENQUIRY_TO_EMAIL!.split(",").map((s) => s.trim()),
    replyTo: e.email || undefined,
    subject: `New ${e.eventType} enquiry — ${e.fullName}`,
    text: `New website enquiry for ${business.name}\nReceived: ${receivedAt}\n\n${rows(e)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n")}`,
    html: `<div style="font-family:Arial,sans-serif;background:#FFF3E3;padding:24px"><h2 style="font-family:Georgia,serif;color:#252329;margin:0 0 4px">New website enquiry</h2><p style="color:#6D6866;margin:0 0 16px">${escapeHtml(business.name)} · ${escapeHtml(receivedAt)}</p><table style="border-collapse:collapse">${table}</table></div>`,
  });
  if (error) throw new EnquiryDeliveryError(`Resend: ${error.message}`);
}

async function sendWithWebhook(e: Enquiry, receivedAt: string) {
  const res = await fetch(process.env.ENQUIRY_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ source: "website", business: business.name, receivedAt, enquiry: e }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new EnquiryDeliveryError(`Webhook responded with ${res.status}`);
}

export async function deliverEnquiry(e: Enquiry) {
  const receivedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  switch (activeProvider()) {
    case "resend":
      return sendWithResend(e, receivedAt);
    case "webhook":
      return sendWithWebhook(e, receivedAt);
    default:
      throw new EnquiryNotConfiguredError();
  }
}
