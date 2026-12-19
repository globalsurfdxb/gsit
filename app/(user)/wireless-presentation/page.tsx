import type { Metadata } from "next";
import Index from "../../components/WirelessPresentation/Index";
import { canonicalUrl } from "@/app/components/common/site";

const socialTitle = "Wireless Screen Sharing for Dubai Meeting Rooms | GS IT";
const socialDescription =
  "Share content from compatible laptops and mobile devices without a wired display connection. Explore wireless presentation solutions for your meeting rooms.";
// The mobile banner (716×724, its real size)
const ogImage = {
  url: "https://gsit-pink.vercel.app/assets/images/wireless-presetation/wireless-presentationmob1.jpeg",
  width: 716,
  height: 724,
  type: "image/jpeg",
  alt: "Laptop and wall-mounted display in a wireless presentation meeting room",
};

export const metadata: Metadata = {
  title: "Wireless Presentation Systems in Dubai | GS IT",
  description:
    "GS IT supplies, installs and supports wireless presentation systems in Dubai for meeting rooms, with secure screen sharing and BYOM integration. Get a quote.",
  alternates: { canonical: canonicalUrl("/wireless-presentation") },
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_AE",
    url: "https://www.gs-it.ae/wireless-presentation",
    title: socialTitle,
    description: socialDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
  },
};

const page = async () => {
    return <Index />;
};

export default page;
