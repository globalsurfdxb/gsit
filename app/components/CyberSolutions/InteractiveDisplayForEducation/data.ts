// Generated word for word from the design handoff (interactive-display-for-education.html, 22 Dec 2026), on the shared solution-page sections.
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { CONTACTS, ROBOTS, SITE_NAME } from "../shared/it-infrastructure-shared";

const SLUG = "interactive-display-for-education";
const FORM = "#display-enquiry";
const IMG = "/assets/images/interactive-display-for-education";
const HERO = `${IMG}/interactive-display-education-hero.webp`;
const MOB_HERO = `${IMG}/interactive-display-education-mob-banner.jpg`; // crop of HERO for phones, 900×703

// Handoff links → routes on this site
const ROUTES = {
  displays: "/interactive-display-solutions",
  smartClassroom: "/smart-classroom-av-solutions", // handoff /smart-classroom-solutions (redirects here)
  avAmc: "/av-annual-maintenance-contract",
} as const;

const TITLE = "Interactive Display for Education in Dubai | GS IT";
const DESCRIPTION =
  "Interactive displays for schools and universities in Dubai. GS IT surveys, sizes, installs and supports classroom panels, with 24/7 remote support.";
const OG_DESCRIPTION = "Classroom interactive displays for UAE schools and universities, surveyed, installed and supported by GS IT.";

// Icons from the design (inner markup of 24×24 outline SVGs)
const I = {
  classroom: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/><path d="m7 12 3-3 2 2 4-4"/>',
  child: '<circle cx="12" cy="6" r="2.5"/><path d="M8 21v-6l-2-3 3-2h6l3 2-2 3v6"/>',
  flask: '<path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3"/><path d="M7.5 14h9"/>',
  hall: '<path d="M3 20h18M5 20v-6l7-4 7 4v6"/><path d="M9 20v-3h6v3"/><rect x="8" y="3" width="8" height="5" rx="1"/>',
  staff: '<circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><path d="M3 19c0-3 2.2-5 5-5s5 2 5 5M11 19c0-3 2.2-5 5-5s5 2 5 5"/>',
  library: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
  screen4k: '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M7 9v4h3M9 9v6M13 9v6M13 12l3-3M14 12l2 3"/>',
  touch: '<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10M12 10V8.5a1.5 1.5 0 0 1 3 0V11M15 11v-1a1.5 1.5 0 0 1 3 0v4a7 7 0 0 1-7 7h-.5a6 6 0 0 1-5-2.7L4 15.5a1.5 1.5 0 0 1 2.5-1.7L9 16"/>',
  pen: '<path d="m15 4 5 5L9 20H4v-5z"/><path d="m13 6 5 5"/>',
  cast: '<path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="M3 12a8 8 0 0 1 8 8M3 16a4 4 0 0 1 4 4"/><circle cx="3.5" cy="19.5" r=".5"/>',
  apps: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  record: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
  manage: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4M8 10l2 2 4-4"/>',
  camera: '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="m16 11 5-3v8l-5-3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16h.01"/>',
};

// Screen size tabs: one photo per size (1200×719, lazy-loaded)
const size = (inch: number, hint: string, rooms: string, mounting: string, alt: string) => ({
  name: `${inch}-inch`,
  hint,
  kicker: hint,
  title: `${inch}-Inch Interactive Display`,
  text: `Typical rooms: ${rooms}. 4K UHD resolution.`,
  rule: { label: "Mounting", text: mounting },
  image: { src: `${IMG}/interactive-display-education-${inch}-inch.webp`, alt, width: 1200, height: 719 },
});

export const interactiveDisplayForEducation: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: TITLE,
    ogDescription: OG_DESCRIPTION,
    image: MOB_HERO, // share image: the page's mobile banner (its real size and type)
    imageWidth: 900,
    imageHeight: 703,
    imageType: "image/jpeg",
    imageAlt: "Student using a classroom interactive display while the teacher watches",
    twitterTitle: TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Interactive Displays", href: ROUTES.displays }, { label: "Education" }],
    tag: "Interactive displays for schools · Dubai & UAE · Since 2013",
    heading: "Interactive Display\nfor Education in Dubai",
    highlightLast: 4,
    description:
      "GS IT supplies, installs and supports interactive displays for schools, colleges and universities across Dubai and the UAE, so every lesson can be written on, shared and saved from the front of the room.",
    buttons: [{ text: "Book a classroom survey", href: FORM, outline: false, hideUrl: true }],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Delivering IT and AV in the UAE" },
      { value: "500+", desc: "AV projects delivered" },
      { value: '55" to 105"', desc: "Interactive flat panels" },
      { value: "24/7", desc: "Remote support" },
    ],
    image: {
      src: HERO,
      alt: "Student playing a learning game on a classroom interactive display while the teacher and classmates watch",
      width: 1926,
      height: 817,
    },
    mobileImage: MOB_HERO,
  },
  sections: [
    {
      type: "logos",
      label: "Trusted by",
      logoClass: "h-[34px] w-[110px] lg:h-[44px] lg:w-[140px] 3xl:h-[50px] 3xl:w-[160px] object-contain mx-auto",
      logos: [
        { src: "/assets/images/itamc/client2.svg", alt: "American School" },
        { src: `${IMG}/raha-international-school.svg`, alt: "Raha International Schools" },
        { src: `${IMG}/beam-education.svg`, alt: "BEAM, Bukhatir Education Advancement and Management International" },
        { src: `${IMG}/alef-education.svg`, alt: "Alef Education" },
        { src: `${IMG}/khalifa-bin-zayed-al-awal-school.png`, alt: "Khalifa Bin Zayed Al Awal School" },
        { src: `${IMG}/al-diyafah-high-school.svg`, alt: "Al Diyafah High School" },
        { src: `${IMG}/curtin-university-dubai.png`, alt: "Curtin University Dubai" },
        { src: `${IMG}/transnational-academic-group.png`, alt: "Transnational Academic Group" },
      ],
    },
    {
      id: "overview",
      type: "what",
      head: {
        tag: "Overview",
        heading: "One Screen for Teaching,\nSharing and Saving",
        highlightLast: 3,
        subhead: "A practical upgrade from the projector and whiteboard.",
      },
      paragraphs: [
        "A projector and a whiteboard make teachers work around the technology: dimmed lights, a laptop at the side of the room, notes wiped clean at the bell. An interactive display puts the lesson, the pen and the class's devices on one bright touch screen, and saves every board for students who missed it.",
        "GS IT plans displays room by room, from early-years corners to lecture halls, and connects them to your school's network, Wi-Fi and learning platforms. Separate GS IT teams handle the survey, installation and support, and one company stays accountable for all of it.",
      ],
    },
    {
      id: "use-cases",
      type: "sideCards",
      compact: true,
      head: {
        tag: "Use cases",
        heading: "Built for Every Room\non Your Campus",
        highlightLast: 3,
        subhead: "Interactive displays fit every learning space, from the youngest classes to university halls.",
      },
      items: [
        { icon: I.classroom, title: "Classrooms", text: "Lessons, annotation and student work on one screen." },
        { icon: I.child, title: "Early Years", text: "Mobile stands bring the screen down to child height." },
        { icon: I.flask, title: "Science & STEM Labs", text: "Show simulations, then annotate results with the class." },
        { icon: I.hall, title: "Lecture Halls", text: "Large panels sized so the back row can read." },
        { icon: I.staff, title: "Staff Rooms & Training", text: "Brief and train staff on the tools used in class." },
        { icon: I.library, title: "Libraries & Group Spaces", text: "Small groups research, present and save work together." },
      ],
    },
    {
      id: "how-it-works",
      type: "steps",
      plain: true,
      columns: 4,
      head: {
        tag: "How it works",
        heading: "From Survey\nto First Lesson",
        highlightLast: 3,
        subhead: "Each room is planned from its own survey, then installed and handed over to your teachers.",
      },
      items: [
        { number: "01", title: "Classroom Survey", description: "We check room size, viewing distance, walls, power and network points in each room." },
        { number: "02", title: "Design & Sizing", description: "You get a room-by-room plan for screen size, mounting and connectivity, with 2D drawings on request." },
        { number: "03", title: "Installation", description: "Panels are mounted, cabled and connected to your network, on a schedule agreed with your facilities team." },
        { number: "04", title: "Training & Support", description: "Teachers get hands-on training, and our support team stays on call after handover." },
      ],
    },
    {
      id: "capabilities",
      type: "outcomes",
      head: {
        tag: "Classroom capabilities",
        heading: "What Teachers Get\nat the Front of the Room",
        highlightLast: 5,
        subhead: "Features vary by model. We match them to how your teachers already work.",
      },
      items: [
        { icon: I.screen4k, title: "4K Touch Screen", text: "Clear text and diagrams from the back row.", outcome: "The back row reads what the front row reads." },
        { icon: I.touch, title: "Multi-Touch Writing", text: "Several students can write on the screen at once.", outcome: "Group work happens at the board, not around it." },
        { icon: I.pen, title: "Digital Whiteboard", text: "Write over any content, then save or share the board.", outcome: "No lesson is lost at the bell." },
        { icon: I.cast, title: "Wireless Screen Sharing", text: "Share from laptops, Chromebooks, iPads and phones.", outcome: "No cable hunt at the start of class." },
        { icon: I.apps, title: "Learning Platforms", text: "Open Google Classroom, Microsoft 365 or your LMS on screen.", outcome: "Lessons start from tools teachers already use." },
        { icon: I.record, title: "Lesson Recording", text: "Record the screen and your voice for absent students.", outcome: "Students who missed class can catch up." },
        { icon: I.manage, title: "Central Management", text: "IT updates and manages every panel from one dashboard.", outcome: "Every room stays updated without a site visit." },
        { icon: I.camera, title: "Hybrid Lessons", text: "Add a camera and microphone to teach remote students.", outcome: "Students at home join the same lesson." },
      ],
    },
    {
      id: "sizes",
      type: "typeTabs",
      plain: true,
      initial: 2, // 75-inch open on load, as in the handoff
      head: {
        tag: "Screen sizes",
        heading: "The Right Size\nfor Every Classroom",
        highlightLast: 3,
        subhead: "Many classrooms use a 75 or 86 inch display. Early-years rooms and lecture halls sit at either end.",
      },
      label: "Screen sizes",
      items: [
        size(
          55,
          "Small groups and early-years corners",
          "KG rooms, learning support, breakout spaces",
          "Height-adjustable mobile stand",
          "Young students on a reading rug watching a classmate match butterflies on a 55-inch interactive display",
        ),
        size(65, "Small classrooms", "Tutorial rooms, language labs", "Wall mount or mobile stand", "Students around a table while a pupil labels plant growth on a 65-inch interactive display"),
        size(
          75,
          "Standard classrooms",
          "Primary and secondary classrooms",
          "Wall mount or height-adjustable wall lift",
          "Teacher annotating a globe on a 75-inch interactive display in a standard classroom",
        ),
        size(
          86,
          "Large classrooms and labs",
          "Secondary classrooms, science labs, art rooms",
          "Wall mount or height-adjustable wall lift",
          "Science teacher pointing to a cell diagram on an 86-inch interactive display in a lab",
        ),
        size(98, "Lecture rooms", "Seminar rooms, multipurpose halls", "Wall mount", "Lecturer presenting charts on a 98-inch interactive display in a seminar room"),
        size(
          105,
          "Lecture halls",
          "University lecture halls, auditoriums",
          "Wall mount",
          "Lecturer marking the solar system on a 105-inch interactive display in a tiered lecture hall",
        ),
      ],
      after: [{ kind: "note", icon: I.info, text: { text: "We confirm each size after measuring the distance from the screen to the back row of seats." } }],
    },
    {
      id: "why-gs-it",
      type: "overview",
      layout: "side", // two columns of cards, the navy card down the third column
      head: {
        tag: "Why GS IT",
        heading: "One Company Accountable\nfor Every Classroom",
        highlightLast: 3,
        subhead: "From the Wi-Fi in the corridor to the pen in the teacher's hand, one company answers for the result.",
      },
      tiles: [
        { variant: "light", title: `${portfolioData.years}+ Years`, dim: "in the UAE", text: ["Delivering IT and AV projects in the UAE since 2013."] },
        { variant: "light", title: "AVIXA-Certified", dim: "AV engineers", text: ["AV designs led by engineers holding AVIXA CTS and ANP."] },
        {
          variant: "dark",
          tall: true,
          title: "Planning a wider",
          dim: "classroom upgrade?",
          text: ["Displays are one part of a connected classroom. Our smart classroom solutions cover audio, cameras and room control alongside the screen."],
          links: [{ text: "smart classroom solutions", href: ROUTES.smartClassroom }],
          list: ["Classroom audio & cameras", "Campus Wi-Fi & switching"],
          link: { text: "AV maintenance contract", href: ROUTES.avAmc },
        },
        { variant: "light", title: "Network", dim: "in-house", text: ["The same company plans the Wi-Fi and switching your displays rely on."] },
        { variant: "light", title: "24/7 Remote", dim: "support", text: ["Round-the-clock remote support, plus an optional AV maintenance contract."] },
      ],
    },
    {
      id: "client-reviews",
      type: "reviews",
      head: {
        tag: "Client reviews",
        heading: `Trusted by\n${portfolioFormatted.clients}+ UAE Organizations`,
        highlightLast: 3,
        subhead: "4.8/5 from verified Google reviews.",
      },
    },
    {
      id: "faqs",
      type: "faq",
      head: { tag: "FAQs", heading: "Frequently Asked Questions", highlightLast: 3, subhead: "" },
      left: 4,
      items: [
        {
          question: "What is an interactive display for education?",
          answer:
            "An interactive display for education is a large touch screen that replaces the whiteboard and projector in a classroom. Teachers and students write, draw and annotate on lesson content, share screens from their own devices and save the board as a file. A built-in computer means it works without a laptop.",
        },
        {
          question: "Interactive display or projector: which is better for a classroom?",
          answer:
            "For most classrooms, an interactive display. It stays bright with the lights on, has no lamps or filters to replace and never needs recalibrating. Projectors still suit very large halls that need an image bigger than 105 inches. We compare both options for your rooms during the survey.",
        },
        {
          question: "What size interactive display does a classroom need?",
          answer:
            "Many standard classrooms use a 75 or 86 inch display. Smaller rooms and early-years spaces often suit 55 or 65 inches, while lecture rooms move up to 98 or 105 inches. We confirm each size by measuring the distance from the screen to the back row of seats.",
        },
        {
          question: "Do interactive displays work with Google Classroom and Microsoft 365?",
          answer:
            "Yes. Teachers can open Google Classroom, Microsoft 365, Teams and most web-based learning platforms directly on the display, or share them from a laptop. We check which platforms your school uses during the survey and set up sign-in on each panel before handover.",
        },
        {
          question: "Can students share their screens from Chromebooks or iPads?",
          answer:
            "Yes. Most education displays support wireless sharing from Windows, Mac, Chromebook, iPad and Android devices over the school network. We configure the network side so that sharing works reliably and stays inside your school Wi-Fi rather than an open connection.",
        },
        {
          question: "Can you install displays without disrupting lessons?",
          answer:
            "Yes. We agree the installation schedule with your facilities team before work starts and fit out one room at a time. Each room is tested before it goes back into use, so lessons carry on in the rest of the building while we work.",
        },
        {
          question: "Do you train teachers to use the displays?",
          answer:
            "Yes. After installation, we run hands-on sessions for teachers covering the whiteboard, screen sharing, recording and saving lessons. Staff leave able to run a lesson on the display from day one, and new teachers can join later sessions as your team grows.",
        },
        {
          question: "How long do classroom displays last, and what support do you offer?",
          answer:
            "With regular care, an interactive display typically lasts 7 to 10 years. GS IT provides 24/7 remote support, and an optional AV maintenance contract adds preventive maintenance, firmware updates and on-site visits to keep every classroom running.",
        },
      ],
    },
  ],
  contact: {
    tag: "Next step",
    heading: "Plan Your\nClassroom Displays",
    text: "Tell us how many rooms you are equipping, and we will arrange a site survey and a room-by-room recommendation.",
    // Shown as numbered lines under the text: what to have ready
    steps: [
      { title: "Number of classrooms and room sizes", text: "" },
      { title: "Grades or age groups you teach", text: "" },
      { title: "Learning platforms in use", text: "" },
      { title: "Preferred installation window", text: "" },
    ],
    contacts: CONTACTS,
    formId: "display-enquiry",
    formTitle: "Request a classroom survey",
    formSub: "A GS IT specialist will contact you to arrange it.",
    select: { name: "rooms", label: "Number of rooms", empty: "Select", options: ["1 to 10", "11 to 30", "31 to 60", "More than 60"] },
    fields: [
      { name: "stage", label: "Project stage", type: "select", show: ["consultation"], empty: "Select", options: ["New campus or building", "Upgrading existing rooms", "Not sure yet"] },
    ],
    engineer: "AV engineer",
    submit: "Request survey",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Interactive Display for Education",
      serviceType: "Interactive flat panel displays for schools, colleges and universities: survey, supply, installation, training and support",
      url: `${SITE}/${SLUG}`,
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      audience: { "@type": "EducationalAudience", educationalRole: "school" },
      provider: {
        "@type": "Organization",
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        url: `${SITE}/`,
        telephone: contactData.phoneTel,
        email: contactData.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
          postOfficeBoxNumber: "13653",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Interactive Displays", item: `${SITE}${ROUTES.displays}` },
        { "@type": "ListItem", position: 3, name: "Interactive Display for Education", item: `${SITE}/${SLUG}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
