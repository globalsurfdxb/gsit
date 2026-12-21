// Generated word for word from the design handoff (ai-40-ganesh-gsit-elv-surveillance-handoff/pages/access-control-systems.html).
import type { ElvPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { ELV_ROUTES as ROUTES, ROBOTS, callbackFields } from "./shared";

const IMG = "/assets/images/access-control-systems";
const TITLE = "Access Control Systems Dubai | Secure Your Premises | GS IT";
const DESCRIPTION =
  "Access control systems in Dubai for doors, gates & lifts. GS IT surveys, designs & installs card, biometric & ANPR entry. Book a site survey.";
const OG_TITLE = "Advanced Access Control Solutions in Dubai";
const OG_DESCRIPTION = "Ensure authorized entry and enhanced security with access control systems tailored to meet your unique requirements.";
const HERO_ALT = "Access card tapped on a turnstile reader that lights up green";
const KICKER = "Access & Building Systems";

export const accessControlSystems: ElvPage = {
  slug: "access-control-systems",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    image: `${IMG}/access-control-systems-og.jpg`,
    imageWidth: 920,
    imageHeight: 765,
    imageAlt: HERO_ALT,
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: {
     tag: "Access Control Systems · Dubai, UAE · Since 2013",
    heading: "Facility Protection:\nAccess Control Solutions in Dubai",
    highlightLast: 5,
    description:
      "GS IT designs and installs access control systems that manage every door, gate and lift for businesses across the UAE. You decide who gets in. The system remembers the rest.",
    buttons: [
      { text: "Book a Site Survey", href: "#quote", outline: false },
      { text: "View Solutions", href: "#solutions", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years in UAE IT Deployment" },
      { value: "1 Team", desc: "Network, CCTV & Access Control" },
      { value: "End-to-End", desc: "Survey, Design & Installation" },
    ],
    image: { src: `${IMG}/access-control-systems-dubai-hero.webp`, alt: HERO_ALT, width: 1856, height: 765 },
    mobileImage: `${IMG}/access-control-systems-dubai-mob-banner.jpeg`,
  },
  sections: [
    {
      id: "overview",
      type: "overview",
      head: { tag: "Access control service overview", heading: "Access Control Systems\nDesigned & Installed by GS IT", highlightLast: 5, subhead: "" },
      paragraphs: [
        "An access control system is a security system that permits or denies entry at doors, gates and lifts based on a credential, and keeps a timestamped record of every attempt. The credential can be a card, a PIN, a phone, a fingerprint or a face.",
        "GS IT surveys each entry point, designs the reader and lock layout, installs the hardware, and connects it to your network and cameras. We then test every door, hand over as-built records, and train your admin team to add users, change rights and pull reports.",
      ],
      points: [
        { icon: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M3 20v-1a6 6 0 0 1 9.5-4.9\"/><path d=\"m15 17 2 2 4-4\"/>", title: "Access Follows the Person", text: "Grant or remove entry rights for one specific user without changing anyone else’s access." },
        { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8M12 17v4M7 9h4M7 12h7\"/>", title: "A Shared Record Across Doors", text: "Each door logs activity to one central dashboard, so you search one place to see who entered and when." },
        { icon: "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7.5V12M5 16.5v-3h14v3\"/>", title: "Runs Alongside Your Network", text: "Readers and controllers connect over your existing IT network and link to your security cameras." },
      ],
      image: { src: `${IMG}/rfid-card-reader-office-entrance.webp`, alt: "Employee holding an RFID card to an access control reader at an office entrance", width: 1400, height: 935 },
    },
    {
      id: "risks",
      type: "risks",
      head: {
        tag: "Why it matters",
        heading: "What Goes Wrong Without\nProper Access Control",
        highlightLast: 3,
        subhead: "Most entry problems stay invisible until something goes missing or an auditor asks for a log.",
      },
      items: [
        { title: "Former Staff Still Get In", text: "Keys and cards that were never returned keep opening doors months after someone leaves." },
        { title: "No Record of Who Entered", text: "A mechanical key leaves no trace, so after an incident there is no log to check." },
        { title: "Shared PIN Codes Spread", text: "One keypad code passed between staff, cleaners and contractors soon reaches people it was never meant for." },
        { title: "One Lost Key Means New Locks", text: "Replacing cylinders and cutting fresh keys for every holder costs money and disrupts the whole team." },
        { title: "Audits Find Gaps", text: "Inspectors and insurers ask for entry records that paper visitor books and mechanical locks cannot produce." },
        { title: "Server Rooms on a Shared Key", text: "Comms rooms often run on one shared key, so anyone holding it reaches your network equipment." },
      ],
    },
    {
      id: "coverage",
      type: "coverage",
      head: {
        tag: "Coverage",
        heading: "From the Gate\nto the Critical Zones",
        highlightLast: 4,
        subhead: "An entry to the building passes through several checkpoints, from the gate outside to the most restricted door inside.",
      },
      items: [
        {
          image: { src: `${IMG}/vehicle-access-control-system.webp`, alt: "Vehicle Access Control System", width: 263, height: 192 },
          label: "Vehicle entry",
          title: "Validates Plates & Tags at the Entry Gate",
          text: "Number plate recognition (ANPR) or a windscreen RFID tag clears approved vehicles at the gate, and others wait for a quick manual check.",
        },
        {
          image: { src: `${IMG}/commercial-access-control-system.webp`, alt: "Commercial Access Control Systems", width: 263, height: 192 },
          label: "Lobby",
          title: "Turnstiles & Flap Barriers Manage Foot Traffic",
          text: "Staff badge through the gates without breaking stride, while visitors sign in and receive a temporary pass at the desk.",
        },
        {
          image: { src: `${IMG}/elevator-access-control-system.webp`, alt: "Elevator Access Control System", width: 263, height: 192 },
          label: "Vertical movement",
          title: "Elevators Stop at Permitted Floors Only",
          text: "A credential presented inside the lift decides which floor buttons respond, keeping people to the floors they can access.",
        },
        {
          image: { src: `${IMG}/office-access-control-system.webp`, alt: "Office Access Control System", width: 263, height: 192 },
          label: "Interior doors",
          title: "Doors Open Only to the Right Personnel",
          text: "Each suite, department and meeting room has a reader that scans a credential and checks the role before letting anyone in.",
        },
        {
          image: { src: `${IMG}/data-center-access-control-system.webp`, alt: "Data Center Access Control System", width: 263, height: 192 },
          label: "High-security areas",
          title: "Strict Controls for Sensitive Rooms",
          text: "Confidential areas allow only approved staff through a tighter credential check, such as card plus fingerprint, with each entry and exit logged for review.",
        },
      ],
    },
    {
      id: "solutions",
      type: "solutions",
      head: {
        tag: "Our solutions",
        heading: "Automated Access,\nMobility & Perimeter Control",
        highlightLast: 4,
        subhead: "We design, install and manage access control solutions across the UAE, customized to your specific requirements.",
      },
      groups: [
        {
          title: "Building Access Control Solutions",
          count: "6 solutions",
          items: [
            { icon: "<rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"2\"/><rect x=\"8.5\" y=\"6\" width=\"7\" height=\"4\" rx=\"1\"/><path d=\"M9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01M15 17h.01\"/>", title: "Door Access Control Systems", text: "Card readers and keypads with electric locks restrict access at main entries, staff suites and shared doors." },
            { icon: "<path d=\"M12 11v4M8.5 7.5A5 5 0 0 1 17 11v2M7 11a5 5 0 0 0 .5 2.2M12 7a4 4 0 0 0-4 4v1c0 2 .6 3.9 1.6 5.5M16 14c0 2.4-.6 4.3-1.4 6\"/><path d=\"M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2\"/>", title: "Biometric Access Control", text: "Face and fingerprint readers unlock a door only when the scan matches an enrolled staff member." },
            { icon: "<path d=\"M4 21V8M20 21V8M4 8h5M20 8h-5\"/><path d=\"M9 8l3 3M15 8l-3 3\"/><path d=\"M2 21h20M12 14v7\"/>", title: "Flap Barriers & Turnstiles", text: "Physical speed gates pair with badge scanners to control pedestrian entry at lobbies and staff entrances." },
            { icon: "<rect x=\"4\" y=\"2.5\" width=\"16\" height=\"19\" rx=\"2\"/><path d=\"M12 2.5v19M8 9l-1.5 2h3zM16 13l1.5-2h-3z\"/>", title: "Elevator & Floor-Level Control", text: "Lift controls limit elevator stops to authorized floors based on badge rights, where the lift system supports it." },
            { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"11\" r=\"2.2\"/><path d=\"M5.5 16a3.5 3.5 0 0 1 7 0M14 10h4M14 13h3\"/>", title: "Visitor Management Systems", text: "Digital kiosks log guests, issue temporary passes, and alert host staff on arrival." },
            { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M7 13l2 2-2 2M12 17h5\"/>", title: "Centralized Access Management", text: "One management platform holds door policies, schedules and user rights for every facility location you run." },
          ],
        },
        {
          title: "Vehicle Access & Parking Management",
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M7 13l2 2-2 2M12 17h5\"/>",
          count: "3 solutions",
          image: { src: `${IMG}/vehicle-access-barrier-gate-car-park.webp`, alt: "Vehicle access control terminal and barrier gate at a car park entrance", width: 1200, height: 689 },
          items: [
            { icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M9 17V7h4a3 3 0 0 1 0 6H9\"/>", title: "Automated Parking & Occupancy Guidance", text: "Bay sensors and overhead LED indicators guide drivers straight to available slots." },
            { icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><path d=\"M14 14h3v3M21 14v.01M14 21h.01M17 21h4v-4\"/>", title: "Visitor & Ticketed Parking Systems", text: "Automated pay kiosks and QR ticket dispensers handle guest validation and payment at the exit barrier." },
            { icon: "<path d=\"M3 21V9h3v12M6 11h15v3H6\"/><path d=\"M9 11l3 3M13 11l3 3M17 11l3 3\"/>", title: "Gate Access Control & Perimeter Security", text: "RFID/ANPR barriers manage daily traffic, while PAS 68 or IWA 14-1 rated bollards resist hostile vehicle impacts." },
          ],
        },
      ],
    },
    {
      id: "amc",
      type: "amc",
      image: { src: `${IMG}/mobile-access-video-intercom-entrance.webp`, alt: "Employee using mobile access at a video intercom panel by a building entrance", width: 1200, height: 976 },
      heading: "Need Reliable AMC Support\nfor Your Access Control Systems?",
      highlightLast: 5,
      text: "Locks, readers and controllers need scheduled checks, firmware updates and battery tests to keep every entry point working. Our AMC plans cover preventive visits and fault response across the UAE.",
      button: { text: "Discuss an AMC Plan", href: "#quote" },
    },
    {
      id: "features",
      type: "features",
      head: {
        tag: "Key features",
        heading: "How Access Control Systems\nSimplify Entry Management",
        highlightLast: 3,
        subhead: "The gate, the lobby, the lifts, and the doors report into the same centralized system, so control and evidence sit in one place.",
      },
      items: [
        { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 9h4M7 13h10M7 16h6\"/><circle cx=\"16\" cy=\"9\" r=\"1.5\"/>", title: "Role-Based Permissions", text: "Door rights attach to job roles, so a role change in HR or Active Directory updates access." },
        { icon: "<path d=\"M3 12h4l3-8 4 16 3-8h4\"/>", title: "Real-Time Activity Tracking", text: "Each badge swipe, denied attempt and door held open shows on the dashboard within seconds." },
        { icon: "<path d=\"M3 7h11l3 2v4l-3 2H3z\"/><path d=\"M17 11h4M6 15v4\"/>", title: "Connected CCTV & Intercom", text: "Camera feeds and intercom calls appear beside door events, so operators can see who is at the door." },
        { icon: "<path d=\"M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/>", title: "Automated Threat Alerts", text: "A door forced open or propped open too long sends an alert to your security team at once." },
        { icon: "<path d=\"M3 21h18M5 21V8l5-3v16M14 21V10l5 2v9\"/>", title: "Centralized Multi-Site Management", text: "Manage doors across all company locations from one login screen, with each branch reporting to the same server." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m5.6 5.6 12.8 12.8\"/>", title: "Behavior-Based Restriction", text: "On supported platforms, unusual entry patterns flag a credential so your team can review or revoke it." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", title: "Scheduled Access Windows", text: "Credentials work only during set hours, so a cleaner’s card stops opening doors after the shift ends." },
        { icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M13 11v6M10 14l3 3 3-3\"/>", title: "Exportable Audit Trails", text: "Pull a complete access report for any date range, door or person you need to review." },
      ],
    },
    {
      id: "industries",
      type: "sites",
      head: {
        tag: "Where it applies",
        heading: "Matching the System\nto Your Site",
        highlightLast: 3,
        subhead: "Access control solutions suit some premises more than others. Here’s where a dedicated system can be helpful for access management.",
      },
      items: [
        { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"1\"/><path d=\"M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3\"/>", title: "Corporate Offices", text: "Control access to every floor, door, and shared workspace with one card per employee." },
        { icon: "<path d=\"M3 21h18M5 21V5h6v16M13 21V9h6v12M7.5 9h1M7.5 13h1M15.5 13h1M15.5 17h1\"/>", title: "Multi-Tenant Buildings", text: "Each tenant’s staff reach only their own floors, lift stops and shared amenities." },
        { icon: "<circle cx=\"7\" cy=\"7\" r=\"2.5\"/><circle cx=\"17\" cy=\"7\" r=\"2.5\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M3 20a4 4 0 0 1 8 0M13 20a4 4 0 0 1 8 0\"/>", title: "High-Footfall Premises", text: "Guide guest flow through high-traffic venues with turnstiles and visitor passes instead of extra staff." },
        { icon: "<path d=\"M3 21V9l9-5 9 5v12\"/><path d=\"M7 21v-8h10v8M7 17h10\"/>", title: "Industrial & Storage Sites", text: "Track user movement across warehouses, loading bays and active work zones, including contractor shifts." },
        { icon: "<path d=\"M3 17h18v2H3z\"/><path d=\"M5 17a7 7 0 0 1 14 0\"/><path d=\"M10 10V6h4v4\"/>", title: "Construction & Property Sites", text: "Separate contractors from tenants during construction work with time-limited credentials that expire at handover." },
        { icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>", title: "Regulated Facilities", text: "Keep detailed entry logs ready for official authority audits, with retention periods set to your sector’s rules." },
        { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M8 5v14M3 10h5M3 14h5\"/>", title: "Event & Exhibition Venues", text: "Process large crowd volumes through main check-in gates using QR or RFID badges printed at registration." },
        { icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3M12 14v3\"/>", title: "Restricted Zones", text: "Server rooms and executive floors open only for a short, named list of approved staff." },
      ],
    },
    {
      id: "ac-steps",
      type: "steps",
      head: {
        tag: "Deployment procedure",
        heading: "A Clear, Structured Path\nto Access Security",
        highlightLast: 3,
        subhead: "We keep you informed throughout the project to avoid surprises and minimize disruption to daily operations.",
      },
      items: [
        { title: "Assess", text: "On-site evaluations audit every door, gate and lift requiring coverage, including existing cabling and locks." },
        { title: "Design", text: "Engineers specify hardware and software for your scope, and the design passes a compliance check before anything is ordered." },
        { title: "Procure", text: "Hardware is sourced through authorized vendor channels and checked before delivery to site." },
        { title: "Install", text: "Our technicians fit readers, locks and controllers, with noisy work scheduled outside business hours where needed." },
        { title: "Integrate & Test", text: "We connect the system to your cameras, network and fire alarm, then test every door before handover." },
        { title: "Manage", text: "Optional AMC plans cover firmware updates, preventive checks and ongoing tuning after handover." },
      ],
    },
    {
      id: "ac-partners",
      type: "partners",
      head: {
        tag: "Our partners",
        heading: "Trusted Technology\nAlliances",
        highlightLast: 1,
        subhead: "We specify hardware from established vendors and match the brand to your doors, site and budget.",
      },
      logos: [
        { src: `${IMG}/logo-bosch.webp`, alt: "Bosch logo", width: 160, height: 40 },
        { src: `${IMG}/logo-honeywell.webp`, alt: "Honeywell logo", width: 214, height: 40 },
        { src: `${IMG}/logo-watchnet.webp`, alt: "WatchNET Access logo", width: 179, height: 40 },
        { src: `${IMG}/logo-bft.webp`, alt: "BFT logo", width: 55, height: 40 },
        { src: `${IMG}/logo-fermax.webp`, alt: "Fermax logo", width: 213, height: 40 },
      ],
    },
    {
      id: "why",
      type: "why",
      head: { tag: "The GS IT model", heading: "One Partner.\nComplete Security Coverage.", highlightLast: 3, subhead: "" },
      lead: {
        badge: "The GS IT approach",
        value: `${portfolioFormatted.clients}+`,
        label: "Businesses across the UAE trust us with their facility protection",
        text: `GS IT designs, deploys, and maintains your access control, CCTV and network as one coordinated system, backed by ${portfolioData.years}+ years of IT deployment in the UAE. That integrated approach is why over ${portfolioFormatted.clients} businesses across the UAE trust us with their facility protection.`,
      },
      items: [
        { icon: "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7.5V12M5 16.5v-3h14v3\"/>", title: "Network & Security Under One Team", text: "The engineers who cable your doors also configure the switches and VLANs your controllers run on." },
        { icon: "<path d=\"M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z\"/>", title: "Vendor-Neutral Hardware Choice", text: "We recommend the reader and controller brand that fits your site, not the one with the best margin." },
        { icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>", title: "Compliance Checked Before Ordering", text: "Every Dubai design is checked against SIRA requirements before hardware is ordered, so nothing gets replaced later." },
        { icon: "<path d=\"M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z\"/><path d=\"M5 21h14\"/>", title: "Fire Alarm Release Wired In", text: "Doors on escape routes are wired to release when the fire alarm triggers, as UAE fire code requires." },
        { icon: "<path d=\"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z\"/>", title: "Work Outside Business Hours", text: "Drilling, cabling and lock changes in occupied offices can run in evenings or at weekends." },
        { icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>", title: "As-Built Records at Handover", text: "You receive door schedules, wiring drawings, configuration backups and test results for every reader and lock." },
      ],
    },
    {
      id: "compliance",
      type: "compliance",
      head: { tag: "Compliance", heading: "Keeps You Prepared\nfor Regulatory Audits", highlightLast: 3, subhead: "" },
      lead: "Access control regulations vary across industries and emirates, making compliant logging essential during authority evaluations. In Dubai, the Security Industry Regulatory Agency (SIRA) sets specifications for access control systems and locks in its Preventive Systems Manual.",
      text: "GS IT designs access control solutions in Dubai against these SIRA requirements and hands over audit-ready documentation for regulatory approvals. Where you store fingerprint or face data, the system also has to meet UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection, or DIFC and ADGM data rules for free zone sites.",
      button: { text: "Plan a SIRA-Compliant Setup", href: "#quote" },
      card: {
        logo: { src: `${IMG}/logo-sira.webp`, alt: "SIRA, Security Industry Regulatory Agency logo", width: 80, height: 80 },
        title: "SIRA-Aligned Delivery",
        sub: "Dubai & UAE regulatory standards",
        checks: [
          "SIRA Preventive Systems Manual checked at design",
          "Fire alarm release on escape-route doors",
          "Equipment certificates, configuration records & test results",
        ],
      },
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Related services",
        heading: "More in\nAccess & Building Systems",
        highlightLast: 3,
        subhead: "Other systems in the same part of our ELV & Surveillance range.",
      },
      items: [
        { kicker: KICKER, title: "Biometric Time & Attendance", text: "Fingerprint & face clock-in linked to payroll.", href: ROUTES.biometric },
        { kicker: KICKER, title: "Intercom Systems", text: "Audio & video door entry for buildings & villas.", href: ROUTES.intercom },
        { kicker: KICKER, title: "Visitor Management", text: "Check-in kiosks, Emirates ID reading & visitor badges.", href: ROUTES.visitor },
        { kicker: KICKER, title: "Queue Management", text: "Ticket kiosks, calling displays & wait-time reports.", href: ROUTES.queue },
      ],
    },
    {
      id: "quote",
      type: "callback",
      image: `${IMG}/office-card-reader-access-check.webp`,
      imageRatio: 0.75,
      mobileImage: `${IMG}/office-card-reader-access-check-mob.webp`,
      mobileImageRatio: 765 / 920,
      heading: "Map Out the Right\nAccess Setup for Your Property",
      highlightLast: 5,
      text: "Tell us about your layout, doorways, and vehicle gates. Our team will prepare a clear security proposal customized to your operational needs.",
      ticks: ["No-Cost Site Assessment", "One Provider, End to End", "As-Built Records at Handover", "Long-Term AMC Support"],
      // Hidden: the form beside this section is the only action
      // buttons: [
      //   { text: "Book a Site Survey", href: "#quote" },
      //   { text: "See How We Deploy", href: "#ac-steps" },
      // ],
      form: {
        title: "Request a Call Back",
        subtitle: "Tell us about your doors, floors and vehicle gates, and an engineer will plan your site survey.",
        submitText: "Request Call Back",
        fields: callbackFields([
          "Door access control",
          "Biometric access control",
          "Flap barriers & turnstiles",
          "Elevator & floor-level control",
          "Visitor management",
          "Vehicle access & parking",
          "Access control AMC",
          "Other",
        ]),
      },
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "What Clients Ask\nWhen Exploring Options",
        highlightLast: 3,
        subhead: "Straight answers on cost, compliance, timelines and what happens after handover.",
      },
      items: [
        {
          question: "Do you integrate access control with our existing security stack?",
          answer:
            "Yes, access control can connect to your existing CCTV and intercoms, usually on the same management platform. That’s often where the real value shows up: an unusual door event can trigger a camera to record automatically. Cameras that support ONVIF, or that have a driver for the chosen platform, connect most directly. Older equipment gets assessed case by case. Where it can’t integrate directly, we plan a phased replacement, so the whole system doesn’t need to change at once.",
        },
        {
          question: "What are the compliance requirements for access control systems in the UAE?",
          answer:
            "Most compliance requirements for access control systems in the UAE cover approved equipment, record-keeping and data retention for entry logs, and they vary by emirate and type of premises. In Dubai, the Security Industry Regulatory Agency (SIRA) sets specifications for access control systems and locks in its Preventive Systems Manual. We check each design against these requirements before any hardware gets ordered. Doors on escape routes must release when the fire alarm triggers, under the UAE Fire and Life Safety Code of Practice. Stored fingerprint or face data also falls under UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection, with separate rules in DIFC and ADGM. After installation, we hand over equipment certificates, configuration records and test results for inspections.",
        },
        {
          question: "How scalable is the system if my business expands to multiple locations?",
          answer:
            "Most access control platforms scale to multiple locations, because each new site joins the same central platform. Enterprise access control solutions let a business run one site or ten from a single dashboard. Permissions, schedules, and reporting stay consistent across each site you operate. The practical limits are the platform’s door and user licenses and the link between branches, which we size during design.",
        },
        {
          question: "Does access control replace a separate time attendance system?",
          answer:
            "It can, if the access control platform can export clock-in data to your HR or payroll system. Clock-in and clock-out times then come straight from door and gate activity, with no separate time-tracking device needed. This works best when the HR system supports an open API or a standard data export such as CSV. We agree with you which doors count as clock-in points before go-live.",
        },
        {
          question: "What happens if the access control system goes offline or there’s a network failure?",
          answer:
            "Most enterprise door controllers keep working on locally stored permissions when the network drops. The controller at each door holds its own copy of who’s allowed through, so daily access doesn’t depend on constant connectivity. Once the network returns, activity that happened offline syncs back to the central system automatically. A power cut is different: each lock follows its fail-safe or fail-secure setting, and a UPS on the controllers keeps doors working for a limited time. Some cloud-only readers need a live connection, so we check this before choosing hardware.",
        },
        {
          question: "How long does access control installation take for a single site?",
          answer:
            "Most single-site access control installations take two to four weeks, depending on the number of entry points involved. Multi-site or high-security projects take longer because of additional cabling, lift integration and testing. Lead times for biometric readers or rated bollards can add time before work starts. We confirm an exact timeline only after the site assessment.",
        },
        {
          question: "What happens if an employee loses their access card or phone?",
          answer:
            "Most lost access cards and phone credentials can be deactivated from the admin dashboard within minutes of you reporting them. Once the change reaches the door controllers, the lost card or phone stops opening doors, even if someone else finds it. A replacement credential can be issued the same day without touching anyone else’s access.",
        },
        {
          question: "Cloud or on-premise access control: which suits my business?",
          answer:
            "Cloud and on-premise access control both work, and the right choice depends on your network, your IT team and your data rules. On-premise keeps the server and logs on your site, which suits businesses that must hold data locally. Cloud management lets you change rights and view reports from anywhere, but it depends on a stable internet link. Many systems also support a hybrid setup, with door controllers on-premise and the dashboard in the cloud. If your sector requires data to stay in the UAE, we confirm the cloud provider’s hosting region before you commit.",
        },
        {
          question: "What determines the cost of an access control system in Dubai?",
          answer:
            "Most access control costs come from three things: the number of doors, the credential type and whether cloud hosting is involved. Glass doors, fire-rated doors and lift integration add cost because they need specific locks or interfaces. Projects range from a single-door card reader to a multi-building biometric rollout with visitor management included. GS IT provides a detailed quote after the site assessment, once the actual scope is clear.",
        },
        {
          question: "Do you provide support after the access control system is installed?",
          answer:
            "Yes, GS IT supports access control systems after handover through an Annual Maintenance Contract (AMC). AMC visits cover lock alignment, door closer checks, controller battery tests and firmware updates for readers and controllers. Ongoing management and fault response are included only under an AMC contract, and support outside one is quoted per visit. Response times are set in the contract. See our AMC support plans.",
          links: [{ text: "AMC support plans", href: ROUTES.itAmc }],
        },
      ],
    },
  ],
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      alternateName: "GS IT (Global Surf IT Infrastructure)",
      slogan: "One Partner. Every Layer of Your IT.",
      description: "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
      url: `${SITE}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/logo.svg`,
        width: 136,
        height: 41
      },
      image: `${SITE}/assets/images/logo.svg`,
      telephone: contactData.phone,
      email: "hello@gs-it.ae",
      address: {
        "@type": "PostalAddress",
        streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        postalCode: "13653",
        addressCountry: "AE"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 25.117789,
        longitude: 55.390675
      },
      hasMap: "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          opens: "08:30",
          closes: "17:30"
        }
      ],
      areaServed: [
        {
          "@type": "City",
          name: "Dubai"
        },
        {
          "@type": "Country",
          name: "United Arab Emirates"
        }
      ],
      sameAs: [
        "https://twitter.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.instagram.com/gsituae/"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE}/access-control-systems#webpage`,
      url: `${SITE}/access-control-systems`,
      name: "Access Control Systems Dubai | Secure Your Premises | GS IT",
      description: "Access control systems in Dubai for doors, gates & lifts. GS IT surveys, designs & installs card, biometric & ANPR entry. Book a site survey.",
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "GS IT",
        publisher: {
          "@id": `${SITE}/#organization`
        }
      },
      publisher: {
        "@id": `${SITE}/#organization`
      },
      about: {
        "@id": `${SITE}/access-control-systems#service`
      },
      breadcrumb: {
        "@id": `${SITE}/access-control-systems#breadcrumb`
      },
      mainEntity: {
        "@id": `${SITE}/access-control-systems#service`
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${SITE}/access-control-systems#primaryimage`,
        url: `${SITE}/assets/images/access-control-systems/access-control-systems-og.jpg`,
        width: 920,
        height: 765,
        caption: "Access control systems in Dubai: fingerprint reader, RFID card reader, turnstile and mobile access"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/access-control-systems#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE}/`
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "ELV Solutions",
          item: `${SITE}/elv-company-in-dubai`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Access Control Systems",
          item: `${SITE}/access-control-systems`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/access-control-systems#service`,
      name: "Access Control Solutions in Dubai",
      serviceType: "Access Control System Design, Installation & Maintenance",
      description: "GS IT designs and installs access control systems that manage every door, gate and lift for businesses across the UAE. You decide who gets in. The system remembers the rest.",
      url: `${SITE}/access-control-systems`,
      image: `${SITE}/assets/images/access-control-systems/access-control-systems-og.jpg`,
      mainEntityOfPage: {
        "@id": `${SITE}/access-control-systems#webpage`
      },
      provider: {
        "@id": `${SITE}/#organization`
      },
      areaServed: {
        "@type": "Country",
        name: "United Arab Emirates"
      },
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Visitor Management Systems",
          url: `${SITE}/visitor-management-system`
        },
        {
          "@type": "Service",
          name: "Queue Management Systems",
          url: `${SITE}/queue-management-system`
        },
        {
          "@type": "Service",
          name: "Intercom Systems",
          url: `${SITE}/intercom-systems`
        },
        {
          "@type": "Service",
          name: "Biometric Attendance System",
          url: `${SITE}/biometric-attendance-solutions-dubai`
        }
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Automated Access Mobility & Perimeter Control",
        itemListElement: [
          {
            "@type": "OfferCatalog",
            name: "Building Access Control Solutions",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Door Access Control Systems",
                  description: "Card readers and keypads with electric locks restrict access at main entries, staff suites and shared doors."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Biometric Access Control",
                  description: "Face and fingerprint readers unlock a door only when the scan matches an enrolled staff member."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Flap Barriers & Turnstiles",
                  description: "Physical speed gates pair with badge scanners to control pedestrian entry at lobbies and staff entrances."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Elevator & Floor-Level Control",
                  description: "Lift controls limit elevator stops to authorized floors based on badge rights, where the lift system supports it."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Visitor Management Systems",
                  description: "Digital kiosks log guests, issue temporary passes, and alert host staff on arrival."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Centralized Access Management",
                  description: "One management platform holds door policies, schedules and user rights for every facility location you run."
                }
              }
            ]
          },
          {
            "@type": "OfferCatalog",
            name: "Vehicle Access & Parking Management",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Automated Parking & Occupancy Guidance",
                  description: "Bay sensors and overhead LED indicators guide drivers straight to available slots."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Visitor & Ticketed Parking Systems",
                  description: "Automated pay kiosks and QR ticket dispensers handle guest validation and payment at the exit barrier."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Gate Access Control & Perimeter Security",
                  description: "RFID/ANPR barriers manage daily traffic, while PAS 68 or IWA 14-1 rated bollards resist hostile vehicle impacts."
                }
              }
            ]
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/access-control-systems#faq`,
      isPartOf: {
        "@id": `${SITE}/access-control-systems#webpage`
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you integrate access control with our existing security stack?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, access control can connect to your existing CCTV and intercoms, usually on the same management platform. That’s often where the real value shows up: an unusual door event can trigger a camera to record automatically. Cameras that support ONVIF, or that have a driver for the chosen platform, connect most directly. Older equipment gets assessed case by case. Where it can’t integrate directly, we plan a phased replacement, so the whole system doesn’t need to change at once."
          }
        },
        {
          "@type": "Question",
          name: "What are the compliance requirements for access control systems in the UAE?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most compliance requirements for access control systems in the UAE cover approved equipment, record-keeping and data retention for entry logs, and they vary by emirate and type of premises. In Dubai, the Security Industry Regulatory Agency (SIRA) sets specifications for access control systems and locks in its Preventive Systems Manual. We check each design against these requirements before any hardware gets ordered. Doors on escape routes must release when the fire alarm triggers, under the UAE Fire and Life Safety Code of Practice. Stored fingerprint or face data also falls under UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection, with separate rules in DIFC and ADGM. After installation, we hand over equipment certificates, configuration records and test results for inspections."
          }
        },
        {
          "@type": "Question",
          name: "How scalable is the system if my business expands to multiple locations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most access control platforms scale to multiple locations, because each new site joins the same central platform. Enterprise access control solutions let a business run one site or ten from a single dashboard. Permissions, schedules, and reporting stay consistent across each site you operate. The practical limits are the platform’s door and user licenses and the link between branches, which we size during design."
          }
        },
        {
          "@type": "Question",
          name: "Does access control replace a separate time attendance system?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It can, if the access control platform can export clock-in data to your HR or payroll system. Clock-in and clock-out times then come straight from door and gate activity, with no separate time-tracking device needed. This works best when the HR system supports an open API or a standard data export such as CSV. We agree with you which doors count as clock-in points before go-live."
          }
        },
        {
          "@type": "Question",
          name: "What happens if the access control system goes offline or there’s a network failure?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most enterprise door controllers keep working on locally stored permissions when the network drops. The controller at each door holds its own copy of who’s allowed through, so daily access doesn’t depend on constant connectivity. Once the network returns, activity that happened offline syncs back to the central system automatically. A power cut is different: each lock follows its fail-safe or fail-secure setting, and a UPS on the controllers keeps doors working for a limited time. Some cloud-only readers need a live connection, so we check this before choosing hardware."
          }
        },
        {
          "@type": "Question",
          name: "How long does access control installation take for a single site?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most single-site access control installations take two to four weeks, depending on the number of entry points involved. Multi-site or high-security projects take longer because of additional cabling, lift integration and testing. Lead times for biometric readers or rated bollards can add time before work starts. We confirm an exact timeline only after the site assessment."
          }
        },
        {
          "@type": "Question",
          name: "What happens if an employee loses their access card or phone?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most lost access cards and phone credentials can be deactivated from the admin dashboard within minutes of you reporting them. Once the change reaches the door controllers, the lost card or phone stops opening doors, even if someone else finds it. A replacement credential can be issued the same day without touching anyone else’s access."
          }
        },
        {
          "@type": "Question",
          name: "Cloud or on-premise access control: which suits my business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cloud and on-premise access control both work, and the right choice depends on your network, your IT team and your data rules. On-premise keeps the server and logs on your site, which suits businesses that must hold data locally. Cloud management lets you change rights and view reports from anywhere, but it depends on a stable internet link. Many systems also support a hybrid setup, with door controllers on-premise and the dashboard in the cloud. If your sector requires data to stay in the UAE, we confirm the cloud provider’s hosting region before you commit."
          }
        },
        {
          "@type": "Question",
          name: "What determines the cost of an access control system in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most access control costs come from three things: the number of doors, the credential type and whether cloud hosting is involved. Glass doors, fire-rated doors and lift integration add cost because they need specific locks or interfaces. Projects range from a single-door card reader to a multi-building biometric rollout with visitor management included. GS IT provides a detailed quote after the site assessment, once the actual scope is clear."
          }
        },
        {
          "@type": "Question",
          name: "Do you provide support after the access control system is installed?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, GS IT supports access control systems after handover through an Annual Maintenance Contract (AMC). AMC visits cover lock alignment, door closer checks, controller battery tests and firmware updates for readers and controllers. Ongoing management and fault response are included only under an AMC contract, and support outside one is quoted per visit. Response times are set in the contract. See our AMC support plans."
          }
        }
      ]
    }
  ],
};
