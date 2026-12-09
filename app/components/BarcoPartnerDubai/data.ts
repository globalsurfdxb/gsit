const CDN = "/assets/images/barco"; 
const DEMO_URL = "/barco-product-demo";
// "Request a quote" link on each ClickShare family card
const QUOTE = { text: "Request a quote", href: "/contact-it-services-dubai" };
 import { portfolioData } from "@/app/components/common/data";

// "Authorized Barco partner" badge shown in the banner of every Barco page
export const barcoBadge = {
  label: "Authorized Barco partner",
  logo: `${CDN}/barco.png`,
  alt: "Barco",
};

export const bannerData = {
  badge: barcoBadge,
  tag: "Barco Authorized Supplier & Reseller",
  heading: "Barco Meeting Room Devices\nPartner in Dubai",
  highlightLast: 3,
  description:
    "GS IT supplies, installs and supports Barco ClickShare wireless meeting room solutions across the UAE. We demonstrate the system in your own meeting room, recommend the right model for each space, and supply units only after you approve.",
  backgroundImage: `${CDN}/barco.jpg`,
  mobbanner: `${CDN}/barco.jpg`,
  buttons: [
    { text: "Book demo", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: DEMO_URL },
    { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: "/contact-it-services-dubai" },
  ], 
   points: [
                  { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
                  { value: `${Number(portfolioData.clients).toLocaleString("en-US")}+`, desc: "clients served" },
                  { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
                  { value: `${portfolioData.google_score}`, desc: "Google rating" },
            ],
};

export const overviewData = {
  tag: "Why Barco ClickShare",
  heading: "Start Every Meeting\nwith One-Click Wireless Sharing",
  highlightLast: 4,
  subhead:
    "Cable and adapter issues delay meetings and make switching presenters harder. Barco ClickShare replaces them with wireless sharing that works with the laptops, displays and meeting platforms you already use.",
  data: [
    {
      variant: "photo",
      image: `${CDN}/pre2.jpg`,
      alt: "Meeting room with content shared wirelessly to the wall display",
      title: "Share from Any Device",
      dim: "Button, app or screen mirroring",
      text: ["Present using the ClickShare Button, the app or screen mirroring, and switch presenters with one click."],
    },
    {
      variant: "dark",
      big: "Cable-free",
      title: "A clean workstation with",
      dim: "the base unit out of sight",
      text: ["The base unit mounts out of sight and holds all the room connections, keeping the table free of cables."],
    },
    {
      variant: "light",
      title: "Works with Your Existing Setup",
      dim: "Teams, Zoom, Webex and more",
      text: [
        "ClickShare Conference connects your laptop to the room's existing camera, microphones and speakers, so calls on any platform run on the room's AV instead of the laptop's.",
        "When no one is presenting, the display can show room information or digital signage.",
      ],
    },
  ],
};

export const rangeData = {
  tag: "The ClickShare range we supply",
  heading: "Four ClickShare Families\nfor Every Type of Meeting Room",
  highlightLast: 6,
  subhead:
    "Every meeting room is used differently. We help you choose the right ClickShare family for each space and quote official channel pricing, with volume rates for multi-room projects.",
  data: [
    {
      media: "photo",
      image: `${CDN}/pre2.jpg`,
      alt: "Team presenting in a meeting room using ClickShare",
      tag: "Wireless presentation",
      title: "ClickShare Present",
      points: [
        "Wireless sharing from laptops, phones and tablets",
        "Works alone or with Teams Rooms and Zoom Rooms",
        "Shows digital signage when no meeting is running",
      ],
      fitLabel: "Best for",
      fit: "huddle rooms, training rooms and boardrooms.",
      link: QUOTE,
    },
    {
      media: "photo",
      image: `${CDN}/conf1.jpeg`,
      alt: "Hybrid meeting using the room camera and display through ClickShare",
      tag: "Wireless conferencing",
      title: "ClickShare Conference",
      points: [
        "Bring-your-own-meeting on the room camera, mics and speakers",
        "Works with any conferencing platform",
        "Supports most room AV peripherals",
        "On-screen guidance and room status display",
      ],
      fitLabel: "Best for",
      fit: "hybrid rooms that join calls on any platform.",
      link: QUOTE,
    },
    {
      media: "product",
      image: `${CDN}/conf1.jpeg`,
      alt: "Barco ClickShare Bar Pro video bar with two ClickShare Buttons",
      tag: "All-in-one video bar",
      title: "ClickShare Bar",
      points: [
        "Camera, speakers and mics in one bar, with ClickShare built in",
        "Bring-your-own-meeting: run Teams or Zoom from your laptop",
        "Bar Core: single screen and one ClickShare Button",
        "Bar Pro: dual screen, two Buttons and a wired 4K dock",
        "Bar Pro also supports touchback and annotation",
      ],
      fitLabel: "Best for",
      fit: "small rooms needing an all-in-one video setup.",
      link: QUOTE,
    },
    {
      media: "product",
      image: `${CDN}/conf1.jpeg`,
      alt: "Barco ClickShare Hub Core base unit with a ClickShare Button",
      tag: "Room system",
      title: "ClickShare Hub",
      points: [
        "Available as Hub Core and Hub Pro",
        "Teams-certified bundles with Sennheiser TeamConnect Bar S or M",
        "Built on Microsoft Device Ecosystem Platform (MDEP)",
        "Handles Teams calls and in-room sharing, including for guests",
      ],
      fitLabel: "Best for",
      fit: "small and medium rooms using Microsoft Teams.",
      link: QUOTE,
    },
  ],
  platforms: {
    strong: "Works alongside",
    text: "the meeting platforms and room hardware you already use.",
    logos: [
      { src: `${CDN}/teams.png`, alt: "Microsoft Teams" },
      { src: `${CDN}/zoom.png`, alt: "Zoom" },
      { src: `${CDN}/webex.png`, alt: "Webex" },
      { src: `${CDN}/poly.png`, alt: "Poly" },
      { src: `${CDN}/logitech.png`, alt: "Logitech" },
    ],
  },
};

export const servicesData = {
  tag: "What GS IT delivers",
  heading: "Your Rooms\nExpertly Deployed",
  highlightLast: 2,
  subhead:
    "Rely on official Barco channel expertise to deploy your rooms, with an optional Annual Maintenance Contract (AMC) customized to your needs.",
  data: [
    { icon: "ShieldCheck", title: "Genuine Barco Supply", description: "Units come through Barco's official channel with full warranty." },
    { icon: "Monitor", title: "Room AV Integration", description: "We connect ClickShare to most room displays, cameras and audio." },
    { icon: "Network", title: "Network & Security Setup", description: "Our IT team sets up network access, security and guest sharing." },
    { icon: "Headset", title: "Customized Support Plans", description: "AMC plans with firmware updates and 15-minute critical response." },
  ],
};

export const problemsData = {
  tag: "Problems & solutions",
  heading: "Solving Daily\nMeeting Room Delays",
  highlightLast: 3,
  subhead:
    "Most delays in meeting rooms come from a few recurring issues. Here are the ones our clients raise most often, along with the ClickShare fix for each.",
  problemLabel: "Problem",
  solutionLabel: "With ClickShare",
  data: [
    {
      problem: {
        title: "Meetings start late due to cable issues",
        text: "Laptops use USB-C, HDMI or DisplayPort ports, and the matching adapter is often missing.",
      },
      solution: {
        title: "One wireless connection for all laptops",
        text: "The ClickShare Button and app work the same on every laptop, so meetings start on time.",
      },
    },
    {
      problem: {
        title: "Guests need IT support to present content",
        text: "Guest laptops are kept off the corporate network, so IT must arrange access for each one.",
      },
      solution: {
        title: "Secure guest sharing off your network",
        text: "Visitors share through the Button or a guest connection kept separate from your network.",
      },
    },
    {
      problem: {
        title: "Remote attendees struggle to hear",
        text: "The call runs on one laptop microphone, so remote attendees miss voices across the room.",
      },
      solution: {
        title: "Calls run on the room's audio and video",
        text: "ClickShare Conference routes the call through the room's camera, microphones and speakers.",
      },
    },
  ],
};

export const procedureData = {
  tag: "Deployment procedure",
  heading: "Try ClickShare in Your\nRoom Before Committing",
  highlightLast: 3,
  subhead: "Experience Barco ClickShare in your actual office setup before making any financial investment or commitment.",
  data: [
    { title: "Room Survey", text: "We check each room's displays and network." },
    { title: "On-Site Demo", text: "You see a live demo on your own laptops.", highlight: true },
    { title: "Proposal", text: "You approve the models, scope and timeline." },
    { title: "Installation & Testing", text: "We mount, cable, configure and test units." },
    { title: "Handover & Training", text: "Users get training and full documentation." },
  ],
};

export const whyData = {
  tag: "Why GS IT",
  heading: "Why Choose GS IT\nas Your Barco Partner",
  highlightLast: 4,
  subhead:
    "Working with GS IT means your ClickShare rooms are planned, supplied and maintained by one team that understands IT, AV, ELV and security.",
  reasons: [
    {
      icon: "Layers",
      title: "One Partner, Every Room Tech",
      description: "In-house IT, AV, ELV, and security expertise for friction-free room deployments in the UAE.",
    },
    {
      icon: "Truck",
      title: "Shorter Lead Times",
      description: "ClickShare units are held in the UAE, so approved projects move to installation faster.",
    },
    {
      icon: "ClipboardList",
      title: "Licensing & Subscriptions",
      description: "We track licence and warranty dates, remind you before expiry and handle every renewal.",
    },
  ],
  data: [
    { value: "98%", title: "Client retention after the first project" },
    { value: "15 min", title: "Critical response time for AMC clients" },
    { value: `${portfolioData.employees}+`, title: "In-house specialists across disciplines" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Barco ClickShare\nQuestions Answered",
  highlightLast: 2,
  faqData: [
    {
      question: "Is GS IT an authorized Barco partner in Dubai?",
      answer:
        "Yes. GS IT is an authorized Barco partner in Dubai. We supply genuine Barco ClickShare products through the official channel, with full manufacturer warranty, installation and support.",
    },
    {
      question: "Who handles warranty claims and replacements?",
      answer:
        "During the manufacturer warranty period, we manage claims and replacement units with Barco on your behalf. Once the warranty ends, support for faulty units can be covered under an optional AMC.",
    },
    {
      question: "Are ClickShare units available in the UAE?",
      answer: "Yes. We hold ClickShare units in the UAE, which shortens the time between proposal approval and installation.",
    },
    {
      question: "Do you offer pricing for multi-room projects?",
      answer: "Yes. We quote official Barco channel pricing, with volume rates for projects that cover multiple meeting rooms.",
    },
    {
      question: "Which ClickShare model is right for my room?",
      answer:
        "ClickShare Present suits rooms used mainly for in-person presentations. ClickShare Conference suits rooms that run calls from laptops on Teams, Zoom or Webex. ClickShare Bar suits small rooms that need a camera, speakers and microphones in one device. A ClickShare Hub bundle suits rooms standardising on Microsoft Teams. We confirm the right fit during the on-site demo.",
    },
    {
      question: "Can we see ClickShare before we buy?",
      answer:
        "Yes. We bring a working unit to your office and demonstrate it in your meeting room using your own laptops. Hardware is supplied only after you approve the proposal.",
    },
    {
      question: "Do you install ClickShare outside Dubai?",
      answer:
        "Yes. We supply, install and support Barco ClickShare across the UAE, with the same survey, demo and installation process in every location.",
    },
    {
      question: "Do you support ClickShare after installation?",
      answer:
        "Yes, through an optional Annual Maintenance Contract (AMC). It covers firmware updates, user queries and fault resolution, with a 15-minute response on critical issues.",
    },
  ],
};

export const ctaData = {
  tag: "Get started",
  heading: "Book a ClickShare Demo\nin Your Own Meeting Room",
  highlightLast: 5,
  image: `${CDN}/conf1.jpeg`,
  steps: [
    "Tell us how many rooms you have and how they are used.",
    "We bring a working unit and demo it on your laptops.",
    "You get a per-room proposal before anything is supplied.",
  ],
  button: { text: "Book demo", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: DEMO_URL },
};

export const footNote = "Barco and ClickShare are trademarks of Barco NV.";