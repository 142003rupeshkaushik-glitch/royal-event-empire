"use client";

import type { ReactNode } from "react";
import { useEnquiry } from "@/components/forms/EnquiryModal";
import { buttonClasses, ButtonArrow, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import type { EventType } from "@/lib/validation";

type Props = {
  children: ReactNode;
  eventType?: EventType;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  arrow?: boolean;
  icon?: ReactNode;
  onOpen?: () => void;
};

/**
 * Opens the enquiry modal. Rendered as a real link to the contact form, so it
 * still works before hydration, with JavaScript disabled, or when opened in a
 * new tab.
 */
export function EnquiryButton({ children, eventType, variant = "primary", size = "md", className, arrow = true, icon, onOpen }: Props) {
  const { openEnquiry } = useEnquiry();
  return (
    <a
      href="/contact#enquiry-form"
      aria-haspopup="dialog"
      className={buttonClasses(variant, size, className)}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onOpen?.();
        openEnquiry(eventType);
      }}
    >
      {icon}
      <span>{children}</span>
      {arrow && <ButtonArrow />}
    </a>
  );
}
