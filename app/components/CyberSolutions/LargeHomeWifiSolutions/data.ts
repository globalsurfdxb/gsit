// Generated word for word from the design handoff (large-home-wi-fi-solutions.html, 21 Dec 2026), on the shared solution-page sections.
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CONTACTS, ROBOTS, ROUTES, SITE_NAME } from "../shared/it-infrastructure-shared";

const SLUG = "large-home-wi-fi-solutions";
const FORM = "#home-wifi-enquiry";
const IMG = "/assets/images/large-home-wifi";
const HERO = `${IMG}/large-home-wifi-hero.webp`;
const HERO_ALT = "Man working on a laptop in a bright double-height villa living room with a garden and pool beyond";

const TITLE = "Large Home & Villa Wi-Fi Solutions in Dubai | GS IT";
const DESCRIPTION =
  "GS IT designs and installs Wi-Fi for large homes in Dubai: survey-led access point layouts, Cat6A cabling and weather-rated outdoor units under one contract.";
const OG_TITLE = "Large Home Wi-Fi Solutions for Multi-Floor Houses and Estates | GS IT";
const OG_DESCRIPTION = "Survey-led Wi-Fi design, cabling and access point setup for large homes across the UAE.";

// Icons from the design (inner markup of 24×24 outline SVGs)
const I = {
  people: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 2 6 5.5"/>',
  home: '<path d="M3 11 12 4l9 7v9H3z"/><circle cx="12" cy="14" r="1.5"/><path d="M9 11.5a4.5 4.5 0 0 1 6 0"/>',
  corners: '<path d="M4 4h6v6H4zM14 14h6v6h-6z"/><path d="M10 7h4a3 3 0 0 1 3 3v4"/>',
  grow: '<path d="M4 20V10M10 20V6M16 20v-8M22 20H2"/><path d="m15 4 3-2 3 2"/>',
  slabs: '<path d="M3 6h18M3 12h18M3 18h18M8 6v6M16 6v6M12 12v6"/>',
  floors: '<path d="M3 20h18M6 20V9l6-5 6 5v11"/><path d="M10 20v-5h4v5"/>',
  glass: '<rect x="5" y="3" width="14" height="18"/><path d="m8 10 4-4M10 14l5-5"/>',
  backhaul: '<path d="M6 3v6a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v6"/><rect x="3" y="3" width="6" height="4"/><rect x="15" y="17" width="6" height="4"/>',
  building: '<path d="M3 21h18M5 21V5h14v16M5 11h14M5 16h14"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1"/>',
  isolate: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/><path d="M13 7.5h4.5V11M11 16.5H6.5V13"/>',
  outdoor: '<path d="M12 22v-6M7 16h10l-5-12z"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  wind: '<path d="M3 8h12a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  buried: '<path d="M3 14h18M6 14v7M18 14v7M9 18h6"/><path d="M12 3v8m-3-3 3 3 3-3"/>',
  tool: '<path d="M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 1-2-2z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  height: '<path d="M4 20h16M8 20V8M16 20V4M5 11l3-3 3 3M13 7l3-3 3 3"/>',
  roam: '<path d="M4 7h13l-3-3M20 17H7l3 3"/>',
  map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  verified: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 12 3 3 5-6"/>',
};

const SOLUTION = "Our Solution";

export const largeHomeWifiSolutions: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    image: HERO, // share image: no mobile banner, so the desktop banner
    imageWidth: 1926,
    imageHeight: 817,
    imageType: "image/webp",
    imageAlt: "Bright villa living room with a garden and pool, for GS IT large home Wi-Fi",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Wi-Fi Solutions", href: ROUTES.wifi }, { label: "Large Home Wi-Fi" }],
    tag: "Large home Wi-Fi · Dubai, UAE · Since 2013",
    heading: "Large Home Wi-Fi Solutions\nfor Multi-Floor Houses & Estates",
    highlightLast: 5,
    description:
      "GS IT designs and installs Wi-Fi systems for large homes across the UAE, covering the signal survey, cabling and access point setup under one in-house team.",
    buttons: [
      { text: "Explore our solutions", href: "#solutions", outline: false, hideUrl: true },
      { text: "Talk to home Wi-Fi experts", shortText: "Talk to our experts", href: FORM, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Installing Wi-Fi networks in the UAE" },
      { value: "Wi-Fi 6E & 7", desc: "Tri-band & quad-band APs supported" },
      { value: "IP67-Rated", desc: "Weather-proof units for gardens & pools" },
      { value: "Survey-Led", desc: "Layouts confirmed on-site before setup" },
    ],
    image: { src: HERO, alt: HERO_ALT, width: 1926, height: 817 },
  },
  sections: [
    {
      id: "overview",
      type: "tiles",
      small: true, // overview size of the cards
      head: {
        tag: "Overview",
        heading: "Connecting Every Room &\nOutdoor Space in Your Home",
        highlightLast: 5,
        subhead: "GS IT follows a survey-led method suited to homes with several floors and open outdoor areas.",
      },
      // Two cards, the floor plan and outdoor drawings, then two cards (as in the handoff)
      items: [
        {
          icon: I.people,
          title: "One Partner, Start to Finish",
          text: "With no handoffs between contractors, the coverage plan you approve is the network that gets built.",
        },
        {
          icon: I.home,
          title: "Hardware Suited to UAE Homes",
          text: "Concrete construction and summer heat in the UAE shape which access points and enclosures we specify.",
        },
        { art: "homeFloorPlan", label: "Floor plan of a large home with access point coverage zones in each room" },
        { art: "homeOutdoor", label: "Outdoor access point on a villa wall covering the garden and pool" },
        {
          icon: I.corners,
          title: "Coverage at the Far Corners",
          text: "The bedroom at the far end of a wing gets reliable signal, not only the rooms beside the main router.",
        },
        {
          icon: I.grow,
          title: "Capacity That Grows with You",
          text: "Adding a garden room or an extra floor later extends the network you already own without a full rebuild.",
        },
      ],
    },
    {
      id: "obstacles",
      type: "solutionCards",
      head: {
        tag: "Signal obstacles",
        heading: "The Conditions that Weaken\nCoverage in a Large Residence",
        highlightLast: 5,
        subhead: "Physical barriers and signal loss determine how we plan Wi-Fi coverage across your large residential property.",
      },
      items: [
        {
          icon: I.slabs,
          title: "Concrete Slabs & Blockwork",
          text: "Reinforced slabs and solid blockwork absorb the signal and cut how far it travels on each level.",
          fix: { label: SOLUTION, text: "Cat6A cabling feeds access points through dense walls." },
        },
        {
          icon: I.floors,
          title: "Distance Across the Floors",
          text: "Signal weakens over range, so a far wing or an upper bedroom falls outside what one router can reach.",
          fix: { label: SOLUTION, text: "Strategic AP placement covers far wings and upper levels." },
        },
        {
          icon: I.glass,
          title: "Interference & Coated Glass",
          text: "Neighboring networks crowd the channels, and coated glazing reflects signal back across the interior.",
          fix: { label: SOLUTION, text: "RF channel allocation and band steering clear interference." },
        },
      ],
    },
    {
      id: "planning",
      type: "compare",
      head: {
        tag: "Coverage planning",
        heading: "Wi-Fi Architecture\nby Property Size",
        highlightLast: 3,
        subhead:
          "These ranges serve as a baseline when planning Wi-Fi solutions for large homes. GS IT carries out an on-site survey to confirm the final Wi-Fi layout for your property.",
      },
      caption: "Property Profile",
      label: "Wi-Fi architecture by property size table",
      columns: [{ label: "Built-Up Area" }, { label: "Floors" }, { label: "Access Points" }, { label: "Recommended Setup" }, { label: "Typical Device Load" }],
      highlight: 2, // Access Points on the navy panel, as in the handoff
      flush: true, // panel kept inside the table, no rise above the top edge
      rows: [
        {
          label: "Five-bedroom home",
          values: [{ text: "4,000 to 5,500 sq ft" }, { text: "Two" }, { text: "3 to 4", strong: true }, { text: "Cabled mesh (a node wired on each floor)" }, { text: "40 to 60 devices" }],
        },
        {
          label: "Six-bedroom home",
          values: [{ text: "5,500 to 8,000 sq ft" }, { text: "Two or three" }, { text: "4 to 6", strong: true }, { text: "Cabled mesh (nodes wired to a switch per floor)" }, { text: "60 to 90 devices" }],
        },
        {
          label: "Large family residence",
          values: [{ text: "8,000 to 12,000 sq ft" }, { text: "Three" }, { text: "6 to 9", strong: true }, { text: "Centralized access point array (fed from a central rack)" }, { text: "90 to 140 devices" }],
        },
        {
          label: "Estate with grounds",
          values: [{ text: "12,000 sq ft and above" }, { text: "Three or more" }, { text: "9 to 14", strong: true }, { text: "Cabled core network with outdoor weather-rated APs" }, { text: "140 devices and above" }],
        },
        {
          label: "Home with an annex",
          values: [{ text: "Main house plus outbuilding" }, { text: "Varies" }, { text: "Main plus 2 to 4", strong: true }, { text: "Underground fiber link (or P2P wireless bridge if uncabled)" }, { text: "Household plus staff devices" }],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Plan your large home Wi-Fi layout with us.",
          text: "Speak with our technical specialists and build a custom coverage strategy.",
          buttons: [{ text: "Request a callback", href: FORM, hideUrl: true }],
        },
      ],
    },
    {
      id: "solutions",
      type: "roleGrid",
      columns: 3,
      head: {
        tag: "Our solutions",
        heading: "Unified, Reliable Coverage:\nWi-Fi Solutions for Large Homes",
        highlightLast: 5,
        subhead: "Multi-floor access points, dedicated wiring, and weather-rated outdoor units configured by one team.",
      },
      items: [
        { icon: I.backhaul, title: "Wired Backhaul & Cabling", text: "Cat6A links connect each access point to a central switch for full-speed delivery." },
        { icon: I.building, title: "Multi-Floor & Solid Wall Coverage", text: "Dedicated APs on each floor avoid pushing signal through concrete slabs and masonry." },
        { icon: I.wifi, title: "Wi-Fi 6E & Wi-Fi 7 Hardware", text: "Tri-band units open clean indoor 6 GHz channels to handle high-throughput client devices." },
        { icon: I.isolate, title: "Smart Home & IoT Network Isolation", text: "Segmented traffic keeps lighting and cameras separate from main family bandwidth." },
        { icon: I.outdoor, title: "Outdoor & Estate Grounds Coverage", text: "Weatherproof exterior APs extend connectivity to garden spaces and entry gates." },
        { icon: I.shield, title: "Network Security Controls & Guest Isolation", text: "Firewall rules and encrypted guest access help protect your devices from outside threats." },
      ],
      after: [
        {
          kind: "band",
          title: "Managed Wi-Fi Solutions",
          text: "Remote monitoring and scheduled health checks keep your network performing under a managed services agreement.",
          buttons: [{ text: "Explore managed Wi-Fi", href: ROUTES.managedWifi }],
        },
      ],
    },
    {
      id: "outdoor",
      type: "dividedFeatures",
      head: {
        tag: "Outdoor protection",
        heading: "Large Home Wi-Fi Built to\nWithstand Harsh UAE Climates",
        highlightLast: 4,
        subhead: "We use climate-rated access points and sealed cabling to keep gardens, pools and gates connected.",
      },
      items: [
        { icon: I.sun, title: "Thermal Protection & Shading", text: "Mounting heat-tolerant APs in shaded areas limits solar exposure." },
        { icon: I.wind, title: "Ingress & Sand Resistance", text: "Sealed IP67 enclosures block airborne dust and fine desert sand." },
        { icon: I.drop, title: "Salt-Air & Humidity Proofing", text: "Anti-corrosive coating protects RJ45 connectors from salt-air rust." },
        { icon: I.buried, title: "Heat-Resistant Subsurface Cabling", text: "Buried conduit carries PoE to nearby gates and fiber to the more distant ones." },
      ],
    },
    {
      id: "benchmarks",
      type: "ranges",
      head: {
        tag: "Coverage benchmarks",
        heading: "Signal Standards Driving\nOur Wi-Fi Installations",
        highlightLast: 3,
        subhead: "Active heatmapping and site surveys verify signal stability in our large home Wi-Fi solutions.",
      },
      scale: ["−30 dBm (strong)", "−67", "−75", "weaker"],
      items: [
        {
          percent: 56,
          color: "#114A9F",
          label: "Optimal design target",
          value: "−30 to −67 dBm",
          text: "Your main living areas are kept in this range for smooth calls and 4K streaming.",
        },
        {
          percent: 12,
          color: "#E0A83A",
          labelColor: "#85590f",
          label: "Degradation alert",
          value: "−68 to −75 dBm",
          text: "These areas are flagged during the survey, so access point placement or power can be adjusted.",
        },
        {
          percent: 32,
          color: "#C8453B",
          label: "Critical deficit",
          value: "Below −75 dBm",
          text: "Weak zones below −75 dBm are cleared by adding an access point or adjusting the channel width.",
        },
      ],
    },
    {
      id: "project-types",
      type: "checkColumns",
      head: {
        tag: "Wi-Fi project types",
        heading: "Wiring a New Build &\nRetrofitting an Occupied Home",
        highlightLast: 4,
        subhead: "How GS IT's Wi-Fi deployment approaches adapt to early-stage construction timelines versus active large residential spaces.",
      },
      columns: [
        {
          title: "During Construction",
          items: [
            "Cable routes are set before plastering and ceiling work finishes.",
            "Access point locations are marked directly on MEP drawings.",
            "Rack space allocation inside a temperature-controlled utility zone.",
            "Outdoor conduits are laid ahead of the landscaping work.",
            "We coordinate directly with your main contractor and designer.",
          ],
        },
        {
          title: "In an Occupied Home",
          dark: true,
          items: [
            "Cables follow existing conduits and ceiling voids wherever possible.",
            "Access points are mounted neatly to blend into your rooms.",
            "Work moves room by room, so the rest of the home stays in use.",
            "Concealed trunking protects walls where opening isn't viable.",
            "Any surface we open up is repaired and repainted before handover.",
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Get a custom Wi-Fi deployment plan for your large home.",
          text: "Talk to our engineers to align Wi-Fi deployment with your specific home requirements.",
          buttons: [{ text: "Book your consultation", href: FORM, hideUrl: true }],
        },
      ],
    },
    {
      id: "process",
      type: "steps",
      plain: true,
      head: {
        tag: "Deployment process",
        heading: "How the Installation is\nSequenced Across a Large Home",
        highlightLast: 5,
        subhead: "In a large home, Wi-Fi installation in Dubai runs floor by floor to avoid household interruptions.",
      },
      items: [
        { number: "01", title: "Site Assessment Visit", description: "Engineers inspect room layout and cable pathways across the entire property." },
        { number: "02", title: "RF Design & AP Positioning", description: "Engineers map signal propagation on floor plans to position every access point." },
        { number: "03", title: "Network Rack Installation", description: "Network switches and PoE equipment are mounted inside a ventilated utility cabinet." },
        { number: "04", title: "Concealed Cable Routing", description: "Data lines are routed through hidden pathways floor by floor to protect interiors." },
        { number: "05", title: "AP Calibration & VLANs", description: "Frequency channels are set while separating smart home devices and guest Wi-Fi." },
        { number: "06", title: "Signal Validation & Handover", description: "Engineers verify signal strength and hand over layout drawings and admin logins." },
      ],
    },
    {
      id: "why",
      type: "tiles",
      head: {
        tag: "Why choose us",
        heading: "Strengthening Wi-Fi Coverage\nAcross Your Residence & Grounds",
        highlightLast: 5,
        subhead: "Our engineers plan every large home project around your finishes, your routine and complete coverage.",
      },
      items: [
        { icon: I.tool, title: "Installers Who Respect the Finish", text: "Our installers work around stone, joinery and ceiling detail without leaving any damage." },
        { icon: I.eye, title: "Discretion Inside an Occupied Home", text: "Our teams work to household hours and keep the disruption away from your family areas." },
        { icon: I.height, title: "Double-Height Spaces Accounted For", text: "Atriums and high ceilings change the mounting height and the angle each unit is set to." },
        { icon: I.roam, title: "Roaming Tuned Across the Floors", text: "Roaming between access points is tuned so a video call holds as you move between floors." },
        { icon: I.map, title: "Cable Routes Agreed Before Drilling", text: "Your walls and ceilings stay untouched until you approve the cable routing plan." },
        { icon: I.verified, title: "Coverage Verified Room by Room", text: "Readings are taken in each room after installation and shown to you before we sign off." },
      ],
    },
    {
      id: "faqs",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions on\nLarge Home Wi-Fi Solutions",
        highlightLast: 4,
        subhead: "",
        contact: true,
      },
      left: 5,
      items: [
        {
          question: "Can coverage be improved without changing our internet provider?",
          answer:
            "Yes. The internet line and the in-home network are separate, so your provider and subscription stay the same. We connect our switches and access points behind the existing router to extend Wi-Fi coverage for large house layouts across every floor.",
        },
        {
          question: "How long does a large home Wi-Fi installation take?",
          answer:
            "Most installations take two to four working days. A home of up to 8,000 sq ft with accessible ceiling voids is usually finished in two, while estates that need outdoor trenching take longer. The schedule is confirmed after the survey, since the best Wi-Fi for large home layouts depends on the size and construction of each property.",
        },
        {
          question: "Will installing a mesh Wi-Fi system for large homes damage our walls?",
          answer:
            "Rarely, because we route cables through existing voids, service risers or painted trunking. Any wall or ceiling work that cannot be avoided is agreed with you first, then repaired and repainted before handover.",
        },
        {
          question: "Can the design cover a garden, pool deck and staff building?",
          answer:
            "Yes. Weather-rated access points cover the garden and pool deck, and a buried cable or wireless link carries the network to the staff building. During the site survey, our engineers map each outdoor area and position every unit to limit its exposure to direct sun, heat and dust.",
        },
        {
          question: "Can guests connect without being given the family password?",
          answer:
            "Yes, guests can join a separate network that keeps the family password private and blocks access to your personal devices, storage and security systems. The centralized management feature of the mesh network for large homes enables families to update guest or staff access conveniently.",
        },
        {
          question: "Will the same network carry our cameras and home automation?",
          answer:
            "Yes. Cameras, lighting and climate controls can all share one physical network. Each group of devices runs on its own isolated segment, so one system never slows down another. Planning a single large house Wi-Fi system this way also lets you add smart devices later without running new cables.",
        },
        {
          question: "Is mesh Wi-Fi enough for a three-story home?",
          answer:
            "Yes, as long as the mesh nodes are connected to each other by cable. Concrete floors weaken wireless signal, so a node that relies on a wireless link loses speed for every floor the signal has to cross. A cabled link avoids that loss and keeps speeds consistent on every floor, which is why our mesh Wi-Fi for large home installations is always cabled.",
        },
        {
          question: "Can Wi-Fi equipment bought overseas be used in the UAE?",
          answer:
            "Not always. Many overseas models lack TDRA type approval, and some use 6 GHz channels or power levels that cannot legally be enabled here. A router that tops global reviews may still not be the best Wi-Fi system for large house installations in the UAE, so we supply only locally approved equipment.",
        },
        {
          question: "What happens if a weak spot shows up after installation?",
          answer:
            "We come back, re-test the signal and clear the weak spot by moving hardware or adjusting transmit power. New furniture or doors that stay closed are the usual cause, since both can block the signal. If the readings still fall short, we add an access point and update your layout drawing to match.",
        },
        {
          question: "Do you provide support after the project is handed over?",
          answer:
            "All hardware is covered by the standard manufacturer warranty. Even the best Wi-Fi for big house setups needs tuning as devices and usage change, so we also offer an optional managed service agreement with remote monitoring, scheduled health checks, site visits and faster response.",
        },
      ],
    },
  ],
  contact: {
    tag: "Next step",
    heading: "Plan Your\nLarge Home Wi-Fi",
    text: "Share a few details about your home, and our engineers will talk you through the right Wi-Fi approach in a one-to-one consultation.",
    // Shown as numbered lines under the text: what to have ready
    steps: [
      { title: "Property size and number of floors", text: "" },
      { title: "Outdoor areas to cover, such as a garden, pool or annex", text: "" },
      { title: "Your internet provider and current router", text: "" },
      { title: "Cameras, smart lighting or home automation in use", text: "" },
    ],
    contacts: CONTACTS,
    formId: "home-wifi-enquiry",
    formTitle: "Book a Wi-Fi consultation",
    formSub: "A GS IT specialist will get in touch to discuss your coverage needs.",
    select: {
      name: "property",
      label: "Property",
      empty: "Select",
      options: ["Five-bedroom home", "Six-bedroom home", "Large family residence", "Estate with grounds", "Home with an annex"],
    },
    fields: [
      { name: "stage", label: "Project stage", type: "select", show: ["consultation"], empty: "Select", options: ["Under construction", "Occupied home", "Not sure yet"] },
      { name: "area", label: "Area or community", type: "text", show: ["consultation"], full: true, placeholder: "For example, Dubai Hills" },
    ],
    engineer: "Wi-Fi engineer",
    submit: "Book consultation",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Large Home Wi-Fi Solutions",
      serviceType: "Wi-Fi design and installation for large homes, villas and estates",
      description: "Survey-led Wi-Fi design, Cat6A cabling, access point installation and outdoor coverage for multi-floor homes and estates in the UAE.",
      url: `${SITE}/${SLUG}`,
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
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
        { "@type": "ListItem", position: 2, name: "Wi-Fi Solutions", item: `${SITE}${ROUTES.wifi}` },
        { "@type": "ListItem", position: 3, name: "Large Home Wi-Fi Solutions", item: `${SITE}/${SLUG}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
