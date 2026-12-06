import { PencilLine } from "lucide-react";
import { showContentPlaceholders } from "@/config/business";

/**
 * Visible, clearly-marked slot for content only the business owner can supply
 * (owner story, history...). Hidden when NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS=false.
 */
export function ContentPlaceholder({ title, hint, configPath }: { title: string; hint: string; configPath: string }) {
  if (!showContentPlaceholders) return null;
  return (
    <div className="rounded-[1.75rem] border-2 border-dashed border-periwinkle/70 bg-white/50 p-7">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-periwinkle-deep">
        <PencilLine className="size-4" aria-hidden="true" />
        Content to be added by the business owner
      </p>
      <p className="mt-3 font-serif text-2xl">{title}</p>
      <p className="mt-2 text-sm text-muted">{hint}</p>
      <p className="mt-3 font-mono text-xs text-muted">Edit: {configPath}</p>
    </div>
  );
}
