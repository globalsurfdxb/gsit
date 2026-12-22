// Built word for word from the design handoff (gsit-wifi-pages-handoff/pages/hospitality-wifi-solutions.html), on the shared solution-page sections.
import type { CyberSolutionPage } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { businessRef } from "@/app/components/common/businessSchema";
import { CONTACTS, ROUTES } from "../shared/it-infrastructure-shared";

const SLUG = "hospitality-wifi-solutions";
const URL = `${CANONICAL_SITE}/${SLUG}`; // og:url and schema on the live domain, as in the handoff
const FORM = "#enquiry";
const IMG = "/assets/images/hospitality-wifi";
const HERO_ALT = "Guest working on a laptop beside a resort pool, with a Wi-Fi access point on the ceiling above";

const TITLE = "Wi-Fi for Hotels in Dubai | Hotel WiFi Solutions | GS IT";
const DESCRIPTION =
  "Wi-Fi for hotels, resorts and serviced apartments in Dubai. GS IT designs, installs and supports guest, staff and event networks. Book a survey today.";
const SOCIAL_DESCRIPTION = "Guest, staff and event Wi-Fi for hotels across the UAE, planned from a site survey and supported after opening.";

// Icons from the design (inner markup of 24×24 outline SVGs)
const I = {
  people: "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2.5\"/><path d=\"M3 20c0-3.300 2.700-6 6-6s6 2.700 6 6M15 14.500c3 0 6 2 6 5.500\"/>",
  bell: "<path d=\"M4 18h16M5 18a7 7 0 0 1 14 0M12 11V8M10 8h4\"/>",
  building: "<path d=\"M4 21V4h10v17M14 9h6v12M2 21h20M7.5 8h3M7.5 12h3M7.5 16h3M17 13v.01M17 17v.01\"/>",
  key: "<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"m11 12 8-8M16 7l3 3\"/>",
  bars: "<path d=\"M4 20V10M10 20V4M16 20v-8M22 20H2\"/>",
  event: "<path d=\"M3 5h18v10H3zM12 15v3M8 21l4-3 4 3\"/>",
  shield: "<path d=\"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z\"/><path d=\"m9 12 2 2 4-4\"/>",
  cabling: "<path d=\"M6 3v6a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v6\"/><rect x=\"3\" y=\"3\" width=\"6\" height=\"4\"/><rect x=\"15\" y=\"17\" width=\"6\" height=\"4\"/>",
  monitor: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4M6.5 10H9l1.5-2.5L13 12.500l1.500-2.500h3\"/>",
  bed: "<path d=\"M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6\"/><circle cx=\"6.5\" cy=\"11.5\" r=\"1.6\"/>",
  card: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 10h18M7 15h4\"/>",
  clock: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
};

export const hospitalityWifiSolutions: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: "index, follow, max-image-preview:large",
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogUrl: URL,
    ogTitle: TITLE,
    ogDescription: SOCIAL_DESCRIPTION,
    // Share image: the page's mobile banner (its real size and type)
    image: `${IMG}/hotel-wifi-hero-960.webp`,
    imageWidth: 960,
    imageHeight: 425,
    imageType: "image/webp",
    imageAlt: "Guest working on a laptop beside a resort pool",
    twitterTitle: TITLE,
    twitterDescription: SOCIAL_DESCRIPTION,
  },
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Wi-Fi Solutions", href: ROUTES.wifi }, { label: "Hospitality Wi-Fi" }],
    tag: "Hospitality Wi-Fi solutions",
    heading: "Wi-Fi for Hotels\nand Resorts in Dubai",
    highlightLast: 4,
    description:
      "Guests notice hotel Wi-Fi when it fails, and then they mention it in the review. GS IT designs, installs and supports Wi-Fi for hotels, resorts and serviced apartments across the UAE, from the guest room to the pool deck.",
    buttons: [
      { text: "Book a site survey", href: FORM, outline: false, hideUrl: true },
      { text: "Compare hotel designs", href: "#placement", outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Serving businesses in the UAE" },
      { value: `${portfolioFormatted.clients}+ Clients`, desc: "Across the UAE" },
      { value: "10 Minutes", desc: "Remote critical response for AMC clients" },
      { value: "24/7", desc: "Remote support" },
    ],
    image: { src: `${IMG}/hotel-wifi-hero.webp`, alt: HERO_ALT, width: 1886, height: 834 },
    mobileImage: `${IMG}/hotel-wifi-hero-960.webp`,
  },
  sections: [
    {
      id: "clients",
      type: "partners",
      head: {
        tag: "Hospitality clients",
        heading: "Trusted by Hotels\nand Resorts Across the UAE",
        highlightLast: 5,
        subhead: "Our clients include luxury hotels and international hotel groups.",
      },
      logos: [
        { src: "/assets/images/home/org/org21.svg", alt: "Bvlgari Hotels and Resorts", width: 190, height: 73 },
        { src: "/assets/images/home/org/org5.svg", alt: "Sofitel Luxury Hotels", width: 190, height: 73 },
        { src: "/assets/images/home/org/org19.svg", alt: "Pullman Hotels and Resorts", width: 190, height: 73 },
        { src: "/assets/images/home/org/org3.svg", alt: "Swiss International Hotels and Resorts", width: 190, height: 73 },
      ],
    },
    {
      id: "overview",
      type: "tiles",
      head: {
        tag: "Overview",
        heading: "One Hotel Network.\nThree Groups Depend on It.",
        highlightLast: 5,
        subhead: "Guests judge the Wi-Fi, but the hotel runs on it too. We plan for all three groups before choosing a single access point.",
      },
      items: [
        {
          icon: I.people,
          title: "Your guests",
          text: "They arrive with a phone, a laptop and often a tablet. They expect one login, a video call that holds and a film that plays after dinner, when every other room is doing the same.",
        },
        {
          icon: I.bell,
          title: "Your team",
          text: "Housekeeping apps, mobile check-in and tableside ordering move with the person carrying them. A dead spot in a service corridor slows the whole shift.",
        },
        {
          icon: I.building,
          title: "Your building",
          text: "Door locks, room controls, TVs, cameras and payment terminals share the cabling and switches. They need their own space on the network, away from guests.",
        },
      ],
    },
    {
      id: "placement",
      type: "placement",
      head: {
        tag: "Access point placement",
        heading: "The Best Wi-Fi System for Hotels\nStarts in the Guest Room",
        highlightLast: 5,
        subhead: "Where the access points go matters more than the brand on them. These are the three designs hotels use, and how they compare.",
      },
      items: [
        {
          badge: "Recommended",
          featured: true,
          image: { src: `${IMG}/placement-1.svg`, alt: "Hotel floor plan with an access point in every guest room and even signal in all rooms", width: 400, height: 250 },
          title: "One in every room",
          text: "Each room gets its own access point, so the signal does not have to cross a bathroom, a wardrobe or a fire door. A wall unit can also feed the TV and phone from the same cable.",
          rows: [
            { label: "Best for", text: "New hotels, full refurbishments and rooms with heavy walls" },
            { label: "What to weigh up", text: "Most access points and one cable run to each room" },
          ],
        },
        {
          badge: "Good for lighter walls",
          image: { src: `${IMG}/placement-2.svg`, alt: "Hotel floor plan with one access point shared by about three rooms, placed in alternating rooms", width: 400, height: 250 },
          title: "One for about three rooms",
          text: "Access points sit in alternating rooms on either side of the corridor. Neighboring rooms share the signal, so results depend on what your walls are made of.",
          rows: [
            { label: "Best for", text: "Partition walls and tighter project scopes" },
            { label: "What to weigh up", text: "A survey has to prove the signal reaches the rooms in between" },
          ],
        },
        {
          badge: "Weakest in the rooms",
          image: { src: `${IMG}/placement-3.svg`, alt: "Hotel floor plan with access points only in the corridor and signal fading toward the windows", width: 400, height: 250 },
          title: "Along the corridor",
          text: "The signal has to pass the door and the bathroom before it reaches the bed and the desk. It is the quickest to install and the hardest to live with.",
          rows: [
            { label: "Best for", text: "Corridor roaming, alongside in-room units" },
            { label: "What to weigh up", text: "Weak signal by the window, where guests sit and work" },
          ],
        },
      ],
      keyLabels: { strong: "Stronger signal", weak: "Weaker signal", note: "(Illustration only. Your survey shows the real pattern.)" },
      foot: {
        text: "The brand comes after the design. Room count, wall type, your login method and who will run the network day to day decide which one fits. See the",
        hashLink: { text: "hotel Wi-Fi brands we supply", href: "#partners" },
      },
    },
    {
      id: "coverage",
      type: "table",
      head: {
        tag: "Property coverage",
        heading: "Hotel Wi-Fi Solutions\nfor Every Part of the Property",
        highlightLast: 6,
        subhead: "A ballroom and a bedroom need different designs. We plan each area for how people use it at its busiest.",
      },
      label: "Hotel Wi-Fi design by area",
      columns: ["Area", "What it has to handle", "How we design it"],
      plainLast: true,
      rows: [
        { label: "Guest rooms", cells: ["Streaming, video calls and smart TVs, all peaking in the evening", "In-room or alternating access points, with a speed limit per device so one room cannot slow the floor"] },
        { label: "Lobby and reception", cells: ["Arrivals connecting at once, plus mobile check-in", "Access points placed for the crowd at the desk, and hardware agreed with your interior designer"] },
        { label: "Restaurants and bars", cells: ["Tableside ordering and card terminals next to guest phones", "Staff and payment devices on their own network, with priority over guest traffic"] },
        { label: "Ballrooms and meeting rooms", cells: ["Hundreds of people connecting within minutes", "A high-density design that allows for about three devices per delegate, and can give each event its own network"] },
        { label: "Pool, beach and gardens", cells: ["Heat, dust and open space with few places to mount", "Weather-rated access points, wired where a cable can reach, with antennas aimed at the seating"] },
        { label: "Back of house", cells: ["Housekeeping, engineering, stores and staff areas", "Access points planned for service corridors, stairwells and basements as well as offices"] },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure where your weak spots are?",
          text: "Tell us which floors and areas draw complaints. We start the survey there.",
          buttons: [{ text: "Book a site survey", href: FORM, hideUrl: true }],
        },
      ],
    },
    {
      id: "solutions",
      type: "roleGrid",
      columns: 3,
      head: {
        tag: "What we deliver",
        heading: "Hospitality Wi-Fi Solutions\nFrom Cabling to Guest Login",
        highlightLast: 5,
        subhead: "Take the full project or only the part you need. Each piece works with what you already have where it is worth keeping.",
      },
      items: [
        { icon: I.key, title: "Guest login and PMS link", text: "Guests sign in with a room number and surname, or a code. With a supported property management system, access can end at checkout." },
        { icon: I.bars, title: "Bandwidth control", text: "Set fair limits per device or per room, and offer a faster tier to suites, loyalty members or paying guests." },
        { icon: I.event, title: "Event and conference Wi-Fi", text: "Give each event its own network name, login and share of the bandwidth, then switch it off when the event ends." },
        { icon: I.shield, title: "Content filtering", text: "Block harmful and unsuitable sites on the guest network and keep guest devices apart." },
        { icon: I.cabling, title: "Cabling and switching", text: "Every access point needs a cable and power. We install both, and test the cabling with Fluke equipment." },
        { icon: I.monitor, title: "Monitoring and reports", text: "See which access points are down, where the network is busiest and which floors need attention." },
      ],
      after: [
        {
          kind: "band",
          title: "Managed Wi-Fi for hotels",
          text: "No network engineer on site? We monitor the Wi-Fi remotely, run health checks and fix faults under a managed agreement.",
          buttons: [{ text: "Explore managed Wi-Fi", href: ROUTES.managedWifi }],
        },
      ],
    },
    {
      id: "security",
      type: "dividedFeatures",
      head: {
        tag: "Network separation",
        heading: "Guests on One Network.\nHotel Systems on Another.",
        highlightLast: 4,
        subhead: "They share the same cables and access points. The rules between them keep a guest’s laptop away from your reservations.",
      },
      items: [
        { icon: I.bed, title: "Guest network", text: "Internet access only. Hotel systems and other guests’ devices are kept out of reach." },
        { icon: I.bell, title: "Staff network", text: "Tablets, handsets and laptops sign in individually, so a leaver loses access without a password change for everyone." },
        { icon: I.card, title: "Payment network", text: "Card terminals and points of sale stay on their own segment, which helps your PCI DSS assessment." },
        { icon: I.building, title: "Building network", text: "Locks, TVs, cameras and room controls run separately, which helps keep a fault there from affecting guests." },
      ],
    },
    {
      id: "projects",
      type: "checkColumns",
      head: {
        tag: "Project types",
        heading: "Opening a New Hotel or\nUpgrading a Busy One",
        highlightLast: 4,
        subhead: "The design principles are the same. The way we work around your building is not.",
      },
      columns: [
        {
          title: "New hotel or refurbishment",
          items: [
            "Access points are marked on the reflected ceiling and MEP drawings.",
            "Cable runs go in before the ceilings close.",
            "Rack rooms and power are agreed with the MEP contractor.",
            "Mounting positions and finishes are agreed with your designer.",
            "Signal is checked before handover.",
          ],
        },
        {
          title: "Operating hotel",
          dark: true,
          items: [
            "Existing cabling is tested first, so sound cable can stay.",
            "Work is planned floor by floor, around the rooms you release.",
            "Noisy work is scheduled around your guests.",
            "Each switchover is planned with your team in advance.",
            "Your guest network name can stay the same.",
          ],
        },
      ],
    },
    {
      id: "process",
      type: "steps",
      plain: true,
      head: {
        tag: "How it works",
        heading: "From Site Survey\nto Tested Handover",
        highlightLast: 3,
        subhead: "Six steps, from the first walk-through to the final signal check.",
      },
      items: [
        { number: "01", title: "Site survey", description: "We walk the rooms, public areas and back of house, and measure the signal and interference you have today." },
        { number: "02", title: "Design and sign-off", description: "You get access point positions on your floor plans, a parts list and the login journey to approve." },
        { number: "03", title: "Cabling and switching", description: "Cables, racks and power are installed, labeled and tested before any access point goes up." },
        { number: "04", title: "Access points and networks", description: "Units are mounted and tuned. Guest, staff, payment and building networks are kept apart." },
        { number: "05", title: "Login and PMS testing", description: "We test guest sign-in, and any link to your property management system, with your front desk." },
        { number: "06", title: "Verification and handover", description: "We check the signal in rooms and public areas, then hand over the drawings and logins." },
      ],
    },
    {
      id: "why",
      type: "choices",
      columns: 3,
      head: {
        tag: "Why GS IT",
        heading: "One Partner\nfor the Whole Hotel Network",
        highlightLast: 5,
        subhead: "Hotel Wi-Fi problems often start in the cabling, the switch or the firewall. We cover all of them.",
      },
      groups: [
        {
          items: [
            {
              icon: I.cabling,
              title: "The whole path, not just the signal",
              text: { text: "Cabling, switches, firewall and Wi-Fi come from one company. When a room goes offline, you have one company to call." },
            },
            {
              icon: I.building,
              title: "Beyond Wi-Fi",
              text: {
                text: "The same network can carry hotel IPTV, digital signage, access control and CCTV. We plan them together so they do not compete.",
                links: [
                  { text: "hotel IPTV", href: "/iptv-dubai" },
                  { text: "digital signage", href: "/digital-signage-solutions" },
                  { text: "access control", href: "/access-control-systems" },
                ],
              },
            },
            {
              icon: I.clock,
              title: "Support after opening",
              text: {
                text: "Remote support is available 24/7. Clients on an annual maintenance contract get a 10-minute remote response to critical faults.",
                links: [{ text: "annual maintenance contract", href: ROUTES.itAmc }],
              },
            },
          ],
        },
      ],
    },
    {
      id: "partners",
      type: "choices",
      columns: 5,
      head: {
        tag: "Technology partners",
        heading: "Hotel Wi-Fi Brands\nWe Supply and Install",
        highlightLast: 4,
        subhead: "We work with five Wi-Fi brands and recommend one after the site survey.",
      },
      groups: [
        {
          items: [
            {
              logo: { src: "/assets/images/partners/cisco-logo.svg", alt: "Cisco logo" },
              title: "Cisco",
              text: { text: "Wall-plate access points for guest rooms and ceiling models for public areas, run from the cloud or a controller on site." },
              rows: [{ label: "Often a fit for", text: "Hotel groups that standardize on Cisco", blue: true }],
              link: { text: "Cisco access points", href: "/cisco-wireless-access-points" },
            },
            {
              logo: { src: "/assets/images/partners/fortinet-logo.svg", alt: "Fortinet logo" },
              title: "Fortinet",
              text: { text: "Wall-plate access points with wired ports for TVs and phones, managed from the FortiGate firewall." },
              rows: [{ label: "Often a fit for", text: "Hotels that want Wi-Fi and security in one place", blue: true }],
              link: { text: "FortiAP access points", href: "/fortinet-fortiap-products" },
            },
            {
              logo: { src: "/assets/images/partners/huawei-logo-2.png", alt: "Huawei logo" },
              title: "Huawei",
              text: { text: "In-room Wi-Fi 7 access points with four wired ports, plus outdoor models for pools and gardens." },
              rows: [{ label: "Often a fit for", text: "New hotels that want Wi-Fi 7 in every room", blue: true }],
              link: { text: "Huawei access points", href: "/huawei-wlan-solutions" },
            },
            {
              logo: { src: "/assets/images/partners/sophos-logo-2.svg", alt: "Sophos logo" },
              title: "Sophos",
              text: { text: "Ceiling and outdoor access points with a guest login page, vouchers and guest isolation, run from Sophos Central." },
              rows: [{ label: "Often a fit for", text: "Smaller hotels already using Sophos Firewall", blue: true }],
              link: { text: "Sophos access points", href: "/sophos-access-points" },
            },
            {
              logo: { src: "/assets/images/partners/ubiquiti-unifi-logo-2.png", alt: "Ubiquiti UniFi logo" },
              title: "Ubiquiti UniFi",
              text: { text: "In-wall, ceiling and outdoor access points, all managed from one UniFi console." },
              rows: [{ label: "Often a fit for", text: "Boutique hotels and serviced apartments", blue: true }],
              link: { text: "UniFi access points", href: "/ubiquiti-scalable-wi-fi" },
            },
          ],
        },
      ],
    },
    {
      id: "faqs",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Frequently Asked Questions",
        highlightLast: 0,
        subhead: "",
      },
      left: 4,
      items: [
        {
          question: "What is the best Wi-Fi system for hotels?",
          answer:
            "The best Wi-Fi system for hotels puts an access point in each guest room, separates guest and hotel traffic, and links the login to your property management system. The right brand depends on your room count, wall type and who manages the network, so choose it after a site survey, not before.",
        },
        {
          question: "How many access points does a hotel need?",
          answer:
            "It depends on the design. With an access point in every room, count your rooms and add units for corridors, public areas and outdoor spaces. In a shared design, one unit covers about three rooms where the walls are light. A site survey confirms the number for your building.",
        },
        {
          question: "Can hotel Wi-Fi connect to our property management system?",
          answer:
            "Yes, where your property management system supports the link. Guests can then sign in with a room number and surname, access can end at checkout and paid upgrades can go to the room bill. We check compatibility with your system’s provider during the design stage, before you commit to a login platform.",
        },
        {
          question: "Can you upgrade our Wi-Fi without closing the hotel?",
          answer:
            "Yes. Work is planned floor by floor around the rooms you can release, and each switchover is agreed with your team in advance. Existing cabling is tested first, and sound cable can be reused, which means less time inside guest rooms. Noisy work is scheduled around your guests.",
        },
        {
          question: "How much internet bandwidth does a hotel need?",
          answer:
            "Plan for the busiest evening hour, not the daily average. Occupancy, devices per guest, TV streaming and events all count. We look at your current peak usage, or your room count and event capacity for a new hotel, then recommend a line size to order from your internet provider.",
        },
        {
          question: "How do you keep guest Wi-Fi separate from hotel systems?",
          answer:
            "Guests, staff, payment terminals and building systems each get their own network on the same equipment. Firewall rules control what can pass between them, and guest devices are blocked from seeing one another. A guest can reach the internet but not your reservations, locks or cameras.",
        },
        {
          question: "Are there rules for offering guest Wi-Fi in the UAE?",
          answer:
            "Yes. Wireless equipment needs TDRA type approval and must stay within the power limits TDRA sets for each band. The 6 GHz band, used by Wi-Fi 6E and Wi-Fi 7, is for indoor use only. If you collect guest details at login, have your legal team review the login page wording against UAE data protection law.",
        },
        {
          question: "Do you support hotel Wi-Fi after installation?",
          answer:
            "Yes. You can add the Wi-Fi to an annual maintenance contract or choose a managed service with remote monitoring and health checks. Remote support is available 24/7, and clients on an annual maintenance contract get a 10-minute remote response to critical faults. Equipment also carries its manufacturer’s warranty.",
        },
      ],
    },
  ],
  contact: {
    tag: "Next step",
    heading: "Plan Your\nHotel Wi-Fi",
    text: "Tell us about the property. We will come back with questions, a survey date and a clear idea of what the project involves.",
    // Shown as plain lines under the text: what to tell us
    steps: [
      { title: "Room count and number of floors", text: "" },
      { title: "Ballrooms, restaurants and outdoor areas to cover", text: "" },
      { title: "Your property management system", text: "" },
      { title: "Where guests complain today", text: "" },
    ],
    contacts: CONTACTS,
    formId: "enquiry",
    formTitle: "Book a hotel Wi-Fi survey",
    formSub: "A GS IT specialist will contact you to arrange it.",
    select: {
      name: "rooms",
      label: "Number of rooms",
      empty: "Select",
      options: ["Up to 50", "51 to 150", "151 to 300", "More than 300"],
    },
    fields: [
      { name: "stage", label: "Project stage", type: "select", show: ["consultation"], empty: "Select", options: ["New hotel", "Refurbishment", "Operating hotel upgrade", "Support for existing Wi-Fi"] },
      { name: "hotel", label: "Hotel and location", type: "text", show: ["consultation"], full: true, placeholder: "Name, area" },
    ],
    messageLabel: "What do you need to solve?",
    messagePlaceholder: "For example: slow Wi-Fi on floors 4 to 6 every evening.",
    engineer: "Wi-Fi specialist",
    submit: "Book a site survey",
  },
  // ProfessionalService is printed site-wide by the shared layout; the Service points to it (businessRef)
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Hospitality Wi-Fi Solutions",
      serviceType: "Hotel Wi-Fi design, installation and support",
      description: DESCRIPTION,
      url: URL,
      image: `${SITE}${IMG}/hotel-wifi-og.jpg`,
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      provider: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Wi-Fi Solutions", item: `${CANONICAL_SITE}${ROUTES.wifi}` },
        { "@type": "ListItem", position: 3, name: "Hospitality Wi-Fi Solutions", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
