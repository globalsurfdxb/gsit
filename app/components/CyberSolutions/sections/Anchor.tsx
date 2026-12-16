import type { ReactNode } from "react";

// Wraps a shared section that takes no id, so in-page links (#faq, #contact) can reach it
export default function Anchor({ id, children }: { id?: string; children: ReactNode }) {
  return id ? (
    <div id={id} className="scroll-mt-8">
      {children}
    </div>
  ) : (
    <>{children}</>
  );
}
