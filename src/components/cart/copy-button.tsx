"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** Copies one payment value, so nobody retypes an account number or wallet address. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Copy ${label}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          // No clipboard access: the value is on screen to select by hand.
        }
      }}
      className="inline-flex shrink-0 items-center gap-1 border border-option-border px-2 py-1 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-brand-red"
    >
      {copied ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
