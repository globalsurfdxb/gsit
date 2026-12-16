import type { ReactNode } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { Linked } from "@/app/components/common/TextLinks";
import type { Head, Links } from "../types";

// White section with the site's bordered section header, then the section's own content and small print
export default function Band({ id, head, note, noteLinks, children }: { id?: string; head: Head; note?: string; noteLinks?: Links; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={head} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <div className="mt-52">{children}</div>
        {note && <Note text={note} links={noteLinks} />}
      </div>
    </section>
  );
}

// links: phrases in the note that link to another page (underlined, blue)
export function Note({ text, links }: { text: string; links?: Links }) {
  return (
    <p className="mt-6 text-[14px] leading-[1.55] text-paragraph/85">
      {links ? <Linked value={{ text, links }} className="text-primary underline underline-offset-[3px] hover:no-underline" /> : text}
    </p>
  );
}
