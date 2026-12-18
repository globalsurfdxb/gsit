import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { CategoryGroupsData } from "@/app/components/common/Sections/CategoryGroups";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { FeatureDataType } from "@/app/components/common/Sections/FeatureCards";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { DarkCtaData } from "@/app/components/common/Sections/DarkCta";

// JBL partner page (/jbl-partner-dubai), from the JBL handoff (a21-jbl-partner-dubai/index.html).
// Same layout as the QSC partner page, with "Spaces we equip" in place of the characteristics grid.
const IMG = "/assets/images/jbl";
const CONTACT_URL = "/contact-it-services-dubai";

export const seo = {
  url: "/jbl-partner-dubai",
  title: "JBL Partner Dubai | JBL Professional Sound Systems | GS IT",
  description:
    "GS IT is a JBL partner in Dubai. We design, install and support JBL Professional sound systems for hotels, offices, retail and venues across the UAE.",
  image: `${IMG}/jbl-partner-banner.webp`,
  imageAlt: "JBL Professional line array, loudspeaker, stage monitor, subwoofer and rack amplifiers in a dark studio",
};

export const bannerData: FeatureItem = {
  tag: "JBL partner in Dubai",
  heading: "JBL Partner Dubai\n for commercial and public spaces",
  highlightLast: 5,
  description:
    "GS IT is a JBL partner in Dubai for hotels, offices, retail, schools, halls and sports venues. Our AV engineers design, install, programme and support JBL Professional sound systems across the UAE, with clear speech and even coverage in every space, and one team stays accountable after go-live.",
  backgroundImage: seo.image,
  mobbanner: `${IMG}/mob-jbl-partner-banner.webp`,
  buttons: [
    { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
    { value: `${portfolioFormatted.clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
  ],
};

export const overviewData: BentoData = {
  tag: "Why JBL Professional",
  heading: "A global name in sound,\n trusted in venues worldwide",
  highlightLast: 4,
  subhead:
    "JBL Professional designs loudspeakers for installed sound, touring, cinema and recording, and it develops its core technology in-house.",
  data: [
    {
      variant: "photo",
      image: `${IMG}/jbl-line-array-performance-hall.webp`,
      alt: "JBL line array loudspeaker suspended in a performance hall",
      title: "Designed from the ground up",
      dim: "A founding principle",
      text: ["JBL develops its own technology, an approach set by founder James B. Lansing, and holds many patents in loudspeaker design."],
    },
    {
      variant: "light",
      big: "1946",
      title: "Founded by James B. Lansing",
      dim: "80 years in professional audio",
      text: ["Over that time, JBL has built a long record of audio advances, awards and patents across cinemas, studios and stages."],
    },
    {
      variant: "dark",
      title: "Part of HARMAN Professional",
      dim: "Connected brands",
      text: [
        "JBL loudspeakers work with other HARMAN Professional brands, such as Crown amplifiers and BSS processing.",
        "Speakers, power and processing can come from one family, which keeps a system simpler to design and support.",
      ],
    },
  ],
};

export const rangeData: CategoryGroupsData = {
  tag: "JBL Professional range",
  heading: "Loudspeaker categories\n for installed and live sound",
  highlightLast: 5,
  subhead:
    "The range covers permanent installations in commercial buildings as well as portable, touring and cinema systems, grouped by the job each one does.",
  imageFit: "contain",
  data: [
    {
      image: `${IMG}/jbl-installed-loudspeakers.webp`,
      alt: "JBL ceiling, column, pendant, point source and landscape speakers",
      tag: "Installed sound",
      title: "Installed loudspeakers",
      lead: "Background music, paging and clear speech for offices, hospitality, retail, education and outdoor areas.",
      categories: [
        { title: "Ceiling Speakers", text: "In-ceiling models suit classrooms and offices, and lay-in versions fit grid ceilings." },
        { title: "Column Speakers", text: "Slim columns cover auditoriums, worship spaces and sports venues evenly." },
        { title: "Pendant Speakers", text: "Hang from open or sloped ceilings in restaurants, shops and atriums." },
        { title: "Point Source Speakers", text: "Suit bars, nightclubs, worship facilities and sports venues." },
        { title: "Landscape Speakers", text: "Weather-resistant garden speakers for patios, walkways and decks." },
      ],
    },
    {
      image: `${IMG}/jbl-line-array-live-sound.webp`,
      alt: "JBL line array, ground-stacked tour array and powered portable PA speaker",
      tag: "Live and tour",
      title: "Line arrays and live sound",
      lead: "High output and even coverage for halls, events and concert sound.",
      categories: [
        { title: "Line Array Speakers", text: "Line arrays and matching subwoofers for live production and fixed installations." },
        { title: "Tour Sound", text: "Line arrays, subwoofers, amplifiers and software combined for concert sound." },
        { title: "Live Portable PA", text: "All-in-one systems and powered speakers for presenters, educators and musicians." },
      ],
    },
    {
      image: `${IMG}/jbl-soundbar-cinema-speakers.webp`,
      alt: "JBL commercial soundbar and cinema screen array loudspeaker",
      tag: "Rooms and cinema",
      title: "Soundbars and cinema sound",
      lead: "Clear sound for guest rooms, meeting spaces and screening rooms.",
      categories: [
        { title: "Commercial Soundbars", text: "Compact soundbars bring clear sound to hotel rooms and meeting spaces." },
        { title: "Cinema Sound", text: "Screen, surround and subwoofer systems for cinemas of many formats and room sizes." },
      ],
    },
  ],
  platforms: {
    strong: "Works with",
    text: "the amplifiers, processing and control in a HARMAN Professional system.",
    chips: ["Crown amplifiers", "BSS processing", "AMX control", "dbx", "Soundcraft", "Lexicon"],
  },
};

export const servicesData: ServicesDataType = {
  tag: "What GS IT delivers",
  heading: "JBL integration in Dubai,\n from survey to support",
  highlightLast: 4,
  subhead:
    "The aim is clear, even sound in each space, with speakers placed to suit the room and the way it is used. AV engineers handle installation and programming, and IT engineers take care of the network.",
  data: [
    {
      icon: "Ruler",
      title: "Site survey and modelling",
      description: "We measure each area, check ceiling height, finishes and cable routes, and model coverage before any speaker is chosen.",
    },
    {
      icon: "PencilRuler",
      title: "System design",
      description: "We plan speaker positions, coverage and amplification for each zone. 2D and 3D drawings are available on request.",
    },
    {
      icon: "SlidersHorizontal",
      title: "Installation and tuning",
      description:
        "Dedicated AV installers fit the system. Specialist engineers programme processors, set levels and test each zone. See our AV installation service.",
      links: [{ text: "AV installation service", href: "/av-installation-and-integration" }],
    },
    {
      icon: "Headphones",
      title: "Support after go-live",
      description: "Firmware updates, warranty claims and a 10-minute remote response on critical issues for clients on our AV maintenance contract.",
      links: [{ text: "AV maintenance contract", href: "/av-annual-maintenance-contract" }],
    },
  ],
  related: {
    text: "Planning a wider AV project? See our audio video solutions in Dubai.",
    links: [{ text: "audio video solutions in Dubai", href: "/audio-video-solutions" }],
  },
};

export const spacesData: FeatureDataType = {
  tag: "Spaces we equip",
  heading: "JBL sound\n for every kind of space",
  highlightLast: 5,
  subhead: "Different spaces call for different speakers. These are some of the environments we equip with JBL systems.",
  columns: 3,
  data: [
    {
      image: `${IMG}/jbl-hotel-restaurant-speakers.webp`,
      alt: "Hotel restaurant with a pendant speaker above the dining area",
      title: "Hotels and restaurants",
      text: "Guest areas get music and paging by zone.",
    },
    {
      image: `${IMG}/jbl-retail-speakers.webp`,
      alt: "Busy shopping hall with a wall-mounted speaker",
      title: "Retail",
      text: "Even music and clear in-store announcements.",
    },
    {
      image: `${IMG}/jbl-university-lecture-hall-speakers.webp`,
      alt: "Lecture hall with a ceiling speaker above students",
      title: "Schools and universities",
      text: "Lectures and announcements heard clearly at the far end of the room.",
    },
    {
      image: `${IMG}/jbl-meeting-room-soundbar.webp`,
      alt: "Meeting room with a display and soundbar on the wall",
      title: "Offices and meeting rooms",
      text: "Calls and presentations come through clearly.",
    },
    {
      image: `${IMG}/jbl-auditorium-speaker-arrays.webp`,
      alt: "Auditorium stage with speaker arrays on each side",
      title: "Auditoriums and large halls",
      text: "Clear speech reaches the back rows too.",
    },
    {
      image: `${IMG}/jbl-padel-club-speakers.webp`,
      alt: "Padel club terrace with a wall-mounted speaker under the canopy",
      title: "Gyms, sports and padel clubs",
      text: "Music carries over courts, gyms and terraces.",
    },
  ],
};

export const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "One partner.\n Every layer of your IT.",
  highlightLast: 5,
  subhead:
    "A JBL system depends on the room, the network, the amplifiers and the people using it. Our AV, IT and ELV engineers plan cabling and network links together, so a fault has one owner.",
  data: [
    { value: "98%", title: "Client retention", text: "Most clients stay with us after the first project." },
    {
      value: "AVIXA",
      title: "Certified AV engineers",
      text: "Industry-certified AV engineers design and commission your system, with AVIXA CTS and ANP credentials.",
    },
    { value: `${portfolioData.employees}+`, title: "Specialists in-house", text: "Separate teams for AV installation, programming and network." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "JBL Professional\n questions answered",
  highlightLast: 2,
  faqData: [
    {
      question: "Is GS IT a JBL partner in Dubai?",
      answer:
        "Yes. GS IT is a JBL partner in Dubai. We design, install, programme and support JBL Professional sound systems for hotels, offices, retail, schools, halls and venues across the UAE, and one team stays accountable after go-live.",
    },
    {
      question: "How do I choose a speaker category for my space?",
      answer:
        "Choose by ceiling type, room size and how the space is used. Ceiling and surface mount models suit offices and classrooms, pendants suit open ceilings, and column or point source models suit halls and venues. Our engineers recommend a category after the site survey.",
    },
    {
      question: "Should I use ceiling, pendant or surface mount speakers?",
      answer:
        "Use ceiling speakers where they can be recessed into the ceiling, pendants where the ceiling is open or sloped, and surface mount speakers where they must fix to a wall or flat surface. JBL also makes lay-in models for suspended grid ceilings that need no tile cutting.",
    },
    {
      question: "When is a line array a better fit than point source speakers?",
      answer:
        "It depends on the size and layout of the room, which we assess during system design. JBL line arrays and matching subwoofers suit live production and large fixed installations, while point source speakers cover bars, restaurants, retail, worship spaces and many live venues.",
    },
    {
      question: "Can JBL speakers be installed outdoors?",
      answer:
        "Yes, with the right models. JBL landscape speakers are weather-resistant and made for patios, walkways and decks. We select the outdoor models for your site during the survey.",
    },
    {
      question: "Will my JBL speakers need separate amplifiers?",
      answer:
        "It depends on the model. Powered speakers have built-in amplification, while passive speakers run from external amplifiers such as Crown, which is also a HARMAN Professional brand. We plan the amplification and programme the processing as part of the system design.",
    },
    {
      question: "Who handles warranty claims on JBL equipment?",
      answer:
        "GS IT handles them while units are under manufacturer warranty. We raise the claim with the manufacturer and arrange the replacement. Terms vary by product, so we confirm them in your proposal.",
    },
    {
      question: "Do you support JBL systems after installation?",
      answer:
        "Yes. We provide user handover, documentation, firmware updates and ongoing maintenance. Clients on a GS IT AMC get a 10-minute remote response on critical issues, so a fault in a ballroom, lobby or meeting room is picked up quickly by the team that knows the system.",
    },
  ],
};

export const ctaData: DarkCtaData = {
  tag: "Get started",
  heading: "Plan your JBL sound system\n with an AV engineer",
  highlightLast: 4,
  steps: [
    "Send us floor plans or a short note on each area.",
    "We survey the site and design the system per zone, with drawings on request.",
    "You get a clear proposal. Work starts only when you agree.",
  ],
  backgroundImage: `${IMG}/jbl-auditorium-stage.webp`,
  imageAlt: "Auditorium with tiered seating, a stage lighting rig and a projection screen",
  button: { text: "Talk to an AV engineer", href: CONTACT_URL },
  phone: { label: "Call us", text: contactData.phone, href: contactData.phoneHref },
  email: { label: "Email us", text: contactData.email, href: contactData.emailHref },
};

export const footNote =
  "JBL, JBL Professional, Crown, BSS, AMX, dbx, Soundcraft and Lexicon are trademarks of HARMAN International. Other names are trademarks of their respective owners.";
