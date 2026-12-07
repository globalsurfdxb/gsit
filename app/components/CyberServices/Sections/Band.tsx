import type { ReactNode } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { Head } from "../types";

// White section with the site's bordered section header, then the section's own content and small print
export default function Band({ id, head, note, children }: { id?: string; head: Head; note?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={head} variant="defaultBorder" subtitleClass="max-w-[60ch]" />
        <div className="mt-52">{children}</div>
        {note && <Note text={note} />}
      </div>
    </section>
  );
}

export function Note({ text }: { text: string }) {
  return <p className="mt-6 text-[14px] leading-[1.55] text-paragraph/85">{text}</p>;
}
