import type { Metadata } from "next";
import AudioVideoCabling from "@/app/components/Cabling/AudioVideoCabling";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { audioVideoCablingData } from "@/app/components/Cabling/AudioVideoCabling/data";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/audio-video-cabling") },
};

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/audio-video-cabling", audioVideoCablingData.faq.faqData) }} />
      <AudioVideoCabling />
    </>
  );
}
