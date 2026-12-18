import type { Metadata } from "next";
import Index from "../../components/RoomBookingScheduling/Index";
import { canonicalUrl } from "@/app/components/common/site";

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
  return <Index />;
};

export default page;
