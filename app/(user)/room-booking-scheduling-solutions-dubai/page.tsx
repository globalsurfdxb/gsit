import type { Metadata } from "next";
import Index from "../../components/RoomBookingScheduling/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/RoomBookingScheduling/data";

// Same metadata the CMS page had: its SEO fields were empty, so only the page name is used as the title
// and the descriptions stay empty (no fallback to the site-wide default description).
const title = "Room Booking & Scheduling Solutions";

export const metadata: Metadata = {
  title,
  description: "",
  alternates: { canonical: canonicalUrl("/room-booking-scheduling-solutions-dubai") },
  openGraph: { title, description: "" },
  twitter: { title, description: "" },
  robots: { index: false, follow: false },
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/room-booking-scheduling-solutions-dubai", faqHeaderData.faqData) }} />
      <Index />
    </>
  );
};

export default page;
