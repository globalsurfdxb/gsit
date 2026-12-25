import { contactData, portfolioData } from "@/app/components/common/data";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import type { ContrastTableData } from "@/app/components/common/Sections/ContrastTable";
import type { FactorGroupsData } from "@/app/components/AvConsultingDesign/Sections/FactorGroups";
import type { ControlFlowData } from "@/app/components/common/Sections/ControlFlow";
import type { DayTimelineData } from "@/app/components/common/Sections/DayTimeline";
import type { SpaceCardsData } from "@/app/components/AvConsultingDesign/Sections/SpaceCards";
import type { ProcessOutputsData } from "@/app/components/AvConsultingDesign/Sections/ProcessOutputs";
import type { WhyCertifiedData } from "@/app/components/AvConsultingDesign/Sections/WhyCertified";

// AV control & room automation page (/av-control-room-automation)

const years = portfolioData.years;
const clients = portfolioData.clients;

// A space card: opens the form on the given tab with the space picked
// (pick: the form's space option, when the card's title differs from it)
const space = (title: string, text: string, tab = "new", linkText?: string, pick = title) => ({
  title,
  text,
  href: enquiryHref(tab, { src: `Space: ${pick}`, ...(tab === "multi" ? {} : { fields: { space_type: pick } }) }),
  ...(linkText ? { linkText } : {}),
});

export const seo = {
  title: "AV Control & Room Automation Solutions in Dubai | GS IT",
  description:
    "AV control systems and room automation in Dubai. GS IT links displays, audio, lighting, blinds and room booking to one panel, so rooms run without IT help.",
  url: "https://www.gs-it.ae/av-control-room-automation",
  image: "/assets/images/av-control-room-automation/banner.webp",
};

export const bannerData: BannerData = {
  tag: "AV solutions · Dubai",
  heading: "AV control & room automation in Dubai\n Rooms that are ready before you are",
  highlightLast: 7,
  description:
    "GS IT designs and delivers AV control systems and room automation for Dubai and UAE workplaces. Displays, cameras, audio, lighting and blinds run from one panel, wake for booked meetings and switch off when the room empties, so meetings start on time without a call to IT.",
  backgroundImage: "/assets/images/av-control-room-automation/banner.webp",
  mobbanner: "/assets/images/av-control-room-automation/banner.webp",
  buttons: [
    {
      text: "Plan your room control",
      icon: "ArrowRight",
      bgButton: "bg-primary",
      dark: true,
      href: enquiryHref("new", { src: "Hero: Plan a controlled room" }),
    },
    // outline button on the dark photo
    {
      text: "See what we automate",
      icon: "ArrowRight",
      hoverScroll: true,
      bgButton: "bg-primary md:bg-transparent md:!border-white/55", // phones: light banner, so a solid blue button
      hoverBg: "bg-white/10",
      dark: true,
      href: "#included",
    },
  ],
  points: [
    { value: `${years}+ years`, desc: "delivering AV in the UAE" },
    { value: `${clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: "AVIXA", desc: "CTS and ANP certified AV engineers" },
  ],
};

export const compareData: ContrastTableData = {
  tag: "The difference control makes",
  heading: "Same equipment.\n A very different meeting.",
  highlightLast: 4,
  subhead:
    "Most meeting room complaints are not hardware faults. They come from separate devices nobody has tied together. Here is how a typical day changes once conference room automation and control are in place.",
  columns: ["What changes", "Manual meeting room", "Controlled meeting room"],
  rows: [
    {
      label: "Meeting start",
      values: [
        "Cables, inputs and remotes eat into the first minutes of every meeting.",
        "One touch brings up the display, audio and camera together.",
      ],
    },
    {
      label: "Room booking",
      values: [
        "Shared calendars alone leave rooms double booked or held by no-shows.",
        "Door panels show live status, stay in sync with the calendar and can release rooms nobody turned up for.",
      ],
    },
    {
      label: "Sound and sources",
      values: [
        "Volume and inputs stay however the last user left them.",
        "Saved presets restore sources, volume and camera views for each type of meeting.",
      ],
    },
    {
      label: "Lighting and climate",
      values: [
        "Lights, blinds and AC are adjusted by hand before and during the meeting.",
        "Preset scenes set lights and blinds. Cooling follows occupancy where your building system allows it.",
      ],
    },
    {
      label: "Energy use",
      values: [
        "Displays and lights often stay on after the room empties.",
        "Displays power down and lights switch off once sensors detect an empty room.",
      ],
    },
  ],
};

export const includedData: FactorGroupsData = {
  tag: "What we deliver",
  heading: "Control, automation and integration,\n scoped to each room",
  highlightLast: 4,
  subhead:
    "Meeting room automation is scoped room by room. A huddle room may need nothing more than automatic power and input switching. A boardroom or divisible training suite needs more. We scope each space to what it is used for, so you pay for the control your rooms actually need.",
  groups: [
    {
      label: "Room control",
      items: [
        { title: "Touch panels and keypads", text: "Table and wall panels with layouts in plain words, matched to each room." },
        { title: "One-touch modes", text: "Present, video call and shut down, each setting every device at once." },
        { title: "Any source to any screen", text: "Switching, HDBaseT and AV-over-IP route laptops, room PCs and cameras to any display." },
        { title: "Divisible rooms", text: "Rooms that combine and split from the panel, with audio and video following." },
      ],
    },
    {
      label: "Meetings and booking",
      items: [
        { title: "Teams, Zoom and Google Meet", text: "Calls join from the calendar invite and run from the same panel." },
        { title: "Cameras and microphones", text: "Beamforming microphones and speaker-tracking cameras, tuned through the room's audio processor." },
        { title: "Wireless and BYOD sharing", text: "Staff and guests share a laptop wirelessly or at the table, and the display switches to it." },
        { title: "Scheduling panels at the door", text: "Live room status, walk-up bookings and calendar sync on panels outside each room." },
      ],
    },
    {
      label: "Automation and environment",
      items: [
        { title: "Occupancy sensing", text: "Rooms wake when people enter and power down after they leave." },
        { title: "Lighting scenes", text: "Presentation, video call and meeting scenes recalled with the room mode." },
        { title: "Blinds and shades", text: "Motorised shades lower to cut screen glare and open when the meeting ends." },
        { title: "Climate and BMS", text: "Cooling eases in empty rooms, through your BMS where it offers a control interface." },
      ],
    },
    {
      label: "Management and monitoring",
      items: [
        { title: "Central dashboard", text: "Status of every controlled room on one screen for your IT or facilities team." },
        { title: "Remote help", text: "Rooms checked, adjusted and reset remotely, before an engineer needs to visit." },
        { title: "Usage insight", text: "Room usage data, where the platform supports it, to plan space better." },
      ],
    },
  ],
  logos: {
    strong: "Control platforms we deliver on.",
    text: "We work with the platform your rooms already use, or recommend one when the design is still open.",
    brands: [
      { name: "Crestron", logo: "/assets/images/partners/crestron.svg" },
      { name: "Q-SYS", logo: "/assets/images/partners/q-sys.webp" },
      { name: "Extron", logo: "/assets/images/partners/extron.webp" },
      { name: "AMX", logo: "/assets/images/partners/amx.webp" },
      { name: "Biamp", logo: "/assets/images/partners/biamp.webp" },
    ],
  },
  note: {
    title: "Rooms already installed but hard to use?",
    text: "Displays, cameras, speakers and switchers that offer a network, serial or IR control connection can usually be brought under a new control system. We keep what still meets the room's needs and only recommend replacing what cannot be controlled.",
    button: { text: "Ask about upgrading", href: enquiryHref("upgrade", { src: "Included: upgrade existing rooms" }) },
  },
  // Boardroom AV, Wireless presentation and Room scheduling join this row once their pages are built
  related: {
    label: "Related services",
    links: [
      { text: "Meeting room solutions", href: "/meeting-room-solutions" },
      { text: "Video conferencing", href: "/video-conferencing-solutions" },
      { text: "AV programming", href: "/av-programming" },
      { text: "AV installation & integration", href: "/av-installation-and-integration" },
    ],
  },
};

export const flowData: ControlFlowData = {
  tag: "How it fits together",
  heading: "One processor runs the room.\n Everything else follows it.",
  highlightLast: 4,
  subhead:
    "Every controlled room has the same three parts: what triggers an action, the control processor that decides what happens, and the devices it drives. The management layer sits above, across all your rooms.",
  label: "Conceptual diagram of a controlled room",
  inputs: {
    title: "Triggers",
    items: ["Touch panel or keypad", "Calendar booking", "Occupancy sensor", "Wireless or cable share", "Time schedule"],
  },
  core: {
    title: "Control processor",
    text: "Runs the room's logic: the modes, sequences, timers and integrations programmed for that space.",
  },
  outputs: {
    title: "Devices it drives",
    items: ["Displays and projectors", "Cameras and conferencing", "Audio processor and microphones", "Lighting and blinds", "Climate and BMS interface"],
  },
  band: {
    strong: "Management layer.",
    text: "Cloud or on-premise management across all rooms for status, alerts, remote access and updates, through the platform's own management software where licensed.",
  },
  note: "Conceptual diagram. The exact devices, triggers and integrations depend on your rooms and the systems in your building. Control traffic is placed on your network to your IT team's policies, and separated from other traffic where your network requires it.",
};

export const dayData: DayTimelineData = {
  tag: "Automation in practice",
  heading: "A working day\n in an automated boardroom",
  highlightLast: 4,
  subhead:
    "Here is what automation looks like in a typical boardroom. Each room's sequence is agreed with you, so it matches how your people actually meet.",
  steps: [
    {
      time: "Before the first meeting",
      title: "The room prepares itself",
      text: "A few minutes before a booked meeting, the display, camera and audio power up and the panel shows the meeting details.",
    },
    {
      time: "People walk in",
      title: "Lights set for the meeting",
      text: "The occupancy sensor confirms the room is in use and recalls the meeting lighting scene.",
    },
    {
      time: "A laptop connects",
      title: "Content on screen",
      text: "Sharing wirelessly or by cable switches the display to that source. No input hunting.",
    },
    {
      time: "The call starts",
      title: "Camera and audio ready",
      text: "Joining from the room panel brings up the camera, unmutes the microphones and sets volume.",
    },
    {
      time: "Presentation mode",
      title: "Blinds and lights adjust",
      text: "One button lowers the blinds and dims the front lights so the screen reads clearly.",
    },
    {
      time: "Room empties",
      title: "Reset to a known state",
      text: "After the room is vacant, displays power down and every setting returns to default for the next meeting.",
    },
  ],
};

export const spacesData: SpaceCardsData = {
  tag: "Spaces we automate",
  heading: "Room control\n for every kind of space",
  highlightLast: 5,
  subhead: "The level of control follows how the space is used and who runs it. Pick a space to start your request.",
  linkText: "Plan this space",
  columns: 3,
  spaces: [
    space("Boardrooms and executive rooms", "Full control of AV, lighting, blinds and climate from one panel, set up for leadership meetings."),
    space("Meeting and huddle rooms", "Automatic power, input switching and calendar wake-up, with little or nothing to press."),
    space("Training and divisible rooms", "Rooms that combine and split from the panel, with audio, video and lighting following."),
    space("Auditoriums and townhalls", "Event presets for audio, projection, cameras and lighting, run by your events or facilities team."),
    space("Experience centres and lobbies", "Scheduled content, daily start and shutdown, and show sequences started from a tablet."),
    space(
      "Multi-room and multi-site estates",
      "One control standard and one management view across floors, buildings and locations.",
      "multi",
      "Plan a rollout",
      "Multiple rooms or sites",
    ),
  ],
};

export const processData: ProcessOutputsData = {
  tag: "How we deliver",
  heading: "From room brief\n to rooms your team runs alone",
  highlightLast: 6,
  subhead:
    "You agree how each room should behave before equipment is ordered. Each stage ends with something you can check and sign off.",
  outputLabel: "Output",
  steps: [
    {
      title: "Site survey and room brief",
      text: "We review each space, its existing equipment and building systems, and agree what every room must do and who will run it.",
      output: "Agreed room functions",
    },
    {
      title: "System design",
      text: "Our AV designers select the control platform, panels, sensors and integrations, with 2D drawings and 3D on request.",
      output: "Approved design and equipment list",
    },
    {
      title: "Supply and installation",
      text: "Our installation team fits processors, panels, sensors and cabling, coordinated with your fit-out and IT team.",
      output: "Installed, tested hardware",
    },
    {
      title: "Programming and integration",
      text: "Our programmers write the room logic and link calendars, lighting, blinds and building systems to it.",
      output: "Rooms behaving as agreed",
    },
    {
      title: "Commissioning and user testing",
      text: "Every control rule is tested on live Teams, Zoom and hybrid calls, then your team runs real meetings and we refine what they find.",
      output: "Rooms signed off by users",
    },
    {
      title: "Training and handover",
      text: "Staff are shown how to run each room, and schematics and control documentation are handed over. Ongoing support is available through an AV AMC.",
      output: "Documented, supported rooms",
    },
  ],
  note: {
    text: "Keeping rooms running after handover? See our {link}.",
    link: { text: "AV annual maintenance contracts", href: "/av-annual-maintenance-contract" },
    button: { text: "Already have the hardware? See AV programming", href: "/av-programming" },
  },
};

export const whyData: WhyCertifiedData = {
  tag: "Why GS IT",
  heading: "One partner.\n Every layer of your IT.",
  highlightLast: 5,
  subhead: `Room automation depends on your network, your calendar platform and your building systems as much as on AV. GS IT has delivered across all of them in the UAE for ${years}+ years, so your control system fits the systems around it.`,
  points: [
    {
      title: "Certified",
      kicker: "AVIXA-certified AV engineers",
      text: "CTS and ANP certified engineers, with Crestron, AMX and Biamp credentials across our programming team.",
    },
    {
      title: "AV + IT",
      kicker: "Built for your network",
      text: "Control devices configured to your IT team's network and security policies, not added on top of them.",
    },
    {
      title: "One partner",
      kicker: "One project plan, one contact",
      text: "Design, installation and programming specialists work to one plan, so you are not managing several vendors.",
    },
    { title: "Dubai-based", kicker: "Local engineers on site", text: "Our UAE team handles installation, on-site calibration and support visits." },
    { title: "Tested", kicker: "Proven on live calls", text: "Every control rule is tested on live Teams, Zoom and hybrid calls before sign-off." },
    {
      title: "Documented",
      kicker: "Records for future upgrades",
      text: "Schematics and control documentation for every room make later changes faster.",
    },
  ],
  // Same badges as the AV programming page
  certs: {
    title: "Certifications and partnerships",
    text: "Partner status and credentials held across our AV design, programming and audio teams.",
    logos: [
      { src: "/assets/images/av-consulting-design/partner6.svg", alt: "Crestron Certified Integrated Partner" },
      { src: "/assets/images/av-consulting-design/partner1.svg", alt: "Certified Crestron Programmer" },
      { src: "/assets/images/av-consulting-design/partner4.svg", alt: "AMX Certified Expert (ACE)" },
      { src: "/assets/images/av-consulting-design/partner5.svg", alt: "AVIXA Certified Technology Specialist (CTS)" },
      { src: "/assets/images/av-consulting-design/partner3.svg", alt: "AVIXA Network Professional (ANP)" },
      { src: "/assets/images/av-consulting-design/partner2.svg", alt: "Biamp Certified Technician" },
    ],
  },
};

export const faqData = {
  tag: "FAQs",
  heading: "AV control and room automation\n questions answered",
  highlightLast: 2,
  faqData: [
    {
      question: "What is an AV control system?",
      answer:
        "An AV control system is a processor and user interface, usually a touch panel, that operates all the AV equipment in a room together. Instead of separate remotes for the display, camera and audio, users pick a mode such as present or video call and the system sets every device for it.",
    },
    {
      question: "How is conference room automation different from a video conferencing setup?",
      answer:
        "A video conferencing setup covers the camera, microphones and platform used to run a call. Conference room automation adds a control system on top, so one panel also manages displays, sources, lighting, blinds, climate and booking. The call works the same, but the whole room starts, runs and shuts down without anyone adjusting separate devices.",
    },
    {
      question: "Can existing AV hardware be reused with a new control system?",
      answer:
        "Yes, in most cases. Displays, speakers, cameras and switchers that offer a network, serial or IR control connection can usually be brought under a new control system. We assess existing hardware during the site survey, keep what still meets the room's needs and only recommend replacing equipment that cannot be controlled.",
    },
    {
      question: "Does room control work with Teams, Zoom and Google Meet?",
      answer:
        "Yes. With certified conferencing hardware, the control panel runs Microsoft Teams, Zoom or Google Meet, and calls can be joined straight from the calendar invite. People follow the same steps whichever platform the meeting was booked on.",
    },
    {
      question: "Can AV control link to our lighting, blinds and air conditioning?",
      answer:
        "Yes, where those systems offer a compatible control interface. We check what your lighting, blinds and building management systems support during the site survey, then agree which functions are linked to the room's control panel and automation.",
    },
    {
      question: "Which control platforms do you work with?",
      answer:
        "We deliver control and automation on Crestron, Q-SYS, Extron, AMX and Biamp. If your rooms already use one of these, we usually build on it. For new rooms, we recommend a platform based on room size, integrations and how you want to manage rooms centrally.",
    },
    {
      question: "Do automated meeting rooms need a dedicated IT team?",
      answer:
        "No. Once tested and handed over, automated meeting rooms run day to day from the control panel and scheduling system. Central device management lets your IT team monitor, troubleshoot and update rooms remotely when needed. GS IT trains your staff at handover, and an AV annual maintenance contract is available for ongoing support.",
      links: [{ text: "AV annual maintenance contract", href: "/av-annual-maintenance-contract" }],
    },
    {
      question: "Can we monitor all our rooms from one place?",
      answer:
        "Yes, on platforms that offer central management. Your IT or facilities team can see room status, receive alerts and reset rooms remotely. We set this up during commissioning and hand it over to your team.",
    },
    {
      question: "How long does it take to install and program a meeting room control system?",
      answer:
        "It depends on the number of rooms and how much each one integrates. A single standard room is the quickest. Boardrooms and multi-room projects take longer because they involve more cabling, signal distribution, camera positioning and integration testing. You receive a project timeline once room count and scope are confirmed at the design stage.",
    },
    {
      question: "What affects the cost of AV control and room automation?",
      answer:
        "Mainly room size, how many devices the control system runs, how much existing hardware can be reused, how many building systems are integrated and the number of rooms. A huddle room needs far less than a full boardroom. We scope each room after a site survey rather than pricing from a fixed package.",
    },
  ],
};

const spaces = [
  "Boardrooms and executive rooms",
  "Meeting and huddle rooms",
  "Training and divisible rooms",
  "Auditoriums and townhalls",
  "Experience centres and lobbies",
];

export const ctaData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Rooms that run themselves\n start with one conversation",
  highlightLast: 4,
  steps: [
    "Tell us about your rooms and what you want them to do.",
    "Our AV team reviews your spaces, equipment and building systems.",
    "You receive a proposal with the control scope, design and timeline.",
  ],
  ticks: ["On-site room assessment", "Room-by-room rollout plan", "Clear scope before installation"],
  ticksAfterSteps: true,
  glance: {
    strong: "AV control and room automation in Dubai",
    text: `· ${clients}+ UAE clients · ${years}+ years. Design, installation, programming and support from one accountable partner.`,
  },
  legend: "What do you need?",
  tabs: [
    { value: "new", label: "New rooms", title: "Plan control for new rooms", pickName: "New rooms", doneName: "room control" },
    { value: "upgrade", label: "Upgrade existing rooms", title: "Upgrade control in existing rooms", pickName: "Upgrade existing rooms", doneName: "upgrade" },
    { value: "multi", label: "Multiple rooms or sites", title: "Plan control across rooms or sites", pickName: "Multiple rooms or sites", doneName: "multi-room" },
    { value: "expert", label: "Talk to an AV engineer", title: "Talk to an AV engineer", pickName: "Talk to an AV engineer", doneName: "consultation" },
  ],
  fields: [
    { name: "space_type", label: "Type of space", type: "select", show: ["new", "upgrade", "multi"], full: true, halfIn: ["multi"], empty: "Not sure yet", options: spaces },
    { name: "project_type", label: "Project type", type: "select", show: ["multi"], noEmpty: true, options: ["New rooms", "Upgrade existing rooms"] },
    {
      name: "control_scope",
      label: "What should the system control?",
      type: "checks",
      show: ["new", "upgrade", "multi"],
      full: true,
      options: ["AV equipment", "Lighting", "Blinds", "Climate or BMS", "Room booking", "Central monitoring"],
    },
    {
      name: "rooms",
      label: "Number of rooms",
      type: "select",
      show: ["new", "upgrade", "multi"],
      empty: "Select",
      options: ["1", "2 to 5", "6 to 15", "16 to 50", "Over 50"],
    },
    {
      name: "control_platform",
      label: "Current control platform",
      type: "select",
      show: ["upgrade", "multi"],
      empty: "None or not sure",
      options: ["Crestron", "Q-SYS", "Extron", "AMX", "Biamp", "Other or mixed"],
    },
    { name: "sites", label: "Number of locations", type: "number", show: ["multi"], placeholder: "2" },
    {
      name: "timeline",
      label: "Target completion",
      type: "select",
      show: ["new", "upgrade", "multi"],
      empty: "Not fixed yet",
      options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Over 6 months"],
    },
    {
      name: "current_setup",
      label: "What frustrates people in these rooms today?",
      type: "textarea",
      show: ["upgrade"],
      full: true,
      placeholder: "e.g. Three remotes per room, displays left on overnight, calls slow to start",
    },
  ],
  initial: { control_scope: "AV equipment", project_type: "New rooms" },
  linkFields: ["space_type"],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Location, building systems, meeting platform",
  page: "av-control-room-automation",
  formKey: "service_tabbed_enquiry",
  endpoint: "/api/lets-talk",
  submitText: "Get consultation",
  sendingText: "Sending…",
  smallText: "A GS IT AV specialist will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "AV specialist",
  againText: "Send another request",
};
