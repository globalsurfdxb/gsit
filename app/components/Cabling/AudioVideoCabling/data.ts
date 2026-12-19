import { portfolioFormatted, contactData, portfolioData } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import type { PricingSectionData } from "@/app/components/CablingServicePage/types";
import { testimonials } from "../CableRearrangement/data";

// Add the downloaded Figma images at these paths. SVG icons and shared review
// assets are referenced from their existing locations in the application.
const assetRoot = "/assets/images/cabling/av-cabling";

export const audioVideoCablingAssets = {
  heroDesktop: `${assetRoot}/hero-desktop.jpg`,
  heroMobile: `${assetRoot}/hero-mobile.jpg`,
  explainer: `${assetRoot}/av-cabling-explained.jpg`,
  explainerMobile: `${assetRoot}/av-cabling-explained-mobile.jpg`,
  services: {
    meetingVideoRoom: `${assetRoot}/meeting-video-room.jpg`,
    boardroomTrainingRoom: `${assetRoot}/boardroom-training-room.jpg`,
    displayVideoWallSignage: `${assetRoot}/display-video-wall-signage.jpg`,
    microphoneSpeaker: `${assetRoot}/microphone-speaker-cabling.jpg`,
    avRackControl: `${assetRoot}/av-rack-control-cabling.jpg`,
    recablingRooms: `${assetRoot}/recabling-rooms-in-use.jpg`,
  },
  cableBySignal: {
    video: `${assetRoot}/cat-6 1.jpg`,
    microphonesSpeakers: `${assetRoot}/cat-6 1-1.jpg`,
    tvRfLegacy: `${assetRoot}/cat-6 1-2.jpg`,
  },
  relatedServices: `${assetRoot}/related-services-av-cabling.png`,
  contact: `${assetRoot}/av-cabling-request.jpg`,
} as const;

const arrowIcon = "/assets/images/icons/fullarrow.svg";

const hero: FeatureItem = {
  tag: "Audio video cabling services · Dubai",
  heading: "Audio Video Cabling in Dubai",
  highlightLast: 2,
  subheading:
    "Every screen, camera and speaker cabled before the ceiling closes.",
  description:
    "GS IT installs the cabling behind meeting rooms, boardrooms, video walls and audio systems: Cat6A, HDBaseT and AV-over-IP runs, table and floor boxes, speaker lines and the AV rack, labelled to your AV schematic and tested before the equipment arrives.",
  backgroundImage: audioVideoCablingAssets.heroDesktop,
  backgroundImageAlt: "Audio and video cables with RCA, S-video and optical connectors",
  mobbanner: audioVideoCablingAssets.heroMobile,
  mobbannerAlt: "Audio and video cables with RCA, S-video and optical connectors",
  buttons: [
    {
      text: "Send your room layout",
      icon: arrowIcon,
      bgButton: "bg-primary",
      dark: true,
      href: "#request",
    },
    {
      text: "See inside a cabled room",
      icon: arrowIcon,
      bgButton: "bg-white",
      dark: false,
      href: "#inside-room",
    },
  ],
  points: [
    { value: "Cat6A", desc: "in walls and ceilings" },
    { value: "100 m", desc: "HDBaseT per link" },
    { value: "1 schedule", desc: "matching your schematic" },
  ],
};

const explainer = {
  header: {
    tag: "AV cabling explained",
    heading: "Great AV Rooms Look Wireless.\nThe Cabling Is Just Hidden Well.",
    highlightLast: 4,
    subhead:
      "Behind every clean meeting room is a set of runs, boxes and labels planned before the walls were finished.",
  } satisfies SectionHeaderData,
  image: audioVideoCablingAssets.explainer,
  imageMobile: audioVideoCablingAssets.explainerMobile,
  imageAlt: "Audio and video cables with RCA, S-video and optical connectors",
  paragraphs: [
    "Audio video cabling is the cable, containment and termination that carries video, sound, control and power between displays, cameras, microphones, speakers and the AV rack. Most of it is now Cat6A inside walls and ceilings; HDMI and USB cover only the last few metres.",
    "Most AV faults that look like equipment problems, such as flickering screens, dropping cameras or humming speakers, start with a cable that is too long, too close to power or the wrong type.",
    "GS IT cables new rooms during the fit-out, works to the AV integrator’s schematic, and re-cables rooms already in use. It sits within our structured cabling services.",
  ],
  boldLead:
    "Audio video cabling is the cable, containment and termination that carries video, sound, control and power between displays, cameras, microphones, speakers and the AV rack.",
  links: {
    structuredCabling: {
      text: "structured cabling services",
      href: "/structured-cabling-company",
    },
  },
  callout: {
    text: "AV design, equipment and programming are handled by our audio visual solutions team, or by your own integrator. This page covers the cabling the AV system runs on.",
    linkText: "audio visual solutions",
    href: "/audio-video-solutions",
  },
  // Mobile copy: same content as desktop, in two paragraphs.
  mobile: {
    header: {
      tag: "AV cabling explained",
      heading: "Great AV Rooms Look Wireless.\nThe Cabling Is Just Hidden Well.",
      highlightLast: 4,
      subhead:
        "Behind every clean meeting room is a set of runs, boxes and labels planned before the walls were finished.",
    },
    paragraphs: [
      "Audio video cabling is the cable, containment and termination that carries video, sound, control and power between displays, cameras, microphones, speakers and the AV rack. Most of it is now Cat6A inside walls and ceilings; HDMI and USB cover only the last few metres. Most AV faults that look like equipment problems, such as flickering screens, dropping cameras or humming speakers, start with a cable that is too long, too close to power or the wrong type.",
      "GS IT cables new rooms during the fit-out, works to the AV integrator’s schematic, and re-cables rooms already in use. It sits within our structured cabling services.",
    ],
    links: {
      structuredCabling: {
        text: "structured cabling services",
        href: "/structured-cabling-company",
      },
    },
    callout: {
      text: "AV design, equipment and programming are handled by our audio visual solutions team, or by your own integrator. This page covers the cabling the AV system runs on.",
      linkText: "audio visual solutions",
      href: "/audio-video-solutions",
    },
  },
};

const servicesHeader: SectionHeaderData = {
  tag: "What we provide",
  heading: "AV Cabling Services\n for Every Room and Screen",
  highlightLast: 5,
  subhead:
    "From a single huddle room to a full floor of meeting spaces and signage, cabled as one scope alongside your data network.",
};

const services = {
  header: servicesHeader,
  services: [
    {
      image: audioVideoCablingAssets.services.meetingVideoRoom,
      imageAlt: "Cabled meeting and video room",
      kind: "Meeting rooms",
      title: "Meeting & video room cabling",
      description:
        "Rooms that join Teams or Zoom calls every day, with a display, camera, ceiling microphones and guest connections.",
      includes: "Display backbox, camera run, table and floor box.",
    },
    {
      image: audioVideoCablingAssets.services.boardroomTrainingRoom,
      imageAlt: "Boardroom and training room AV cabling",
      kind: "Boardrooms",
      title: "Boardroom & training room cabling",
      description:
        "Larger rooms with two displays or a projector, a lectern and audio that has to reach every seat.",
      includes: "HDBaseT links, lectern box, control panel runs.",
    },
    {
      image: audioVideoCablingAssets.services.displayVideoWallSignage,
      imageAlt: "Display and video wall cabling",
      kind: "Screens",
      title: "Display, video wall & signage cabling",
      description:
        "Screens and players across a floor or building, fed point to point or over an AV network.",
      includes: "Cat6A and power per screen, AV-over-IP switch runs.",
    },
    {
      image: audioVideoCablingAssets.services.microphoneSpeaker,
      imageAlt: "Microphone and speaker cable installation",
      kind: "Audio",
      title: "Microphone & speaker cabling",
      description:
        "Ceiling microphones, background music, paging zones and stage audio in halls and lobbies.",
      includes: "Dante runs, 100 V speaker circuits, volume plates.",
    },
    {
      image: audioVideoCablingAssets.services.avRackControl,
      imageAlt: "AV rack and control cabling",
      kind: "Racks",
      title: "AV rack & control cabling",
      description:
        "The rack or credenza every run returns to, with extenders, switch, amplifiers and control processor.",
      includes: "Rack build, labelled panels, power and cooling space.",
    },
    {
      image: audioVideoCablingAssets.services.recablingRooms,
      imageAlt: "Cabling repair in an occupied meeting room",
      kind: "Existing rooms",
      title: "Re-cabling rooms in use",
      description:
        "Rooms that drop video or audio, use VGA at the table or have cables taped across the floor.",
      includes: "Link tests, replacement runs, after-hours work.",
    },
  ],
};

const meetingRoomLayout = {
  header: {
    tag: "Inside a cabled meeting room",
    heading: "Planned Behind the Wall,\n Under the Floor and Above the Ceiling",
    highlightLast: 7,
    subhead:
      "A video meeting room needs cabling in three places. Select one to see what goes in and where it runs.",
  } satisfies SectionHeaderData,
  figureTitle: "Illustrative meeting room",
  figureSubtitle: "Front view · cable routes",
  allLabel: "All cabling",
  areas: [
    {
      id: "1",
      number: "01",
      title: "Display wall",
      chip: "Display wall",
      description:
        "Two Cat6A runs, power and a short HDMI link in a recessed backbox behind the screen, a camera or video bar run above it, and a PoE run to the touch panel by the door.",
    },
    {
      id: "2",
      number: "02",
      title: "Ceiling audio",
      chip: "Ceiling audio",
      description:
        "PoE Cat6A to each ceiling microphone and speaker cable to each ceiling speaker, with pull points in the void and audio kept apart from power.",
    },
    {
      id: "3",
      number: "03",
      title: "Table, floor & rack",
      chip: "Table & rack",
      description:
        "A table box for guest HDMI or USB-C fed from a floor box, an under-floor duct to the credenza, and every run ending on a labelled panel in the AV rack.",
    },
  ],
} as const;

const cableBySignal = {
  header: {
    tag: "Cable by signal",
    heading: "Which Cable Carries\n Video, Audio and Control?",
    highlightLast: 7,
    subhead:
      "The signal and the distance decide the cable. Anything longer than a few metres moves onto Cat6A or fibre.",
  } satisfies SectionHeaderData,
  columns: ["Signal", "Cabling we install", "Limits we plan for"],
  rows: [
    {
      image: audioVideoCablingAssets.cableBySignal.video,
      imageAlt: "Cables used for meeting room video signals",
      signal: "Video to screens",
      cabling:
        "A short HDMI or USB-C lead at each device; inside walls and ceilings, HDBaseT or AV over IP on Cat6A to the rack.",
      limits:
        "Passive HDMI at 48 Gb/s is reliable to about 3 m; HDBaseT reaches 100 m on one link.",
    },
    {
      image: audioVideoCablingAssets.cableBySignal.microphonesSpeakers,
      imageAlt: "Cables used for microphones and speakers",
      signal: "Microphones & speakers",
      cabling:
        "Dante or PoE Cat6A to network microphones, XLR for wired microphones, and 100 V or low-impedance cable to speakers.",
      limits:
        "Audio runs kept apart from power; speaker cable sized to load and distance.",
    },
    {
      image: audioVideoCablingAssets.cableBySignal.tvRfLegacy,
      imageAlt: "Coaxial and legacy AV cables",
      signal: "TV, RF & legacy links",
      cabling:
        "Coax for TV, satellite and SDI where it is still used; VGA, DVI and RCA at the table replaced with HDMI or USB-C.",
      limits:
        "Existing coax reused only after testing; legacy runs removed, not left in the ceiling.",
    },
  ],
  note: {
    title: "USB cameras have the shortest reach.",
    description:
      "Passive USB 2.0 reaches about 5 m and USB 3.0 about 3 m. When the room computer sits in a credenza or rack, we plan a USB extender over Cat6A, or a network camera, so the camera does not drop out mid-call.",
  },
};

const existingIssues = {
  header: {
    tag: "Rooms already in use",
    heading: "Room Already in Use?\n Signs It Needs New Cabling",
    highlightLast: 3,
    subhead:
      "These faults are usually caused by the cabling, not the AV equipment. A room check tests each link and lists only the runs that need replacing.",
  } satisfies SectionHeaderData,
  items: [
    {
      number: "01",
      title: "Screen flickers or goes black",
      description:
        "Usually a long passive HDMI lead, or an extender on cable it was not designed for.",
    },
    {
      number: "02",
      title: "Camera drops out during calls",
      description: "The USB run is longer than its specification allows.",
    },
    {
      number: "03",
      title: "Hum or buzz from the speakers",
      description:
        "Audio cable runs beside power, or unbalanced cable is used over distance.",
    },
    {
      number: "04",
      title: "Guests cannot connect at the table",
      description:
        "VGA or one fixed HDMI lead instead of a table box with HDMI and USB-C.",
    },
    {
      number: "05",
      title: "Cables taped across the floor",
      description:
        "No floor box or duct between the table and the wall or credenza.",
    },
    {
      number: "06",
      title: "Nobody knows which cable is which",
      description: "No labels or schedule were left from the original fit-out.",
    },
  ],
  buttons: [
    { text: "Book a room check", href: "#request", style: "primary" as const },
  ],
};

const delivery = {
  header: {
    tag: "How it is delivered",
    heading: "From AV Design\n to a Room Ready to Commission",
    highlightLast: 6,
    subhead:
      "AV cabling is cheap at first fix and expensive after the ceiling closes, so we work to the fit-out programme.",
  } satisfies SectionHeaderData,
  steps: [
    {
      label: "Input",
      title: "AV design & schematic",
      description:
        "Device positions, rack location and termination types from your AV integrator or consultant.",
    },
    {
      label: "GS IT",
      title: "Containment at first fix",
      description:
        "Conduit, floor boxes, display backboxes and pull points installed while walls and ceilings are open.",
    },
    {
      label: "GS IT",
      title: "Cable pull & labels",
      description:
        "Every run pulled to its device position and labelled with the schematic cable ID.",
    },
    {
      label: "GS IT",
      title: "Terminate & test",
      description:
        "Cat6A certified, speaker lines checked and the cable schedule completed.",
    },
    {
      label: "Handover",
      title: "AV equipment installed",
      description:
        "Your integrator mounts, connects and commissions the equipment on tested cabling.",
    },
  ],
};

const handover = {
  header: {
    tag: "Testing & handover",
    heading: "Tested Before Commissioning.\nDocumented for the AV Team.",
    highlightLast: 3,
    subhead:
      "Your integrator should spend its time on equipment, not tracing cables. Every run is tested and matched to the schematic before the AV team arrives.",
  } satisfies SectionHeaderData,
  checklist: [
    "Every Cat6A link certified and recorded",
    "Speaker lines checked for shorts and impedance",
    "Cable schedule handed to the AV integrator",
    "HDBaseT and AV-over-IP runs checked where equipment is on site",
    "Plates, boxes and rack panels labelled to the schematic",
  ],
  schedule: {
    title: "Example · AV cable schedule",
    label: "Handover record",
    columns: ["Cable ID", "From", "To", "Type", "Test"],
    rows: [
      ["AV-101", "Display backbox", "AV rack", "Cat6A · HDBaseT", "Pass"],
      ["AV-104", "Ceiling mic 1", "AV switch", "Cat6A · PoE", "Pass"],
      ["AV-110", "Table box", "Floor box", "HDMI + USB-C", "Pass"],
      ["SP-01", "Ceiling speakers", "Amplifier", "Speaker line", "Pass"],
    ],
    disclaimer:
      "*Illustrative format only, not a GS IT test report or a record of an installed system.",
  },
};

const pricing: PricingSectionData = {
  header: {
    tag: "Cost & quotation",
    heading: "What Affects AV\nCabling Cost in Dubai?",
    highlightLast: 4,
    subhead:
      "We price from your room layout or AV schematic, and the quotation lists rooms, runs, boxes and containment separately.",
  },
  factors: [
    [
      "01",
      "Rooms & devices",
      "The number of rooms and devices, and the cable length from each to the AV rack.",
    ],
    [
      "02",
      "Boxes & containment",
      "Floor boxes, table boxes, display backboxes and conduit, especially in finished rooms.",
    ],
    [
      "03",
      "Cable type",
      "Shielded Cat6A where the extender maker requires it, fibre for long links, speaker cable by load.",
    ],
    [
      "04",
      "Fit-out or room in use",
      "Open ceilings are quickest. Rooms in daily use may need after-hours or weekend work.",
    ],
  ],
  button: { text: "Request an itemised quote", href: "#request" },
};

const relatedServices = {
  header: {
    tag: "Related services",
    heading: "Cabling Is One Part\n of a Working AV Room",
    highlightLast: 5,
  },
  intro:
    "Equipment, room design and the wider network are separate services. Use them together, or bring us in for the cabling only.",
  nodes: [
    {
      category: "Rooms",
      title: "Meeting room solutions",
      description: "Displays, cameras and audio for video meeting rooms.",
      href: "/meeting-room-solutions",
    },
    {
      category: "Boardrooms",
      title: "Boardroom AV solutions",
      description: "Larger rooms, dual displays and voice reinforcement.",
      href: "/boardroom-av-solutions",
    },
    {
      category: "AV cabling",
      title: "AV cabling",
      description: "Every run between the AV devices and the rack",
      image: audioVideoCablingAssets.relatedServices,
      href: "/audio-video-cabling",
    },
    {
      category: "Screens",
      title: "Video wall solutions",
      description: "Video walls and large-format displays.",
      href: "/video-wall-solutions",
    },
    {
      category: "Infrastructure",
      title: "Structured cabling",
      description: "Data, voice and fibre for the whole building.",
      href: "/structured-cabling-company",
    },
  ],
};

const whyChoose = {
  header: {
    tag: "Client Reviews",
    heading: `Trusted by\n ${portfolioFormatted.clients}+ Dubai Businesses`,
    highlightLast: 3,
    subhead:
      "Here is how UAE businesses describe working with GS IT on their IT, cabling and communications projects.",
  } satisfies SectionHeaderData,
  metrics: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating" },
    { value: "98%", label: "Client Retention" },
    { value: "15-minute", label: "critical response under AMC" },
  ],
  testimonials,
};

const faq = {
  faqHeaderData: {
    tag: "FAQs",
    heading: "AV Cabling Questions",
    highlightLast: 2,
  },
  variant: "default" as const,
  numberOfListLeft: 8,
  faqData: [
    {
      question: "What is audio video cabling?",
      answer:
        "Audio video cabling is the cable, containment and termination that carries video, sound, control and power between AV devices: displays, cameras, microphones, speakers, table connections and the AV rack. In modern rooms most of it is Cat6A inside walls and ceilings, with HDMI or USB only for the last few metres.",
    },
    {
      question:
        "Who should install AV cabling: the AV integrator or a cabling contractor?",
      answer:
        "Usually both work together. The AV integrator designs the system and supplies, installs and programs the equipment. A cabling contractor installs the containment and cable to the integrator's schematic during the fit-out, then tests and labels it, so the integrator arrives to a room that is ready to connect.",
    },
    {
      question: "What cabling does a typical meeting room need?",
      answer:
        "A typical video meeting room needs Cat6A and power to the display, a camera and soundbar run, PoE runs to ceiling microphones and a touch panel, a table or floor box with HDMI or USB-C for guests, and a route back to the AV rack or credenza. Exact runs follow the AV design.",
    },
    {
      question: "How far can an HDMI cable run?",
      answer:
        "Passive HDMI is reliable over a few metres; at the highest 48 Gb/s speeds, cable makers recommend about 3 metres. Longer links use active or optical HDMI cables, or an HDBaseT or AV-over-IP extender over Cat6A, which is what we install inside walls and ceilings.",
    },
    {
      question: "What is HDBaseT and when is it used?",
      answer:
        "HDBaseT sends video, audio, USB, control and power from one point to another over a single twisted-pair cable, up to 100 metres. It suits fixed links such as a rack to a display or a lectern to a projector. The extender maker specifies the cable, often shielded Cat6A.",
    },
    {
      question: "Should we use HDBaseT or AV over IP?",
      answer:
        "HDBaseT is a fixed point-to-point link and needs no network switch. AV over IP sends video over a network, so any source can reach any display, which suits video walls, signage and divisible rooms. AV over IP needs a suitable managed switch; both use Cat6A cabling to each device.",
    },
    {
      question: "How far can a USB camera be from the computer?",
      answer:
        "Passive USB 2.0 cables are limited to about 5 metres and USB 3.0 to about 3 metres. When the room computer sits in a rack or credenza further away, the camera or speakerphone needs a USB extender over Cat6A or a network-based camera, which we plan into the cabling.",
    },
    {
      question: "Can AV equipment use the office network cabling?",
      answer:
        "AV devices can share the building's structured cabling, but each needs its own run, and AV over IP or Dante traffic usually runs on a separate or carefully configured network. We give AV runs their own labels and patch-panel ports so the AV and IT teams can tell them apart.",
    },
    {
      question: "What speaker cable do ceiling speakers need?",
      answer:
        "Small rooms with a few speakers close to the amplifier often use low-impedance speaker cable. Larger areas and background music zones usually use a 100-volt line system, which allows long runs and many speakers on one circuit. Cable size depends on the total speaker power and the distance.",
    },
    {
      question: "Do you cable emergency voice evacuation speakers?",
      answer:
        "Voice evacuation forms part of the fire-alarm system and must use fire-resistant cable approved for life safety under the UAE Fire and Life Safety Code. It is installed by the fire-alarm contractor. We coordinate routes so background music and paging speakers do not clash with it.",
    },
    {
      question: "When should AV cabling be installed in a fit-out?",
      answer:
        "Containment, floor boxes and display backboxes go in at first fix, before walls and ceilings close. Cable is pulled at second fix, then terminated and tested before the AV integrator installs equipment. Missing the first-fix window usually means surface trunking or opening finished ceilings later.",
    },
    {
      question: "Can you re-cable a meeting room that is already in use?",
      answer:
        "Yes. We survey the room, find which links cause problems, such as long passive HDMI or USB runs, and replace them with Cat6A and extenders, adding a floor or table box where cables cross the floor. Work in occupied offices can be done after hours or over a weekend.",
    },
    {
      question: "What do we receive at handover?",
      answer:
        "You receive test results for each Cat6A link, a cable schedule that matches every cable ID to the AV schematic, labelled plates, boxes and rack panels, and marked-up drawings of the routes. The AV integrator uses the schedule to connect and commission equipment without tracing cables.",
    },
    {
      question: "How long does AV cabling take?",
      answer:
        "It depends on the number of rooms and the fit-out stage. A single meeting room is usually cabled in a day or two once containment is in place, while auditoriums and multi-room floors follow the fit-out programme. We agree the timing with the main contractor and the AV integrator.",
    },
    {
      question: "How much does AV cabling cost in Dubai?",
      answer:
        "The main factors are the number of rooms and devices, cable lengths to the rack, how much containment and how many floor or table boxes are needed, whether runs need shielded Cat6A or fibre, and out-of-hours work. We price from the room layout and AV schematic and send an itemised quotation.",
    },
    {
      question: "Do you also supply and install the AV equipment?",
      answer:
        "This page covers the cabling. GS IT's audio visual team designs, supplies, installs and supports meeting room, boardroom, classroom, video wall and audio systems, so cabling and equipment can come from one company, or we can cable for your own AV integrator.",
    },
  ],
};

const contact = {
  image: audioVideoCablingAssets.contact,
  imageAlt: "Audio video cabling planning for a meeting room",
  tag: "Start with the room",
  heading: "Send Us the Room Layout.\nWe Will Plan Every AV Run.",
  highlightLast: 11,
  description:
    "New fit-out, extra rooms or a room that keeps failing: share what you have and we will come back with a cabling plan and an itemised quote.",
  points: [
    "Room layout or AV schematic",
    // Listed column by column (the CTA grid fills top-to-bottom), so on screen
    // it reads row by row like the HTML: layout | positions, rack | fit-out.
    "AV rack or credenza location",
    "Display, camera and speaker positions",
    "Fit-out stage and target dates",
  ],
  button: {
    text: "Send your room layout",
    href: "mailto:hello@gs-it.ae?subject=AV%20cabling%20room%20layout",
  },
  phone: contactData.phone,
  phoneHref: contactData.phoneHref,
};

export const audioVideoCablingData = {
  hero,
  explainer,
  services,
  meetingRoomLayout,
  cableBySignal,
  existingIssues,
  delivery,
  handover,
  pricing,
  relatedServices,
  whyChoose,
  faq,
  contact,
};

export type AudioVideoCablingData = typeof audioVideoCablingData;
