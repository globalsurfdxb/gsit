import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import { OS_IMG as IMG, OS_STORE as STORE } from "@/app/components/OneScreenProduct/products/shared";
import type { TierRangeData } from "@/app/components/ClevertouchCategory/Sections/TierRange";
import { onescreenEnquiry } from "@/app/components/OneScreenProduct/enquiry";

// OneScreen category page (/onescreen-interactive-display-products), from the OneScreen handoff
// (OneScreen_Production/onescreen-interactive-display-products.html). Links to each touchscreen and LED wall page.

const LED = "/store/led-video-walls/onescreen";

export const seo = {
  url: "/onescreen-interactive-display-products",
  title: "OneScreen Touchscreens & LED Video Walls in Dubai | GS IT",
  description:
    "Browse OneScreen interactive touchscreens and LED video walls in Dubai with GS IT. Core, TL7, Wandr, All-in-One, Poster, Foldable and Modular models.",
  // No mobile banner, so the share image is the desktop banner (1850 × 850)
  image: `${IMG}/presenter-showing-a-onescreen-display-in-a-meeting-room.jpg`,
  imageWidth: 1850,
  imageHeight: 850,
  imageType: "image/jpeg",
  imageAlt: "Presenter showing a OneScreen display in a meeting room",
};

export const bannerData: BannerData = { 
  tag: "For Business & Education",
  heading: "Touchscreens & LED Walls\n From the OneScreen Range",
  highlightLast: 4,
  description:
    "The range stretches between a 32″ touchscreen on wheels and LED walls large enough for an auditorium. GS IT brings each model to schools and businesses across the UAE, with genuine products and installation by our own team.",
  backgroundImage: seo.image,
  mobbanner: seo.image, // no separate mobile banner in the handoff
  buttons: [
    { text: "Browse the range", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#range", hideUrl: true },
    { text: "Book a consultation", icon: "", bgButton: "bg-white", dark: false, href: "#enquiry", hideUrl: true },
  ],
  points: [
    { value: "32–105 in", desc: "Touchscreen sizes" },
    { value: "5120 × 2160", desc: "Top touchscreen resolution" },
    { value: "0.94 mm", desc: "Finest LED pixel pitch" },
    { value: "217 in", desc: "Largest ready-made LED wall" },
  ],
};

export const rangeData: TierRangeData = {
  tabs: true,
  tag: "Models",
  heading: "The OneScreen Lineup",
  highlightLast: 1,
  subhead: "Whether the space is a small huddle room or a packed auditorium, the lineup has a OneScreen model sized for it.",
  tiers: [
    {
      id: "touchscreens",
      tab: "Interactive Touchscreens",
      title: "Interactive Touchscreens",
      text: "",
      products: [
        {
          name: "Touchscreen Core",
          href: `${STORE}/touchscreen-core`,
          image: `${IMG}/touchscreen-core-interactive-touchscreen-card.jpg`,
          alt: "OneScreen Touchscreen Core interactive touchscreen",
          specs: ["65″–98″", "Education"],
          text: "A 4K classroom board with AI teaching apps and Google EDLA on most sizes, priced for schools.",
        },
        {
          name: "Touchscreen TL7",
          href: `${STORE}/touchscreen-tl7`,
          image: `${IMG}/touchscreen-tl7-interactive-touchscreen-card.jpg`,
          alt: "OneScreen Touchscreen TL7 interactive touchscreen",
          specs: ["55″–105″", "Education", "Business"],
          text: "Zero-bonded touch in education and business versions, up to 5120 × 2160 on the 105″.",
        },
        {
          name: "Wandr",
          href: `${STORE}/wandr`,
          image: `${IMG}/wandr-portable-touchscreen-on-its-stand-card.jpg`,
          alt: "OneScreen Wandr portable touchscreen on its stand",
          specs: ["32″", "Education", "Hospitality"],
          text: "Rolls between lobbies, guest areas and classrooms on battery, with a tilting 4K screen.",
        },
      ],
    },
    {
      id: "led",
      tab: "LED Video Walls",
      title: "LED Video Walls",
      text: "",
      products: [
        {
          name: "LED All-in-One",
          href: `${LED}/led-all-in-one`,
          image: `${IMG}/led-all-in-one-video-wall-card.jpg`,
          alt: "OneScreen LED All-in-One video wall",
          specs: ["136″–217″", "Education", "Business"],
          text: "Ready-made COB walls for halls, with sound and control built in.",
        },
        {
          name: "LED Digital Poster",
          href: `${LED}/led-digital-poster`,
          image: `${IMG}/led-digital-poster-card.jpg`,
          alt: "OneScreen LED Digital Poster",
          specs: ["70.5″", "Education", "Business"],
          text: "Wheeled portrait signage for entrances that joins a larger wall.",
        },
        {
          name: "LED Foldable",
          href: `${LED}/led-foldable`,
          image: `${IMG}/led-foldable-video-wall-card.jpg`,
          alt: "OneScreen LED Foldable video wall",
          specs: ["110″ · 138″", "Education", "Business"],
          text: "Folds on its stand to travel between halls and event venues.",
        },
        {
          name: "LED Modular",
          href: `${LED}/led-modular`,
          image: `${IMG}/led-modular-video-wall-module-card.jpg`,
          alt: "OneScreen LED Modular video wall module",
          specs: ["27″ · 54″ cabinets", "Education", "Business"],
          text: "Built with 27″ and 54″ cabinets to fit the site, down to 0.94 mm.",
        },
      ],
    },
  ],
};

export const roomsData: FeatureGridData = {
  gradient: true,
  tag: "Space Planning",
  heading: "Models by Room Type",
  highlightLast: 2,
  subhead: "Find the right screen for the room you are fitting out.",
  data: [
    {
      icon: '<path d="M3 5h18v11H3z"/><path d="M8 20h8M12 16v4"/>',
      title: "Classrooms",
      description: "Core and the TL7 education version bring whiteboarding, lesson apps and student screen sharing to the front of the room.",
    },
    {
      icon: '<rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 10.5 5.5-3v9l-5.5-3"/>',
      title: "Meeting Rooms",
      description: "The TL7 business version adds OneScreen Hype for video calls, and an optional OPS PC brings Windows to the panel.",
    },
    {
      icon: '<path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/><path d="M2 21h20M10 21v-5h4v5"/>',
      title: "Reception & Lobbies",
      description: "Wandr greets visitors from a rolling stand, while the Digital Poster shows notices at the entrance.",
    },
    {
      icon: '<rect x="3" y="3" width="18" height="10" rx="1"/><path d="M6 17h2M11 17h2M16 17h2M6 21h2M11 21h2M16 21h2"/>',
      title: "Halls & Auditoriums",
      description: "Ready-made walls up to 217″ or modular builds sized to the space carry content to a seated audience.",
    },
    {
      icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
      title: "Events & Roadshows",
      description: "Foldable walls travel on their own stand, and Posters cascade into a temporary wall at the venue.",
    },
    {
      icon: '<path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11z"/>',
      title: "Clinics & Care Areas",
      description: "Care teams get Wandr Medical, a rolling screen for announcements and schedules that ships with a remote.",
    },
  ],
};

export const guideData: FeatureGridData = {
  plain: true,
  tag: "Buying guide",
  heading: "What to Weigh\n Before Choosing a Model",
  highlightLast: 4,
  subhead: "A quick look at the space and its users narrows the choice.",
  columns: 4,
  data: [
    {
      icon: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
      title: "Audience & Distance",
      description: "Touchscreens suit groups working at the screen, and LED walls suit audiences watching from further back.",
    },
    {
      icon: '<rect x="5" y="3" width="14" height="12" rx="1.5"/><path d="M12 15v4M8 21h8"/><circle cx="8" cy="21" r=".5"/><circle cx="16" cy="21" r=".5"/>',
      title: "Fixed or Mobile",
      description: "Wandr runs on battery, the Poster and Foldable roll on their bases, and carts move Core or TL7 between rooms.",
    },
    {
      icon: '<path d="M9 11V5a2 2 0 0 1 4 0v6M13 10a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-.5A5.5 5.5 0 0 1 4 14.5V12a2 2 0 0 1 4 0"/>',
      title: "Interaction",
      description: "Touch comes standard on the touchscreens and as an option on LED All-in-One.",
    },
    {
      icon: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
      title: "Apps & Content",
      description: "Apps come free for a first year with touchscreens, and LED walls include a year of Cloud Studio.",
    },
  ],
};

export const servicesData: FeatureGridData = {
  tag: "Our services",
  heading: "Fitted & Configured\n by GS IT Across the UAE",
  highlightLast: 5,
  subhead: "Touchscreens and LED walls need different installation work, and our team handles both.",
  columns: 4,
  data: [
    {
      icon: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
      title: "Touchscreen Mounting",
      description: "Panels go on VESA wall mounts or mobile carts at a height that suits users.",
    },
    {
      icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>',
      title: "LED Wall Assembly",
      description: "Modules, stands and brackets are assembled and aligned on site.",
    },
    {
      icon: '<path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1"/>',
      title: "Network & Casting",
      description: "We connect screens to Wi-Fi or LAN and set up wireless sharing.",
    },
    {
      icon: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
      title: "Handover Training",
      description: "Staff receive a walkthrough of the screens and apps before we leave.",
    },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Questions About the Range",
  highlightLast: 2,
  faqData: [
    {
      question: "Which OneScreen touchscreen suits a classroom?",
      answer:
        "Touchscreen Core is the budget-friendly classroom choice, with Android 14, AI teaching apps and Google EDLA on the 65″, 75″ and 86″. TL7 Education adds LearningHub and larger sizes up to 105″.",
    },
    {
      question: "Which OneScreen models fit meeting rooms?",
      answer:
        "TL7 Business is the meeting room model, with OneScreen Hype for multi-party calls. An OPS PC adds Windows when the room runs desktop software.",
    },
    {
      question: "Can OneScreen touchscreens run Windows?",
      answer:
        "Core and TL7 both have an OPS slot for the OPS PC i5 or i7 11th Gen modules. LED All-in-One offers an optional i5 Windows module of its own.",
    },
    {
      question: "Which LED video wall can move between rooms?",
      answer:
        "LED Foldable folds on its stand, and the LED Digital Poster rolls on a wheeled base. LED All-in-One can also use a mobile bracket.",
    },
    {
      question: "What is OneScreen Wandr used for?",
      answer:
        "Wandr is a 32″ touchscreen with a 4 to 6 hour battery on a height-adjustable rolling stand. It suits reception areas, guest spaces and classrooms that need a screen without a wall mount.",
    },
    {
      question: "How is content scheduled on OneScreen LED walls?",
      answer:
        "Cloud Studio handles content, scheduling, devices and notifications, and its 200+ pre-built templates help teams prepare their own content. It is free for one year with OneScreen LED walls. GS IT can also take on content creation for your walls when your team needs support.",
    },
    {
      question: "Do OneScreen LED walls support touch?",
      answer: "Optional multi-point infrared touch is available on LED All-in-One.",
    },
    {
      question: "What pixel pitches are available?",
      answer:
        "Finest is 0.94 mm on LED Modular, which also offers 1.25, 1.56 and 1.88 mm. LED All-in-One uses 1.25–1.875 mm depending on size, LED Foldable uses 1.2 or 1.5 mm, and the Digital Poster uses 1.875 mm.",
    },
  ],
};

export const ctaData = onescreenEnquiry({
  tag: "Next step",
  heading: "Shortlist a Model\n With the GS IT Team",
  highlightLast: 4,
  intro: "Share your room sizes and how the screens will be used. Our team replies with recommended models and a proposal.",
  page: "onescreen-interactive-display-products",
});
