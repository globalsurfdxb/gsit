"use client";

import { usePathname } from "next/navigation";
import { professionalServiceSchema, BUSINESS_SCHEMA_EXCLUDED } from "./businessSchema";

// The GS IT ProfessionalService schema, printed once by the shared layout as its own JSON-LD block.
// A client component only to read the path; it is still in the server HTML that search engines get.
export default function BusinessJsonLd() {
  const pathname = usePathname() ?? "/";
  const excluded = BUSINESS_SCHEMA_EXCLUDED.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (excluded) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema).replace(/</g, "\\u003c") }}
    />
  );
}
