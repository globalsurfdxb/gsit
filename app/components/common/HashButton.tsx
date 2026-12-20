"use client";

import type { ReactNode } from "react";
import { useLenis, type LenisContextType } from "@/app/components/common/Layout/LenisProvider";

// Same-page link ("#…") as a button, so no address shows at the bottom of the window on hover.
// The target goes in data-href (read by the page-wide enquiry and popup handlers); a click scrolls to it.
export default function HashButton({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  const { scrollTo }: LenisContextType = useLenis();
  return (
    <button
      type="button"
      data-href={href}
      className={`cursor-pointer text-left ${className}`}
      onClick={() => {
        const el = document.getElementById(href.slice(1));
        if (el) scrollTo(el);
      }}
    >
      {children}
    </button>
  );
}
