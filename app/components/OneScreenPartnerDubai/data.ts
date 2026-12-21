import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureDataType } from "@/app/components/common/Sections/FeatureCards";
import type { ServiceListData } from "./Sections/ServiceList";
import { onescreenEnquiry } from "@/app/components/OneScreenProduct/enquiry";
import type { KpiTrustData } from "@/app/components/MaxhubPartnerDubai/Sections/KpiTrust";
import type { CategoryCardsData } from "@/app/components/ClevertouchPartnerDubai/Sections/CategoryCards";

// OneScreen partner page (/onescreen-partner-dubai), from the OneScreen handoff
// (OneScreen_Production/onescreen-partner-dubai.html)
const IMG = "/assets/images/onescreen";
const CATEGORY = "/onescreen-interactive-display-products";

export const seo = {
  title: "OneScreen Partner in Dubai & the UAE | GS IT",
  description:
    "GS IT is a OneScreen partner in Dubai, supplying and installing OneScreen touchscreens and LED video walls for schools and businesses in the UAE.",
  image: `${IMG}/teacher-solving-an-equation-on-a-onescreen-touchscreen-in-a-clas.jpg`,
  // Share image: no mobile banner, so the desktop banner (1853 × 849)
  ogImage: `${IMG}/teacher-solving-an-equation-on-a-onescreen-touchscreen-in-a-clas.jpg`,
  ogAlt: "Teacher solving an equation on a OneScreen touchscreen in a classroom",
};

export const bannerData: FeatureItem = {
  tag: "OneScreen partner in Dubai",
  heading: "OneScreen in the UAE\n Supply, Setup & Support",
  highlightLast: 3,
  description:
    "Lessons and meetings flow better when the display screen works the way people expect. As a OneScreen partner in Dubai, GS IT supplies and fits the OneScreen model that suits your rooms, anywhere in the UAE.",
  backgroundImage: seo.image,
  backgroundImageAlt: seo.ogAlt,
  mobbanner: seo.image,
  mobbannerAlt: seo.ogAlt,
  buttons: [
    { text: "Book a free consultation", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#enquiry", hideUrl: true },
    { text: "View the range", icon: "", bgButton: "bg-white", dark: false, href: "#range", hideUrl: true },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "serving UAE organizations" },
    { value: `${portfolioFormatted.clients}+`, desc: "clients supported" },
    { value: `${portfolioData.google_score}/5`, desc: "average Google rating" },
  ],
};

export const whyOneScreenData: BentoData = {
  tag: "Why OneScreen",
  heading: "Core Strengths\n Across Models",
  highlightLast: 2,
  subhead:
    "Founded in 2012, OneScreen pairs durable display hardware with familiar, built-in software to keep your collaborative spaces productive.",
  data: [
    {
      variant: "photo",
      image: `${IMG}/teacher-and-student-writing-equations-on-a-onescreen-touchscreen.jpg`,
      alt: "Teacher and student writing equations on a OneScreen touchscreen",
      title: "Natural Touch Writing",
      dim: "Zero-bonded IR on TL7 & Core",
      text: ["Zero-bonded infrared touch gives ink a direct, accurate feel on OneScreen's wall-mounted touchscreens."],
    },
    {
      variant: "dark",
      big: "0.94 mm",
      title: "finest LED pixel pitch",
      dim: "",
      text: ["LED Modular walls reach a 0.94 mm pitch, and chip-on-board flip-chip LEDs guard the surface against moisture, dust, static and collision."],
      note: "Pitch and surface type vary by model.",
    },
    {
      variant: "light",
      title: "Google EDLA on Core",
      dim: "Google services on the panel",
      text: ["Certification gives the 65″, 75″ and 86″ Touchscreen Core direct access to Google Play services, Drive, Voice Assistant and Workspace."],
      chips: ["Google Play", "Google Drive", "Workspace", "Voice Assistant"],
      note: "Wandr also runs Android 13 with EDLA.",
    },
  ],
};

export const rangeData: CategoryCardsData = {
  tag: "Product categories",
  heading: "Explore the OneScreen\n Display Families",
  highlightLast: 3,
  subhead:
    "OneScreen covers interactive screens for teaching and meetings as well as large-format LED displays for halls, lobbies and events.",
  items: [
    {
      image: `${IMG}/touchscreen-tl7-interactive-touchscreen.jpg`,
      alt: "OneScreen Touchscreen TL7 interactive touchscreen",
      kicker: "Classrooms, Offices & Hospitality · 32–105 in",
      title: "Interactive Touchscreens",
      text: "Touch panels with onboard apps help teachers and teams write, share and present on one screen.",
      href: `${CATEGORY}#tier-touchscreens`,
    },
    {
      image: `${IMG}/led-all-in-one-video-wall-screen.jpg`,
      alt: "OneScreen LED All-in-One video wall",
      kicker: "Lobbies, Halls & Events · Fixed, Modular & Portable",
      title: "LED Video Walls",
      text: "Chip-on-board and foldable LED walls bring announcements, video and live content to large audiences.",
      href: `${CATEGORY}#tier-led`,
    },
  ],
};

export const softwareData: FeatureDataType = {
  tag: "Software & support",
  heading: "Teaching & IT Tools\n Bundled With Touchscreens",
  highlightLast: 3,
  subhead: "Teaching, sharing and device control tools are free for the first year with a touchscreen purchase.",
  columns: 4,
  strip: {
    title: "Cloud Studio for LED Walls",
    text: "OneScreen LED video walls come with one free year of Cloud Studio for signage content, scheduling and device alerts.",
  },
  data: [
    {
      image: `${IMG}/write-whiteboard-on-a-touchscreen.jpg`,
      alt: "OneScreen Write whiteboard on a touchscreen",
      title: "OneScreen Write",
      text: "Annotation tools link to cloud drives and a built-in browser, with several pen types and text recognition.",
    },
    {
      image: `${IMG}/share-on-a-laptop-and-phone.jpg`,
      alt: "OneScreen Share on a laptop and phone",
      title: "OneScreen Share",
      text: "Phones and laptops mirror to the panel, and users can take remote control from their own device.",
    },
    {
      image: `${IMG}/quizwiz-quiz-builder.jpg`,
      alt: "OneScreen QuizWiz quiz builder",
      title: "QuizWiz",
      text: "AI builds quizzes from trusted content and connects with Google Drive and Google Forms.",
    },
    {
      image: `${IMG}/central-device-management-dashboard.jpg`,
      alt: "OneScreen Central device management dashboard",
      title: "OneScreen Central",
      text: "IT staff control settings, data, policies and applications for a fleet of touchscreens.",
    },
  ],
};

export const servicesData: ServiceListData = {
  tag: "Our services",
  heading: "How We Run\n OneScreen Projects",
  highlightLast: 2,
  subhead: "We manage the full installation in-house, which keeps timelines predictable and quality consistent.",
  data: [
    {
      icon: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
      title: "Site Assessment & Demo",
      description: "We review the space, and a live demo can be arranged before you commit.",
    },
    {
      icon: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
      title: "Product Supply",
      description: "Approved OneScreen models are ordered and delivered to your site.",
    },
    {
      icon: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
      title: "Mounting & Programming",
      description: "Our team fixes walls, stands or carts in place and configures each display.",
    },
    {
      icon: '<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8 15.5a5.5 5.5 0 0 1 8 0"/><circle cx="12" cy="19" r="1"/>',
      title: "Network Connection",
      description: "We connect the screens to your wired and wireless network.",
    },
    {
      icon: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
      title: "License Reminders",
      description: "You hear from us before app subscriptions or warranties lapse.",
    },
    {
      icon: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
      title: "Warranty Claims",
      description: "GS IT handles claims and replacements with OneScreen while units remain under warranty.",
    },
  ],
};

export const whyData: KpiTrustData = {
  tag: "Why GS IT",
  heading: "A Partner Trusted\n Across UAE Projects",
  highlightLast: 3,
  subhead:
    `Over ${portfolioData.years} years of UAE projects have given our team a clear sense of what works in classrooms, boardrooms and halls.`,
  kpis: [
    {
      icon: '<path d="M12 2 2 7l10 5 10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
      title: "Multi-Discipline Expertise",
      text: "Expertise in IT, AV, ELV and security means related issues are handled without bringing in extra vendors.",
    },
    {
      icon: '<path d="M3 9 12 4l9 5-9 5z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
      title: "Education & Corporate Projects",
      text: "We advise schools, universities and businesses on classroom, meeting room and venue screens.",
    },
    {
      icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
      title: "Display Upkeep Through AMC",
      text: "Clients on an AMC get firmware updates, answers to user queries and fault resolution from our support team.",
    },
  ],
  trust: [
    { value: "98%", label: "client retention rate" },
    { value: "CTS & ANP", label: "AVIXA-certified AV engineers" },
    { value: `${portfolioData.employees}+`, label: "in-house specialists" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common OneScreen\n Queries",
  highlightLast: 1,
  faqData: [
    {
      question: "Is GS IT a OneScreen partner in Dubai?",
      answer:
        "Yes. GS IT is a OneScreen partner in Dubai and supplies OneScreen touchscreens and LED video walls to clients across the UAE. Our team also installs and configures them.",
    },
    {
      question: "Can OneScreen LED walls be bought on subscription?",
      answer:
        "Subscription is available on OneScreen LED walls, with hardware and software renewed at 3-year intervals, an advanced warranty and a price lock. GS IT can set out the subscription and outright purchase options together in the proposal.",
    },
    {
      question: "Is OneScreen software free to use?",
      answer:
        "For the first year, the software, apps and tools are free with a OneScreen touchscreen. After that, you can continue a subscription for the apps your staff use most, and LED video walls include one year of Cloud Studio.",
    },
    {
      question: "What warranty applies to OneScreen hardware?",
      answer:
        "Hardware carries a three-year standard warranty from the purchase date, and an extension to five years can be bought before it expires. Video walls can be extended by one additional year. Wandr is the exception, with a one-year standard warranty. We confirm the terms for your order in the proposal.",
    },
    {
      question: "Do OneScreen touchscreens work with Google and Microsoft accounts?",
      answer:
        "Both are supported through OneScreen Account, which offers Google and Microsoft single sign-on on TL7 and Core. Files sync through Google Drive or OneDrive.",
    },
    {
      question: "How is a OneScreen project priced?",
      answer:
        "Costs depend on the models, sizes, quantities, mounting and installation work involved. You receive a written proposal after we review your rooms or venue.",
    },
    {
      question: "Does GS IT install OneScreen LED video walls?",
      answer:
        "Our team installs and commissions OneScreen LED walls, whether they are wall-mounted, cart-mounted or freestanding. We then connect them to your network for remote content updates.",
    },
    {
      question: "Can we see a OneScreen display before buying?",
      answer:
        "Yes. Our team can arrange a live demonstration before you commit, giving you a chance to try out writing, screen sharing, and the bundled apps before deciding on a size and model.",
    },
  ],
};

export const ctaData = onescreenEnquiry({
  tag: "Get started",
  heading: "Plan Your Next\n OneScreen Installation",
  highlightLast: 2,
  page: "onescreen-partner-dubai",
});
