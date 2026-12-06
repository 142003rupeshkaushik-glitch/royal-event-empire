import { z } from "zod";
import { enquirySchema } from "@/lib/validation";
import { deliverEnquiry, EnquiryNotConfiguredError } from "@/lib/enquiry-delivery";
import type { EnquiryResponse } from "@/lib/enquiry-types";

/* Basic per-instance rate limit: 5 submissions per IP per 10 minutes. */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const json = (body: EnquiryResponse, status: number) => Response.json(body, { status });

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, code: "BAD_REQUEST", message: "Invalid request." }, 400);
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        code: "INVALID",
        message: "Please check the highlighted fields.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      422,
    );
  }

  // Honeypot filled → silently accept without delivering (bots only).
  if (parsed.data.company) return json({ ok: true }, 200);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return json(
      { ok: false, code: "RATE_LIMITED", message: "Too many enquiries in a short time. Please try again shortly or reach us on WhatsApp." },
      429,
    );
  }

  try {
    await deliverEnquiry(parsed.data);
    return json({ ok: true }, 200);
  } catch (err) {
    if (err instanceof EnquiryNotConfiguredError) {
      return json(
        {
          ok: false,
          code: "NOT_CONFIGURED",
          message: "Online enquiries are not connected yet. Please send your details on WhatsApp or call us — we have prepared your message.",
        },
        503,
      );
    }
    console.error("[enquiry] delivery failed", err);
    return json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message: "We could not send your enquiry just now. Please try again, or reach us on WhatsApp or by phone.",
      },
      502,
    );
  }
}
