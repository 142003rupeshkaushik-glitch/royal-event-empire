import { z } from "zod";

export const eventTypes = [
  "Wedding",
  "Wedding Decoration",
  "Haldi",
  "Mehendi",
  "Engagement",
  "Reception",
  "Birthday",
  "Corporate Event",
  "Other",
] as const;
export type EventType = (typeof eventTypes)[number];

export const guestCounts = [
  "Under 50",
  "50 – 100",
  "100 – 250",
  "250 – 500",
  "500+",
  "Not sure yet",
] as const;

/** Indian mobile (+91 / 0 prefix optional) or any international number with 8–15 digits. */
const phonePattern = /^(?:(?:\+?91|0)?[6-9]\d{9}|\+\d{8,15})$/;

const optionalText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer`)
    .optional()
    .or(z.literal(""));

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "Name must be 80 characters or fewer"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .transform((v) => v.replace(/[\s\-()]/g, ""))
    .refine((v) => phonePattern.test(v), "Please enter a valid phone number, e.g. 98765 43210"),
  email: z
    .string()
    .trim()
    .max(120)
    .refine((v) => v === "" || z.email().safeParse(v).success, "Please enter a valid email address")
    .optional(),
  eventType: z.enum(eventTypes, { message: "Please choose an event type" }),
  eventDate: z
    .string()
    .trim()
    .optional()
    .refine((v) => {
      if (!v) return true;
      const d = new Date(`${v}T23:59:59`);
      return !Number.isNaN(d.getTime()) && d.getTime() >= Date.now() - 24 * 60 * 60 * 1000;
    }, "Please choose a date that is today or later"),
  eventLocation: optionalText(120, "Location"),
  guestCount: z.enum(guestCounts).optional().or(z.literal("")),
  message: optionalText(1500, "Message"),
  consent: z.literal(true, { message: "Please agree so we can contact you about your enquiry" }),
  /** Honeypot — must stay empty. Hidden from people, often filled by bots. */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
