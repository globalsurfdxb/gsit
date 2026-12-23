// Generated word for word from the design handoff (intercom-systems.html), on the shared solution-page sections.
import type { CyberSolutionPage } from "../types";
import { SITE, CANONICAL_SITE as LIVE } from "@/app/components/common/site";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { BUSINESS_ID } from "@/app/components/common/businessSchema";
import { CONTACTS, ROBOTS } from "../shared/it-infrastructure-shared";

const FORM = "#intercom-enquiry";
const IMG = "/assets/images/intercom-systems";
const LOGO = `${IMG}/partners`;
const PAGE_URL = `${LIVE}/intercom-systems`; // og:url and schema addresses on the live domain, as in the SEO handoff

// Live gs-it.ae URLs in the handoff → routes on this site. A path missing here has no page yet, so its text is left unlinked.
const ROUTES = {
  elv: "/elv-company-in-dubai", // live /elv-company-in-dubai
  bio: "/biometric-attendance-solutions-dubai", // live /
  cctv:"/cctv-solutions",
  // sira-approved-cctv-company-dubai
  ipPhone: "/ip-phone-solutions",
  vist: "/visitor-management-system",
  accessControl: "/access-control-systems",
  cabling: "/structured-cabling-company",
} as const;

const TITLE = "Intercom Systems in Dubai | Video Door Entry | GS IT";
const DESCRIPTION = "Intercom systems in Dubai for offices, towers, villas and gates. GS IT designs and installs video door entry across the UAE. Book a site survey today.";
const SHARE_TITLE = "Video and Audio Intercom Solutions for Every Entrance | GS IT";
const SHARE_DESCRIPTION = "Connect visitors, reception teams and security staff with intercom systems designed, installed and integrated by GS IT across Dubai.";

export const intercomSystems: CyberSolutionPage = {
  slug: "intercom-systems",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT", // og:site_name as in the SEO handoff
    ogLocale: "en_AE",
    ogUrl: PAGE_URL,
    ogTitle: SHARE_TITLE,
    ogDescription: SHARE_DESCRIPTION,
    // Share image: page.tsx swaps in the mobile banner (bannerShareImage), with its real size, type and the banner alt
    image: `${IMG}/intercom-systems-dubai-mob-banner.jpeg`,
    imageWidth: 920,
    imageHeight: 765,
    imageAlt:
      "Woman smiling at a wall-mounted video intercom and access panel beside a door",
    twitterSite: "@gsituae",
    twitterTitle: SHARE_TITLE,
    twitterDescription: SHARE_DESCRIPTION,
  },
  hero: {
    crumbs: [
      { label: "Home", href: "/" },
      { label: "ELV & Physical Security", href: ROUTES.elv },
      { label: "Intercom Systems" },
    ],
    tag: "ELV & Physical Security · Dubai & UAE · Since 2013",
    heading: "Intercom Systems in Dubai\nFor Every Entrance",
    highlightLast: 3,
    description:
      "Know who is at the door before it opens. As trusted intercom service providers in the UAE, GS IT delivers end-to-end audio and video entry setups for commercial buildings, residences, and gated sites.",
    buttons: [
      { text: "Book a site survey", href: FORM, outline: false, hideUrl: true },
      {
        text: "See intercom types",
        href: "#intercom-types",
        outline: true,
        hideUrl: true,
      },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "working in the UAE" },
      { value: `${portfolioFormatted.clients}+`, desc: "clients served" },
      { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
      { value: "One partner", desc: "intercom, access control and CCTV" },
    ],
    image: {
      src: `${IMG}/intercom-systems-dubai-hero.webp`,
      alt: "Woman smiling at a wall-mounted video intercom and access panel beside a door",
      width: 1856,
      height: 765,
    },
    mobbanner: `${IMG}/intercom-systems-dubai-mob-banner.jpeg`,
  },
  sections: [
    {
      id: "intercom-design",
      type: "problems",
      head: {
        tag: "Why Design Matters",
        heading: "Entry Weak Points &\nHow We Resolve Them",
        highlightLast: 4,
        subhead:
          "Most intercom complaints come from poor camera placement, weak cabling or calls that go unanswered. Our intercom solutions address these issues at the design stage.",
      },
      problemLabel: "Common issue",
      solutionLabel: "How we design it",
      rows: [
        {
          problem: {
            title: "Seeing the Visitor",
            text: "Sun behind the visitor turns the face into a silhouette.",
          },
          solution: {
            text: "Camera height and angle are planned for the entrance, with backlight compensation checked in daylight and after dark.",
          },
        },
        {
          problem: {
            title: "Hearing the Visitor",
            text: "Traffic and wind drown out the conversation.",
          },
          solution: {
            text: "Door stations with noise and echo cancellation keep voices clear, and speaker volume is tuned during commissioning.",
          },
        },
        {
          problem: {
            title: "Reaching Someone",
            text: "The call rings an empty reception desk.",
          },
          solution: {
            text: "Unanswered calls move to a second desk, the guard room or a mobile phone after a set time.",
          },
        },
        {
          problem: {
            title: "Opening the Door",
            text: "Staff answer the call, then walk over to open the door.",
          },
          solution: {
            text: "Whoever takes the call can release that door or gate from the same screen or handset.",
          },
        },
        {
          problem: {
            title: "Lasting Outdoors",
            text: "Heat, dust and humidity wear out panels made for indoor use.",
          },
          solution: {
            text: "Outdoor stations are specified for UAE conditions, with rain hoods or recessed mounting where needed.",
          },
        },
      ],
    },
    {
      id: "intercom-types",
      type: "choices",
      head: {
        tag: "Where We Install",
        heading: "Intercoms by\nProperty Type",
        highlightLast: 2,
        subhead:
          "An intercom in Dubai for a single villa gate needs very different equipment from one serving a 30-floor tower. Start with the setup closest to your property.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              image: {
                src: `${IMG}/office-video-intercom.webp`,
                alt: "Employee using a wall-mounted office intercom at a building door",
                width: 604,
                height: 380,
              },
              title: "Office Intercom Systems",
              text: {
                text: "Reception, server room and rear door calls reach the right person.",
              },
              link: { text: "Plan this system", href: FORM, hideUrl: true },
            },
            {
              image: {
                src: `${IMG}/apartment-building-intercom.webp`,
                alt: "Visitor calling an apartment from a multi-button intercom panel",
                width: 612,
                height: 396,
              },
              title: "Apartment & Tower Intercoms",
              text: {
                text: "Residents answer lobby calls on an indoor screen or their phone.",
              },
              link: { text: "Plan this system", href: FORM, hideUrl: true },
            },
            {
              image: {
                src: `${IMG}/outdoor-video-door-station.webp`,
                alt: "Weatherproof outdoor video door station with keypad and card reader",
                width: 604,
                height: 396,
              },
              title: "Villa & Home Intercoms",
              text: {
                text: "Check guests and deliveries at the gate from indoors or by phone.",
              },
              link: { text: "Plan this system", href: FORM, hideUrl: true },
            },
            {
              image: {
                src: `${IMG}/gate-entrance-intercom.webp`,
                alt: "Pedestal intercom with speaker and keypad at a site gate",
                width: 612,
                height: 396,
              },
              title: "Gate & Outdoor Intercoms",
              text: {
                text: "Pedestal or wall stations at gates, linked to a guard room.",
              },
              link: { text: "Plan this system", href: FORM, hideUrl: true },
            },
          ],
        },
      ],
      after: [
        {
          kind: "cards",
          columns: 3,
          items: [
            {
              icon: "ArrowUpDown",
              title: "Elevator Intercom Systems",
              description:
                "A hands-free call point in the lift car connects passengers to a staffed desk.",
            },
            {
              icon: "Warehouse",
              title: "Warehouse & Industrial Intercoms",
              description:
                "Heavy-duty intercom stations at loading bays, fitted with loud speakers and large buttons.",
            },
            {
              icon: "Wifi",
              title: "Wireless Intercom Systems",
              description:
                "Suits sites where new cable is hard to run, subject to an on-site signal test and any applicable security approvals.",
            },
          ],
        },
        {
          kind: "band",
          title: "Already have an intercom?",
          text: "We inspect panels, handsets and cabling installed by other intercom service providers and tell you what can stay. Cabling in good condition can often be reused for a video intercom upgrade.",
          buttons: [
            { text: "Ask about an upgrade", href: FORM, hideUrl: true },
          ],
        },
      ],
    },
    {
      id: "intercom-system-types",
      type: "table",
      head: {
        tag: "Choosing a System",
        heading: "IP, 2-Wire or Wireless?\nStart With the Cabling",
        highlightLast: 4,
        subhead:
          "Before any intercom installation, we test the wiring already in the walls, because it often points to the most practical option.",
      },
      label: "IP, 2-wire, audio and wireless intercoms compared",
      columns: ["System", "Best for", "Cabling", "What to know"],
      plainLast: true,
      rows: [
        {
          label: "IP Video Intercom",
          cells: [
            "New buildings, offices, towers and multi-site businesses",
            "Network cable, usually powered over the same cable (PoE)",
            "Expands easily, links to IP phones and can be managed from one console.",
          ],
        },
        {
          label: "2-Wire Video Intercom",
          cells: [
            "Upgrading older villas and apartment blocks",
            "Reuses suitable existing intercom wire",
            "Adds video with little wall damage, after cable condition and distance are tested.",
          ],
        },
        {
          label: "Audio Intercom",
          cells: [
            "Simple doors, call points and tight budgets",
            "Basic low-voltage cable",
            "Simple to use and maintain, with no picture of the caller.",
          ],
        },
        {
          label: "Wireless Intercom",
          cells: [
            "Small sites and finished interiors",
            "Power only; signal over Wi-Fi or radio",
            "Quick to fit. Walls and interference limit range, which makes it a fit for sites with few doors.",
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Replacing an older intercom in Dubai?",
          text: "Tell us what is installed now and an engineer will recommend a suitable option.",
          buttons: [
            { text: "Ask which system fits", href: FORM, hideUrl: true },
          ],
        },
      ],
    },
    {
      id: "how-intercom-works",
      type: "choices",
      head: {
        tag: "How It Works",
        heading: "Call Routing\n& Door Release",
        highlightLast: 3,
        subhead:
          "The diagram follows a visitor's call from the entrance panel to the person on duty, and then to the lock they release.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "DoorOpen",
              iconInline: true,
              title: "A visitor calls from",
              checks: [
                { text: "Lobby or Reception Panel" },
                { text: "Villa or Compound Gate" },
                { text: "Car Park Barrier" },
                { text: "Loading Bay" },
                { text: "Lift Car" },
              ],
            },
            {
              icon: "Server",
              dark: true,
              title: "Intercom Platform & Network",
              text: {
                text: "Routes each call, passes it on when nobody answers and controls who can open which door. Call history is logged for later review.",
              },
            },
            {
              icon: "MonitorSmartphone",
              iconInline: true,
              title: "Your team answers on",
              checks: [
                { text: "Indoor Wall Screen" },
                { text: "Reception Desk Phone" },
                { text: "Security Room Console" },
                { text: "Mobile App" },
                { text: "Audio Handset" },
              ],
            },
          ],
        },
      ],
      after: [
        {
          kind: "note",
          icon: "LockOpen",
          title: "Door release",
          text: {
            text: "Once the caller is approved, the lock, gate or barrier opens from the same device that answered. Magnetic locks, electric strikes and barrier controllers are wired in and tested during installation. Entry points, answering devices and door release are confirmed for your building during design; app and phone answering depend on the system chosen.",
          },
        },
      ],
    },
    {
      id: "intercom-integration",
      type: "grid",
      head: {
        tag: "Integration",
        heading: "Connected to the\nRest of Your Security",
        highlightLast: 4,
        subhead:
          "We plan each intercom system in Dubai with the access control, cameras and phones on site, letting your team answer and admit visitors from fewer screens.",
      },
      columns: 3,
      items: [
        {
          icon: "IdCard",
          title: "Access Control",
          description:
            "Staff enter with cards, PINs or biometrics while visitors are let in through the intercom, and both appear in the same entry record.",
          link: { text: "Access control systems", href: ROUTES.accessControl },
        },
        {
          icon: "Cctv",
          title: "CCTV",
          description:
            "When a door station calls, the nearest camera can open on the guard's screen, giving a wider view of who is waiting at the entrance.",
          link: { text: "CCTV solutions", href: ROUTES.cctv },
        },
        {
          icon: "Phone",
          title: "IP Phones & PBX",
          description:
            "Door calls can ring existing desk phones, giving reception an office intercom phone system that also releases the door from the handset.",
          link: { text: "IP phone solutions", href: ROUTES.ipPhone },
        },
        {
          icon: "Smartphone",
          title: "Mobile App",
          description:
            "Approved users receive door calls on their phones and can release the door while off site, with app access set per person.",
        },
        {
          icon: "ArrowUpDown",
          title: "Lift Control",
          description:
            "When a visitor is approved, compatible lifts can be sent to the lobby and limited to the floor that visitor is going to.",
        },
        {
          icon: "Monitor",
          title: "Central Management",
          description:
            "Your security team can view all door stations on one console, with call history, device status and user rights managed together.",
        },
      ],
      after: [
        {
          kind: "links",
          title: "Related services",
          columns: 3,
          plainFirst: true,
          items: [
            {
              title: "Biometric Time & Attendance",
              text: "Attendance records that feed payroll",
              href: ROUTES.bio,
            },
            {
              title: "ELV systems in Dubai",
              text: "Low-voltage systems planned as one project",
              href: ROUTES.elv,
            },
            {
              title: "Visitor Management Systems",
              text: "Quick check-in and clear visitor logs.",
              href: ROUTES.vist,
            },
          ],
        },
      ],
    },
    {
      type: "logos",
      label: "Intercom Brands",
      logos: [
        { src: `${LOGO}/dahua-logo.webp`, alt: "Dahua logo" },
        { src: `${LOGO}/hikvision-logo.webp`, alt: "Hikvision logo" },
        { src: `${LOGO}/hanwha-vision-logo.webp`, alt: "Hanwha Vision logo" },
        { src: `${LOGO}/axis-logo.webp`, alt: "Axis logo" },
        { src: `${LOGO}/2n-logo.webp`, alt: "2N logo" },
        { src: `${LOGO}/aiphone-logo.webp`, alt: "Aiphone logo" },
        { src: `${LOGO}/comelit-logo.webp`, alt: "Comelit logo" },
        { src: `${LOGO}/commax-logo.webp`, alt: "Commax logo" },
        { src: `${LOGO}/legrand-logo.webp`, alt: "Legrand logo" },
        { src: `${LOGO}/bosch-logo.webp`, alt: "Bosch logo" },
      ],
    },
    {
      id: "intercom-installation",
      type: "procedure",
      head: {
        tag: "How We Deliver",
        heading: "Intercom Installation\nin Dubai, Door by Door",
        highlightLast: 5,
        subhead:
          "Our intercom installation service starts with a site survey and a design you approve, and finishes with a tested, documented system handed over to your team.",
      },
      items: [
        {
          title: "Site Survey",
          text: "We visit every entrance, test existing cable and note lighting, door hardware and who should answer.",
          receive: { label: "Output", text: "Door-by-door requirements" },
        },
        {
          title: "System Design",
          text: "You get a drawing of panels, screens and cable routes, plus a call plan for each door.",
          receive: {
            label: "Output",
            text: "Approved design and equipment list",
          },
        },
        {
          title: "Supply & Cabling",
          text: "We supply the equipment and run cabling to suit your fit-out schedule and site hours.",
          receive: { label: "Output", text: "Equipment and cabling in place" },
        },
        {
          title: "Installation",
          text: "Door stations, screens and locks are fitted, with surface or flush mounting to match your finishes.",
          receive: { label: "Output", text: "Installed hardware" },
        },
        {
          title: "Configuration & Testing",
          text: "We set up users and call rules, then check picture, audio and door release in daylight and after dark.",
          receive: { label: "Output", text: "Each door tested and signed off" },
        },
        {
          title: "Training & Handover",
          text: "Your team learns to answer calls, open doors and add or remove users before the system goes live.",
          receive: { label: "Output", text: "Documented system ready for use" },
          highlight: true,
        },
      ],
      after: [
        {
          kind: "band",
          title: "Need cover after handover?",
          text: "Intercoms can be included in our annual maintenance contract.",
          buttons: [
            { text: "Book a site survey", href: FORM, hideUrl: true },
            { text: "IT AMC Dubai", href: ROUTES.vist, outline: true },
          ],
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "grid",
      head: {
        tag: "Why GS IT",
        heading: "One Team for\nthe Whole Entrance",
        highlightLast: 3,
        subhead:
          "As an intercom system supplier in Dubai, GS IT also handles the network, phones and security systems a modern intercom depends on.",
      },
      columns: 3,
      items: [
        {
          kicker: "One Partner",
          icon: "Handshake",
          title: "Single Point of Contact",
          description:
            "Intercom, access control, CCTV and network work is handled by one company, giving you a single contact from the first survey through to handover.",
          highlight: true,
        },
        {
          kicker: "IT + ELV",
          icon: "ShieldCheck",
          title: "Secured Like IT",
          description:
            "IP intercoms are network devices, which is why we place them on a dedicated network segment, change default passwords and limit remote access.",
        },
        {
          kicker: "Brand-Flexible",
          icon: "Layers",
          title: "Chosen for Your Site",
          description:
            "We work with several intercom brands and recommend equipment that suits the doors, cabling and budget, with reasons given in the proposal.",
        },
        {
          kicker: "10 Minutes",
          icon: "Timer",
          title: "AMC Critical Response",
          description:
            "Intercoms covered by a GS IT annual maintenance contract receive a remote response to critical issues within 10 minutes of being reported.",
          links: [{ text: "annual maintenance contract", href: ROUTES.vist }],
        },
        {
          kicker: "Dubai-Based",
          icon: "MapPin",
          title: "Local Engineers",
          description:
            "Our engineers are based at Dubai Silicon Oasis and handle intercom installation in Dubai and the other emirates, from first survey to final testing.",
        },
        {
          kicker: "Documented",
          icon: "FileText",
          title: "Yours to Keep",
          description:
            "As-built drawings, user lists and admin logins are handed over at completion, making later changes or a move to another provider easier.",
        },
      ],
    },
    {
      id: "intercom-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Before You Choose\nan Intercom",
        highlightLast: 2,
        subhead: "",
        contact: true,
      },
      left: 7,
      items: [
        {
          question: "What is an intercom system?",
          answer:
            "An intercom system connects a visitor at an entrance with someone inside who can see or hear them, confirm who they are and release the door. Setups range from a single audio unit at a villa gate to networked video panels across several buildings. Most modern intercom solutions can also link to desk phones, cameras and access control.",
        },
        {
          question: "What types of intercom systems are available?",
          answer:
            "IP video, 2-wire video, audio-only and wireless are the main types most intercom suppliers offer, and each suits different wiring and building sizes. Within those, the equipment changes with the location it serves, such as an office reception, an apartment lobby, a villa gate or a lift car. Door count and the cabling already installed usually narrow the options quickly.",
        },
        {
          question: "How much does an intercom system cost in Dubai?",
          answer:
            "Pricing is set per project because the total depends on the number of doors and indoor screens, the choice of audio or video, and how much cabling can be reused. A single villa gate is a small job next to a tower with several hundred apartments. After the site survey, you receive an itemized quote that breaks the intercom installation price down into equipment, cabling and labor.",
        },
        {
          question: "Can I upgrade my old intercom without rewiring?",
          answer:
            "Often yes, provided the existing cable is in good condition and the runs are within the new system's distance limits. Many 2-wire video systems work over older intercom wire, which keeps the cost to install an intercom system lower and avoids opening finished walls. During the survey, we test each run and replace only the sections that fail.",
        },
        {
          question: "What should I check before hiring an intercom company?",
          answer:
            "Look for intercom service providers who visit the site before quoting, test existing cabling and hand over drawings and admin access when the work is complete. Network experience matters too, since most video intercoms now run over IP and share switches with phones and cameras.",
          links: [{ text: "existing cabling", href: ROUTES.cabling }],
        },
        {
          question: "Can I answer the intercom from my phone?",
          answer:
            "Yes, on systems that include a mobile app. A visitor's call then arrives on your phone as a video call, and you can speak to them or open the door from anywhere with internet access. Your administrator decides who has the app and can add or remove users at any time.",
        },
        {
          question: "Can an intercom connect to access control and CCTV?",
          answer:
            "Most IP intercom solutions can connect to both, as long as the brands and software versions are compatible. We confirm this during the survey by checking the access control and CCTV platforms already on site, then plan any new equipment to match.",
        },
        {
          question: "Will an office intercom work with our desk phones?",
          answer:
            "It will if both the intercom and the phone system support SIP, the protocol used by most IP phone systems. With that in place, a video intercom system for an office can ring reception handsets, and some phone models also display the door camera. As an intercom system supplier, we check PBX compatibility before proposing any door station.",
        },
        {
          question: "Can you install an intercom system for a hotel?",
          answer:
            "Yes. An intercom system for a hotel usually covers the main entrance, service and delivery doors, car park barriers and lift cars, with calls routed to the front desk or security office. We plan the intercom system installation around occupancy and schedule work in guest areas for quieter hours.",
        },
        {
          question: "What happens to the intercom during a power cut?",
          answer:
            "Most intercoms stop working without backup power, which is why we often recommend a UPS for the panels, network switch and door release. With one in place, the system keeps running for as long as the UPS battery is sized to last. Lock behavior during a power failure depends on the lock type and approved emergency egress design. We confirm the applicable fire and life safety requirements during design.",
        },
        {
          question: "Do I need SIRA approval for an intercom in Dubai?",
          answer:
            "Whether an intercom in Dubai needs SIRA approval depends on the type of premises and how the system is used. SIRA regulates security systems across the emirate, and an intercom that forms part of a regulated access control or CCTV setup may fall under its requirements. We confirm what applies before design begins.",
        },
        {
          question: "How long does intercom installation take?",
          answer:
            "Timelines depend on door count, cabling work and site access, with villas and small offices taking the least time. Occupied towers take longer because apartment visits have to be scheduled around residents. Your proposal includes a schedule for the video intercom installation in Dubai once the survey is complete.",
        },
        {
          question: "Do you maintain intercom systems after installation?",
          answer:
            "We do, for clients under a GS IT annual maintenance contract (AMC), which covers scheduled checks and fault response. Maintenance and ongoing support are not offered outside an AMC. Systems installed by other intercom suppliers in Dubai can be added to a contract after an initial inspection.",
          links: [
            { text: "annual maintenance contract (AMC)", href: ROUTES.vist },
          ],
        },
      ],
    },
  ],
  contact: {
    tag: "Get Started",
    heading: "Tell Us About\nYour Entrances",
    text: "Tell us what kind of building you have and how many doors need an intercom. We visit the site, check the cabling and agree who should answer each door, then send an itemized proposal with a drawing, equipment list, timeline and full intercom installation cost.",
    contacts: CONTACTS,
    image: ``, // photo layout (was the plain navy layout)
    noImage: true, // plain white section: the photo above is not shown
    formId: "intercom-enquiry",
    formTitle: "Request a Site Survey",
    formSub: "Fields marked * are required.",
    select: {
      name: "space_type",
      label: "Type of building",
      empty: "Not sure yet",
      options: [
        "Offices and commercial buildings",
        "Residential towers and apartments",
        "Villas and homes",
        "Gates, car parks and compounds",
        "Warehouses and industrial sites",
        "Hotels, schools and clinics",
        "Other",
      ],
    },
    fields: [
      {
        name: "enquiry_need",
        label: "What do you need?",
        type: "select",
        show: ["consultation"],
        noEmpty: true,
        options: [
          "New system",
          "Upgrade existing system",
          "Multiple buildings or sites",
          "Talk to an engineer",
        ],
      },
      {
        name: "doors",
        label: "Doors or gates",
        type: "select",
        show: ["consultation"],
        empty: "Not sure",
        options: ["1", "2 to 4", "5 to 10", "11 to 30", "Over 30"],
      },
      {
        name: "intercom_scope",
        label: "What do you need it to include?",
        type: "checks",
        show: ["consultation"],
        full: true,
        options: [
          "Video door entry",
          "Audio intercom",
          "Gate or barrier",
          "Elevator intercom",
          "Link to access control",
          "Mobile app answering",
        ],
      },
    ],
    engineer: "security systems engineer",
    submit: "Request a site survey",
  },
  // Schema from the SEO handoff. The business (the handoff's Organization) is printed once by the site layout; BUSINESS_ID points to it.
  // The WebPage and Service images are added by Index.tsx from the share image (the mobile banner), so they follow the banner.
  // The FAQPage questions are filled from the visible FAQ (solutionJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      publisher: { "@id": BUSINESS_ID },
      mainEntity: { "@id": `${PAGE_URL}#service` },
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Intercom Systems in Dubai",
      serviceType:
        "Intercom System Design, Supply, Installation and Maintenance",
      description:
        "GS IT designs, supplies, installs and maintains audio and video intercom systems for offices, towers, villas and gates, with integration into existing building security systems.",
      url: PAGE_URL,
      provider: { "@id": BUSINESS_ID },
      mainEntityOfPage: { "@id": `${PAGE_URL}#webpage` },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      alternateName: [
        "Video Intercom Dubai",
        "Office Intercom System Dubai",
        "Intercom Installation Dubai",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "ELV & Physical Security",
          item: `${SITE}${ROUTES.elv}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Intercom Systems",
          item: `${SITE}/intercom-systems`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
