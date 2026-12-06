"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useForm, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle, Phone, Send } from "lucide-react";
import { enquirySchema, eventTypes, guestCounts, type Enquiry, type EnquiryInput, type EventType } from "@/lib/validation";
import type { EnquiryResponse } from "@/lib/enquiry-types";
import { whatsappEnquiryLink } from "@/lib/whatsapp";
import { business } from "@/config/business";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Status =
  | { state: "idle" }
  | { state: "success"; name: string }
  | { state: "error"; message: string; showFallback: boolean };

type Props = {
  defaultEventType?: EventType;
  /** Compact spacing for the modal. */
  compact?: boolean;
  onDone?: () => void;
};

const inputBase =
  "block w-full rounded-2xl border bg-white px-4 py-3.5 text-[0.98rem] text-ink placeholder:text-muted/70 " +
  "transition-[border-color,box-shadow] duration-200 outline-none " +
  "focus:border-periwinkle-deep focus:ring-4 focus:ring-periwinkle/30 aria-[invalid=true]:border-coral-deep";

const todayIso = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export function EnquiryForm({ defaultEventType, compact, onDone }: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const inFlight = useRef(false);
  const successRef = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      eventType: (defaultEventType ?? "") as EventType,
      eventDate: "",
      eventLocation: "",
      guestCount: "",
      message: "",
      consent: false as unknown as true,
      company: "",
    },
  });

  const onSubmit = async (data: Enquiry) => {
    if (inFlight.current) return; // prevent duplicate submissions
    inFlight.current = true;
    setStatus({ state: "idle" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => null)) as EnquiryResponse | null;
      if (res.ok && body?.ok) {
        setStatus({ state: "success", name: data.fullName.split(" ")[0] });
        reset();
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (body && !body.ok && body.code === "INVALID" && body.fieldErrors) {
        for (const [field, msgs] of Object.entries(body.fieldErrors)) {
          if (msgs?.[0]) setError(field as keyof EnquiryInput, { message: msgs[0] });
        }
      }
      setStatus({
        state: "error",
        message: body && !body.ok ? body.message : "Something went wrong. Please try again or reach us on WhatsApp.",
        showFallback: !body || body.ok || body.code !== "INVALID",
      });
    } catch {
      setStatus({
        state: "error",
        message: "We couldn't reach our server. Please check your connection, or send your enquiry on WhatsApp.",
        showFallback: true,
      });
    } finally {
      inFlight.current = false;
      requestAnimationFrame(() => alertRef.current?.focus());
    }
  };

  if (status.state === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-5 py-6">
        <span className="grid size-14 place-items-center rounded-full bg-mint text-mint-deep">
          <CircleCheck className="size-7" aria-hidden="true" />
        </span>
        <h3 ref={successRef} tabIndex={-1} className="display-3 outline-none">
          Thank you, {status.name}. Your enquiry has been sent.
        </h3>
        <p className="text-muted">
          We will get back to you on the phone number you shared. If your celebration is soon, you are welcome to
          call us on{" "}
          <a className="font-medium text-ink underline underline-offset-4" href={business.phone.href}>
            {business.phone.display}
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className={buttonClasses("secondary", "md")} onClick={() => setStatus({ state: "idle" })}>
            Send another enquiry
          </button>
          {onDone && (
            <button type="button" className={buttonClasses("periwinkle", "md")} onClick={onDone}>
              Close
            </button>
          )}
        </div>
      </div>
    );
  }

  const fallbackHref = whatsappEnquiryLink(getValues());

  return (
    <form onSubmit={(e) => handleSubmit(onSubmit)(e)} noValidate aria-describedby={id("req")} className={cn("grid gap-5", compact ? "md:gap-4" : "md:gap-6")}>
      <p id={id("req")} className="text-sm text-muted">
        Fields marked <span aria-hidden="true" className="text-coral-deep">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full name" htmlFor={id("fullName")} error={errors.fullName} required>
          <input id={id("fullName")} type="text" autoComplete="name" className={inputBase} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? id("fullName-err") : undefined} {...register("fullName")} />
        </Field>
        <Field label="Phone number" htmlFor={id("phone")} error={errors.phone} required>
          <input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={inputBase} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? id("phone-err") : undefined} {...register("phone")} />
        </Field>
        <Field label="Email address" htmlFor={id("email")} error={errors.email} optional>
          <input id={id("email")} type="email" autoComplete="email" className={inputBase} aria-invalid={!!errors.email} aria-describedby={errors.email ? id("email-err") : undefined} {...register("email")} />
        </Field>
        <Field label="Event type" htmlFor={id("eventType")} error={errors.eventType} required>
          <select id={id("eventType")} className={cn(inputBase, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23252329%22 stroke-width=%221.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10")} aria-invalid={!!errors.eventType} aria-describedby={errors.eventType ? id("eventType-err") : undefined} {...register("eventType")}>
            <option value="">
              Select an event
            </option>
            {eventTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Event date" htmlFor={id("eventDate")} error={errors.eventDate} optional>
          <input id={id("eventDate")} type="date" className={inputBase} aria-invalid={!!errors.eventDate} aria-describedby={errors.eventDate ? id("eventDate-err") : undefined} onFocus={(e) => (e.currentTarget.min = todayIso())} {...register("eventDate")} />
        </Field>
        <Field label="Event location" htmlFor={id("eventLocation")} error={errors.eventLocation} optional>
          <input id={id("eventLocation")} type="text" autoComplete="address-level2" placeholder="e.g. Najafgarh, Dwarka" className={inputBase} aria-invalid={!!errors.eventLocation} aria-describedby={errors.eventLocation ? id("eventLocation-err") : undefined} {...register("eventLocation")} />
        </Field>
      </div>

      <Field label="Estimated guest count" htmlFor={id("guestCount")} error={errors.guestCount} optional>
        <select id={id("guestCount")} className={cn(inputBase, "appearance-none")} {...register("guestCount")}>
          <option value="">Select a range</option>
          {guestCounts.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message / event requirements" htmlFor={id("message")} error={errors.message} optional>
        <textarea id={id("message")} rows={compact ? 3 : 4} placeholder="Tell us about your celebration, ideas and anything we should know." className={cn(inputBase, "resize-y")} aria-invalid={!!errors.message} aria-describedby={errors.message ? id("message-err") : undefined} {...register("message")} />
      </Field>

      {/* Honeypot — visually hidden, ignored by assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("company")}>Company</label>
        <input id={id("company")} type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div>
        <label htmlFor={id("consent")} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
          <input id={id("consent")} type="checkbox" className="mt-1 size-5 shrink-0 cursor-pointer rounded accent-[var(--color-periwinkle-deep)]" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? id("consent-err") : undefined} {...register("consent")} />
          <span>
            I agree that The Royal Event Empire may contact me by phone, WhatsApp or email about this enquiry, as described in the{" "}
            <Link href="/privacy-policy" className="font-medium text-ink underline underline-offset-4">
              Privacy Policy
            </Link>
            . <span aria-hidden="true" className="text-coral-deep">*</span>
          </span>
        </label>
        {errors.consent && <ErrorText id={id("consent-err")}>{errors.consent.message}</ErrorText>}
      </div>

      {status.state === "error" && (
        <div ref={alertRef} tabIndex={-1} role="alert" className="rounded-2xl border border-coral/50 bg-coral/10 p-4 outline-none">
          <p className="flex items-start gap-2 text-sm font-medium text-ink">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-coral-deep" aria-hidden="true" />
            {status.message}
          </p>
          {status.showFallback && (
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={fallbackHref} target="_blank" rel="noopener noreferrer" className={buttonClasses("periwinkle", "sm")}>
                <WhatsAppIcon className="size-4" />
                Send on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={business.phone.href} className={buttonClasses("secondary", "sm")}>
                <Phone className="size-4" aria-hidden="true" />
                Call {business.phone.display}
              </a>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={isSubmitting} aria-disabled={isSubmitting} className={buttonClasses("primary", "lg", "w-full sm:w-auto")}>
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
              <span>Sending…</span>
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden="true" />
              <span>Send Enquiry</span>
            </>
          )}
        </button>
        <p className="text-sm text-muted">
          Prefer chatting?{" "}
          <a href={whatsappEnquiryLink({})} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
            Enquire on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
      <p aria-live="polite" className="sr-only">
        {isSubmitting ? "Sending your enquiry" : ""}
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  required,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: FieldError;
  required?: boolean;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-coral-deep">
            *
          </span>
        )}
        {optional && <span className="ml-1.5 font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error?.message && <ErrorText id={`${htmlFor}-err`}>{error.message}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1 flex items-center gap-1.5 text-sm text-coral-deep">
      <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}
