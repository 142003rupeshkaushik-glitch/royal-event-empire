export type EnquiryErrorCode = "INVALID" | "RATE_LIMITED" | "NOT_CONFIGURED" | "DELIVERY_FAILED" | "BAD_REQUEST";

export type EnquiryResponse =
  | { ok: true }
  | {
      ok: false;
      code: EnquiryErrorCode;
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };
