"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { business } from "@/config/business";
import type { EventType } from "@/lib/validation";

type EnquiryContextValue = { openEnquiry: (eventType?: EventType) => void };

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}

/**
 * Global enquiry modal. Uses a native <dialog> (showModal) for focus trapping,
 * Escape-to-close and an inert background. Lives in the root layout, so it is
 * never hidden by route-level <Activity>.
 */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [eventType, setEventType] = useState<EventType | undefined>();
  // Changing the key remounts the form so the pre-selected event type applies.
  const [formKey, setFormKey] = useState(0);
  const pathname = usePathname();

  const openEnquiry = useCallback((type?: EventType) => {
    setEventType(type);
    setFormKey((k) => k + 1);
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) document.documentElement.style.overflow = "";
  }, [open]);

  // Close when the route changes (e.g. clicking the Privacy Policy link inside).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="enquiry-modal-title"
        onClose={close}
        onClick={(e) => {
          // Click on the backdrop (outside the panel) closes the dialog.
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto h-dvh max-h-dvh w-full max-w-none bg-transparent p-0 backdrop:bg-ink/60 sm:h-auto sm:max-h-[92dvh] sm:max-w-2xl"
      >
        {open && (
          <div className="relative flex h-full flex-col overflow-y-auto bg-cream-soft px-5 pb-8 pt-6 shadow-2xl animate-fade-up [animation-duration:0.45s] sm:rounded-[2rem] sm:px-10 sm:pb-10 sm:pt-9">
            <div className="mb-6 flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow mb-3">Plan your event</p>
                <h2 id="enquiry-modal-title" className="display-3">
                  Tell us about your celebration
                </h2>
                <p className="mt-2 text-muted">
                  Share a few details and we will get back to you. Or call{" "}
                  <a href={business.phone.href} className="font-medium text-ink underline underline-offset-4">
                    {business.phone.display}
                  </a>
                  .
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-ink hover:text-cream"
                aria-label="Close enquiry form"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <EnquiryForm key={formKey} defaultEventType={eventType} compact onDone={close} />
          </div>
        )}
      </dialog>
    </EnquiryContext.Provider>
  );
}
