"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

export function PromoBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative flex items-center justify-center gap-2 bg-primary px-4 py-2 text-center text-xs font-medium text-primary-foreground sm:text-sm">
      <p>
        Free shipping on orders over ${SITE_CONFIG.shipping.freeShippingThreshold} &middot; New customers save 10%
        with code <span className="font-semibold">WELCOME10</span>
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss banner"
        className="absolute right-3 flex size-5 items-center justify-center rounded-full transition-colors hover:bg-primary-foreground/20"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
