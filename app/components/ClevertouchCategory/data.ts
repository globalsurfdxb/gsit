import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CT_IMG as IMG, CT_STORE as STORE, CT_CATEGORY } from "@/app/components/ClevertouchProduct/products/shared";
import type { TierRangeData } from "./Sections/TierRange";
import type { DarkCtaData } from "@/app/components/common/Sections/DarkCta";

// Clevertouch category page (/clevertouch-interactive-display-products), from the Clevertouch handoff
// (pages/clevertouch-interactive-display-products/index.html). Links to each display under /store/interactive-displays/clevertouch.

export const CONTACT = "/contact-it-services-dubai";

export const seo = {
  url: CT_CATEGORY,
  title: "Clevertouch Interactive Displays in Dubai & UAE | GS IT",
  description:
    "Clevertouch interactive displays in Dubai from GS IT, an Authorized Clevertouch Partner. Compare CORE, Pro Series 3, IMPACT Lux 2, Edge and more models.",
  image: `${IMG}/presenter-writing-on-a-clevertouch-interactive-display-with.webp`,
  imageAlt: "Presenter writing on a Clevertouch interactive display with a stylus",
};

export const bannerData: BannerData = {
  crumbs: [{ label: "GS IT Store" }, { label: "Interactive Displays" }, { label: "Clevertouch" }],
  tag: "Classroom & Meeting Room Displays",
  heading: "Clevertouch Interactive\n Displays in Dubai & the UAE",
  highlightLast: 6,
  description:
    "GS IT supplies and installs Clevertouch interactive displays in Dubai and across the UAE, with models for classrooms, meeting rooms and high-security sites.",
  backgroundImage: seo.image,
  mobbanner: `${IMG}/mob-clevertouch-category-hero.webp`,
  buttons: [
    { text: "Browse the range", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Book a consultation", icon: "", bgButton: "bg-white", dark: false, href: CONTACT },
  ],
  points: [
    { value: "65–98 in", desc: "Screen sizes across the range" },
    { value: "4K UHD", desc: "Resolution on most models" },
    { value: "50 Points", desc: "Of touch on most models" },
    { value: `${portfolioData.years}+ Years`, desc: "Delivering IT and AV projects" },
  ],
};

export const rangeData: TierRangeData = {
  tag: "Product range",
  heading: "Clevertouch Displays\n Grouped by Tier & Purpose",
  highlightLast: 5,
  subhead:
    "Clevertouch displays combine multi-touch screens, built-in apps and Google access on most models for classrooms and meeting rooms.",
  tiers: [
    {
      id: "entry",
      tab: "Affordable & Everyday Displays",
      title: "Affordable & Everyday Displays",
      text: "Displays for daily teaching and meetings, plus one locked-down model for high-security sites.",
      products: [
        {
          name: "CORE by Clevertouch",
          href: `${STORE}/core`,
          image: `${IMG}/clevertouch-core-interactive-display-front-view.webp`,
          alt: "Clevertouch CORE interactive display, front view",
          specs: ["65, 75 & 86 in", "4K UHD"],
          text: "An affordable classroom option with Android 16, Google EDLA and Clevertouch apps at no extra cost.",
        },
        {
          name: "Pro Series 3",
          href: `${STORE}/pro-series-3`,
          image: `${IMG}/clevertouch-pro-series-3-interactive-display.webp`,
          alt: "Clevertouch Pro Series 3 interactive display, front view",
          specs: ["65, 75, 86 & 98 in", "4K UHD"],
          text: "Fanless, with a 98 in size for larger classrooms or meeting rooms and up to seven years of warranty.",
        },
        {
          name: "Clevertouch SECURE",
          href: `${STORE}/secure`,
          image: `${IMG}/clevertouch-secure-interactive-display-front-view.webp`,
          alt: "Clevertouch SECURE interactive display, front view",
          specs: ["65, 75, 86 & 98 in"],
          text: "Suits defence, finance and government sites, with USB ports locked and WiFi and Bluetooth off.",
        },
      ],
    },
    {
      id: "mid",
      tab: "Mid-Range Collaborative Displays",
      title: "Mid-Range Collaborative Displays",
      text: "IMPACT Lux 2 and IMPACT Lux for interactive lessons and meetings, both with Google EDLA and 50 touch points.",
      products: [
        {
          name: "IMPACT Lux 2",
          href: `${STORE}/impact-lux-2`,
          image: `${IMG}/clevertouch-impact-lux-2-interactive-display-front-view.webp`,
          alt: "Clevertouch IMPACT Lux 2 interactive display, front view",
          specs: ["65, 75 & 86 in", "4K UHD"],
          text: "Designed for interactive lessons, it adds Android 15, WiFi 6E, palm rejection and antibacterial glass.",
        },
        {
          name: "IMPACT Lux",
          href: `${STORE}/impact-lux`,
          image: `${IMG}/clevertouch-impact-lux-interactive-display.webp`,
          alt: "Clevertouch IMPACT Lux interactive display, front view",
          specs: ["65, 75 & 86 in", "4K UHD"],
          text: "An all-in-one touchscreen with Android 13, Google EDLA and 50 touch points for presenting, writing and sharing.",
        },
      ],
    },
    {
      id: "premium",
      tab: "Premium & Workplace Displays",
      title: "Premium & Workplace Displays",
      text: "Meeting room displays with conferencing features and a PC option on both models.",
      products: [
        {
          name: "LUX for Enterprise 2",
          href: `${STORE}/lux-for-enterprise-2`,
          image: `${IMG}/clevertouch-lux-for-enterprise-2-interactive-display-front.webp`,
          alt: "Clevertouch LUX for Enterprise 2 interactive display, front view",
          specs: ["65, 75 & 86 in", "4K UHD"],
          text: "Suits hybrid and remote meetings, with BYOM support and an optional Windows 11 OPS module.",
        },
        {
          name: "Clevertouch Edge",
          href: `${STORE}/edge`,
          image: `${IMG}/clevertouch-edge-interactive-display-front-view.webp`,
          alt: "Clevertouch Edge interactive display, front view",
          specs: ["65, 75 & 86 in", "4K UHD"],
          text: "Turns a meeting room into a video call setup, with a built-in 90° Sony camera that follows voices and faces.",
        },
      ],
    },
  ],
};

export const choosingData: FeatureGridData = {
  tag: "Choosing a display",
  heading: "Match the Display\n to the Room & Its Users",
  highlightLast: 6,
  subhead: "Looking at screen size, apps, security and video meetings early helps you choose a display that suits each room.",
  columns: 4,
  data: [
    {
      icon: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
      title: "Screen Size",
      description: "All models come in 65, 75 and 86 in, and two also offer 98 in.",
    },
    {
      icon: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
      title: "Apps & Google Access",
      description: "Most models carry Google EDLA, giving access to Google Play.",
    },
    {
      icon: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
      title: "Security Rules",
      description: "SECURE locks USB ports and disables WiFi and Bluetooth.",
    },
    {
      icon: '<rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 10.5 5.5-3v9l-5.5-3"/>',
      title: "Video Meetings",
      description: "Edge includes a camera, and LUX for Enterprise 2 supports BYOM.",
    },
  ],
};

export const servicesData: FeatureGridData = {
  tag: "Our services",
  heading: "Installed & Set Up\n by Our AV & IT Teams",
  highlightLast: 6,
  subhead:
    "GS IT's AV and IT teams look after each stage of a Clevertouch project, covering planning, installation, network setup and support.",
  columns: 4,
  data: [
    {
      icon: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
      title: "Room Review",
      description: "We look at each room's size and layout before suggesting a model.",
    },
    {
      icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>',
      title: "Mounting & Programming",
      description: "Our AV team fits mounts or stands and programs each display.",
    },
    {
      icon: '<path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1"/>',
      title: "Network Setup",
      description: "Our IT team connects displays to your network and WiFi.",
    },
    {
      icon: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
      title: "AMC Support",
      description: "Optional AMC covers updates, user queries and fault fixes.",
    },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Clevertouch Display FAQs",
  highlightLast: 2,
  faqData: [
    {
      question: "Does GS IT supply Clevertouch interactive displays in Dubai?",
      answer:
        "Yes. GS IT is an Authorized Clevertouch Partner serving Dubai and the wider UAE. Displays are supplied once you approve our proposal. Our AV team then installs and programs them, and our IT team connects them to your network.",
    },
    {
      question: "Which Clevertouch display suits a classroom?",
      answer:
        "CORE by Clevertouch is the affordable choice for everyday teaching. IMPACT Lux 2 is designed for interactive lessons, with palm rejection and antibacterial glass. Pro Series 3 suits larger rooms, as it is offered in a 98 inch size.",
    },
    {
      question: "Which models are designed for meeting rooms?",
      answer:
        "LUX for Enterprise 2 and Clevertouch Edge are the workplace models. LUX for Enterprise 2 supports BYOM and an optional Windows 11 OPS module. Edge has a built-in 90° Sony camera with voice and face tracking, so a room needs no separate camera.",
    },
    {
      question: "What screen sizes are available?",
      answer:
        "All models in this range come in 65, 75 and 86 inch sizes. Pro Series 3 and Clevertouch SECURE are also offered at 98 inches. We look at room size and seating distance with you before recommending a size.",
    },
    {
      question: "Can these displays run Google apps?",
      answer:
        "Most models are Google EDLA certified, which gives access to Google Play and its apps. This covers CORE, Pro Series 3, IMPACT Lux 2, LUX for Enterprise 2 and Edge. Clevertouch SECURE is the exception and works with an optional Windows OPS PC running your own build.",
    },
    {
      question: "What makes Clevertouch SECURE different?",
      answer:
        "SECURE is designed for defence, finance, government and emergency services. Its USB ports are locked, local saving is blocked, and WiFi and Bluetooth are disabled. It keeps 50-point touch and dual stylus support for whiteboarding.",
    },
    {
      question: "What warranty do Clevertouch displays carry?",
      answer:
        "Clevertouch's standard warranty on interactive displays is five years from purchase, and IMPACT Lux 2, Pro Series 3, LUX for Enterprise 2 and Clevertouch Edge can be covered for up to seven years, depending on the version. Terms vary by region, so we confirm the cover for your order in the UAE in our proposal. While units are under manufacturer warranty, GS IT manages claims and replacements.",
    },
    {
      question: "Do you offer support after installation?",
      answer:
        "Yes, through an optional Annual Maintenance Contract. AMC covers firmware updates, user queries and fault resolution. AMC clients also receive a 10-minute remote response on critical issues.",
    },
  ],
};

export const ctaData: DarkCtaData = {
  tag: "Next step",
  heading: "Need Help Choosing?\n Speak With Our AV Specialists",
  highlightLast: 5,
  text: "Tell us about your rooms and how the displays will be used. We will prepare a proposal with the models we recommend.",
  backgroundImage: `${IMG}/clevertouch-category-cta-background.webp`,
  button: { text: "Book a consultation", href: CONTACT },
  phone: { label: "Call us", text: contactData.phone, href: contactData.phoneHref },
  email: { label: "Email us", text: contactData.email, href: contactData.emailHref },
};
