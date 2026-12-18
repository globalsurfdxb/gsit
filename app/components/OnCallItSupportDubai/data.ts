// Generated word for word from the design handoff (ai-41-ganesh-gsit-managed-it-handoff/pages/on-call-it-support-dubai.html).
import type { ManagedItPage } from "@/app/components/ManagedIt/types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";

const IMG = "/assets/images/on-call-it-support";
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const TITLE = "On-Call & 24/7 IT Support in Dubai | GS IT";
const DESCRIPTION =
  "On-call and 24/7 IT support in Dubai. Pay per request, approve the cost before work starts, and get fixes across devices, network, email and security.";
const HERO_ALT = "GS IT support engineer on a headset call at the Dubai service desk";

// Soft card backgrounds from the handoff, in card order
const G = {
  blue: "linear-gradient(179.92deg, rgba(17, 73, 158, 0.1) 0.07%, rgba(255, 255, 255, 0.1) 109.21%)",
  green: "linear-gradient(179.93deg, rgba(33, 169, 143, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.92%)",
  lime: "linear-gradient(179.93deg, rgba(156, 203, 59, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 116.15%)",
  red: "linear-gradient(179.93deg, rgba(230, 62, 49, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.4%)",
};

export const onCallItSupport: ManagedItPage = {
  slug: "on-call-it-support-dubai",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogTitle: TITLE,
    ogDescription: DESCRIPTION,
    image: `${IMG}/on-call-it-support-dubai-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    twitterTitle: TITLE,
    twitterDescription: DESCRIPTION,
  },
  hero: {
    tag: "On-call IT support",
    heading: "On-Call & 24/7\nIT Support in Dubai",
    highlightLast: 4,
    description:
      "Raise an IT issue any time, day or night, depending on your active contract terms. A GS IT engineer triages it, agrees the scope and cost with you before work starts, then fixes it.",
    buttons: [
      { text: "Raise a request", href: "#get-a-quote", outline: false },
      { text: "See how it works", href: "#how-it-works", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Serving businesses across the UAE" },
      { value: "24/7", desc: "Based on your active contract terms" },
      { value: "Per Request", desc: "Billed per approved request" },
      { value: "Multi-Domain", desc: "IT, network, security, AV and ELV" },
    ],
    image: { src: `${IMG}/on-call-it-support-hero.webp`, alt: HERO_ALT, width: 1800, height: 1308 },
    mobileImage: { src: `${IMG}/on-call-it-support-hero-mobile.webp`, alt: HERO_ALT, width: 900, height: 839 },
  },
  trustedBy: [
    { src: "/assets/images/clients/tiger-group-logo.svg", alt: "Tiger Group logo" },
    { src: "/assets/images/clients/noon-minutes-logo.svg", alt: "noon Minutes logo" },
    { src: "/assets/images/clients/icbc-logo.svg", alt: "ICBC logo" },
    { src: "/assets/images/clients/innovo-logo.svg", alt: "Innovo logo" },
    { src: "/assets/images/clients/al-futtaim-logo.svg", alt: "Al-Futtaim logo" },
  ],
  sections: [
    {
      id: "overview",
      type: "intro",
      overview: {
        tag: "Overview",
        heading: "IT Help on Call.\nBilled per Request.",
        highlightLast: 3,
        paragraphs: [
          {
            text: "Most offices do not need a full-time IT team. They need a qualified engineer the moment something stops working. With GS IT on-call support, you raise a request when a fault appears, approve the scope and cost, and pay only for the issue you raised. Nothing starts without your approval, and every job closes with a written summary of the cause and the fix.",
          },
          {
            text: "Whether your IT lead needs extra hands during a busy week or your office has no IT staff at all, one call reaches engineers who cover devices, servers, networks, email, security and meeting rooms.",
          },
        ],
        images: [
          { src: `${IMG}/after-hours-on-call-engineer.webp`, alt: "GS IT engineer handling an on-call request on a headset after hours", width: 1600, height: 1066 },
          { src: `${IMG}/support-engineer-workstation-call.webp`, alt: "GS IT engineer on a support call at his workstation", width: 900, height: 506 },
        ],
      },
      benefits: {
        head: {
          tag: "",
          heading: "On-Call Technical Support\n& Incident Resolution",
          highlightLast: 3,
          subhead: "You get specialist help without carrying the cost of a full-time team, and you see the price before any work begins.",
          variant: "stack",
        },
        cards: [
          { icon: "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"></path> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"></path>", title: "Pay As You Go", description: "Billed per approved request, with no fixed monthly fee.", gradient: G.blue },
          { icon: "<rect height=\"4\" rx=\"1\" ry=\"1\" width=\"8\" x=\"8\" y=\"2\"></rect> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"></path> <path d=\"m9 14 2 2 4-4\"></path>", title: "Scope Agreed Upfront", description: "Likely cause, approach and cost confirmed before work starts.", gradient: G.green },
          { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", title: "Backup for Your IT Lead", description: "Extra hands during busy weeks, leave or project rollouts.", gradient: G.lime },
          { icon: "<path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z\"></path> <path d=\"M21 16v2a4 4 0 0 1-4 4h-5\"></path>", title: "One Call, Any System", description: "Devices, servers, network, email, security and meeting rooms.", gradient: G.red },
        ],
        outcome: {
          tag: "The Outcome",
          title: "Specialist help, only when you need it",
          description: "You get the engineer, the fix and a written summary, then nothing more to pay until your next request.",
          badges: ["Pay per request", "Cost approved first", "Written summary"],
        },
      },
    },
    {
      id: "common-requests",
      type: "iconGrid",
      head: {
        tag: "Support Scenarios",
        heading: "Common Requests\nWe Handle on Call",
        highlightLast: 4,
        subhead: "When something stops working, our engineers find the cause and get your team back to work. These are the calls we take most often.",
        variant: "stack",
      },
      items: [
        { icon: "<path d=\"M12 20h.01\"></path> <path d=\"M8.5 16.429a5 5 0 0 1 7 0\"></path> <path d=\"M5 12.859a10 10 0 0 1 5.17-2.69\"></path> <path d=\"M19 12.859a10 10 0 0 0-2.007-1.523\"></path> <path d=\"M2 8.82a15 15 0 0 1 4.177-2.643\"></path> <path d=\"M22 8.82a15 15 0 0 0-11.288-3.764\"></path> <path d=\"m2 2 20 20\"></path>", title: "“Our office internet is down”", text: "We check your firewall and router, then work with your ISP until the line is back." },
        { icon: "<path d=\"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16\"></path>", title: "“A laptop is too slow to use”", text: "We connect to the device, clear the fault and restore it before your meeting." },
        { icon: "<path d=\"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9\"></path> <path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"></path> <path d=\"m17 17 4 4\"></path> <path d=\"m21 17-4 4\"></path>", title: "“Staff can’t send or receive email”", text: "We check mail server records and DNS settings to restore mail flow." },
        { icon: "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"></path> <path d=\"m9.5 10.5 5 5\"></path> <path d=\"m14.5 10.5-5 5\"></path>", title: "“The shared drive has disappeared”", text: "We reconnect network paths and NAS permissions to bring shared folders back." },
        { icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path> <path d=\"M12 8v4\"></path> <path d=\"M12 16h.01\"></path>", title: "“We think an account was hacked”", text: "We lock and reset the account, then check for unknown sign-ins and mail rules." },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\"></line> <line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\"></line>", title: "“A new hire starts tomorrow”", text: "We create the profile, mailbox and access, then set up the device." },
        { icon: "<path d=\"M2 3h20\"></path> <path d=\"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3\"></path> <path d=\"m7 21 5-5 5 5\"></path>", title: "“The meeting room screen won’t connect”", text: "We fix display, conferencing and casting issues before your next meeting." },
      ],
      last: {
        title: "Fault Not on This List?",
        text: "Most workplace technology is covered. Ask us and we will confirm before any work starts.",
        href: "#get-a-quote",
      },
    },
    {
      id: "services",
      type: "tagCards",
      head: {
        tag: "Our Solutions",
        heading: "Technical Issues Our\nOn-Call Engineers Resolve",
        highlightLast: 3,
        subhead: "Each request goes to an engineer who works in that area, so the fix starts with the right person.",
      },
      items: [
        { tag: "Devices", title: "Desktop and Laptop Troubleshooting", description: "Crashes, slow performance and hardware faults diagnosed and fixed, with honest repair or replace advice." },
        { tag: "Network", title: "Network and Wi-Fi Fault Resolution", description: "Unstable Wi-Fi, faulty switches and dropped links traced and restored." },
        { tag: "Servers", title: "Server and Storage Recovery", description: "Stopped services and full disks fixed, so shared data is back online." },
        { tag: "Email and cloud", title: "Business Email and Cloud App Support", description: "Lockouts, sync errors and Microsoft 365 issues resolved through account and policy checks." },
        { tag: "Workplace", title: "Printer, Phone and Meeting Room Fixes", description: "Stuck print queues, offline IP phones and meeting room glitches cleared." },
        {
          tag: "Security",
          title: "Firewall and Security Incident Response",
          description: "Suspicious access isolated and blocked VPN paths restored, with escalation to our cybersecurity team. Learn more",
          isDarkTag: true,
          href: "/cyber-security-solutions-dubai",
        },
      ],
      box: {
        title: "How on-call billing works",
        text: "Every request is priced on its own. Before any work starts, you see and approve:",
        checks: [
          "The likely cause and proposed fix",
          "The estimated cost of the request",
          "After-hours or holiday rates, if they apply",
          "Any parts or licences needed",
          "Follow-up steps, approved before they start",
          "One-off admin tasks, priced individually",
          "A written cause and fix summary at close",
        ],
      },
      cta: {
        title: "Not sure your fault is covered?",
        text: "Send us the symptoms and an engineer will confirm the scope and cost before any work starts.",
        button: { text: "Ask an engineer", href: "#get-a-quote" },
      },
    },
    {
      id: "how-it-works",
      type: "steps",
      head: {
        tag: "How It Works",
        heading: "From First Call {{nto Fix}}",
        highlightLast: 2,
        subhead: "Every request follows the same path, so you always know who has it and what happens next.",
        variant: "stackRule",
      },
      items: [
        { title: "Request Logged", text: "Call or email the symptoms and who is affected. The request is logged straight away." },
        { title: "Triage and Priority", text: "An engineer asks focused questions to judge the urgency and likely cause." },
        { title: "Scope and Cost Agreed", text: "You receive the proposed approach and estimated cost to approve before work starts." },
        {
          title: "Fault Resolved",
          text: "The engineer works through a secure, approved remote session until the fault is cleared. If it needs hands-on work, an on-site visit can be arranged.",
        },
        { title: "Tested With Your Users", text: "Affected users confirm everything works before the request is closed." },
        { title: "Cause and Fix Summary", text: "You receive a short note on the cause, the fix and how to stop it recurring." },
      ],
      box: {
        title: "Want Ongoing Care Instead?",
        text: "If faults come up most months, an IT AMC adds monitoring, preventive maintenance and contracted response times.",
        button: { text: "View IT AMC plans", href: "/it-amc-dubai" },
        checks: [
          "Your request history helps size the contract.",
          "Upgrading is optional, at any time.",
          "The same engineers already know your setup.",
          "One partner for IT, AV, ELV and security.",
        ],
      },
    },
    {
      id: "comparison",
      type: "comparison",
      data: {
        header: {
          tag: "The Difference",
          heading: "On-Call Support\nor an IT AMC?",
          highlightLast: 4,
          subhead:
            "Pay-per-request support keeps costs flexible for occasional faults. An AMC gives continuous cover through monitoring and preventive maintenance.",
        },
        columns: ["ASPECT", "GS IT AMC", "On-Call Support"],
        highlight: { title: "On-Call Support", sub: "Pay per request" },
        ariaLabel: "Comparison of GS IT on-call support and IT AMC",
        rows: [
          {
            id: "commitment",
            coverageArea: "Commitment",
            typicalITAMC: { status: "count", text: "Annual agreement, defined scope" },
            gsIt360: { status: "covered", text: "Per request, under your agreed terms" },
          },
          {
            id: "billing",
            coverageArea: "Billing",
            typicalITAMC: { status: "count", text: "Fixed fee for the contract period" },
            gsIt360: { status: "covered", text: "Pay per approved request" },
          },
          {
            id: "cost-approval",
            coverageArea: "Cost approval",
            typicalITAMC: { status: "covered", text: "Agreed once, in the contract" },
            gsIt360: { status: "covered", text: "Quoted and approved per request" },
          },
          {
            id: "after-hours",
            coverageArea: "After-hours help",
            typicalITAMC: { status: "covered", text: "As set in your agreement" },
            gsIt360: { status: "covered", text: "Per your contract terms, at after-hours rates" },
          },
          {
            id: "response",
            coverageArea: "Response commitment",
            typicalITAMC: { status: "covered", text: "Contracted response times" },
            gsIt360: { status: "text", text: "Prioritised by business impact" },
          },
          {
            id: "monitoring",
            coverageArea: "System monitoring",
            typicalITAMC: { status: "covered", text: "Included as agreed" },
            gsIt360: { status: "text", text: "Not included" },
          },
          {
            id: "preventive",
            coverageArea: "Preventive maintenance",
            typicalITAMC: { status: "covered", text: "Scheduled health checks and updates" },
            gsIt360: { status: "text", text: "Not included" },
          },
          {
            id: "best-fit",
            coverageArea: "Best fit",
            typicalITAMC: { status: "count", text: "Businesses that need continuous uptime" },
            gsIt360: { status: "covered", text: "Stable setups with occasional faults" },
          },
        ],
        footers: {
          left: { title: "IT AMC: continuous cover", description: "Best when IT faults affect you most months, or when uptime is critical." },
          right: { title: "On-Call: support when needed", description: "Best for stable setups that need a specialist now and then." },
        },
      },
    },
    {
      id: "who-its-for",
      type: "gradientCards",
      head: {
        tag: "Who It's For",
        heading: "Who Benefits From\nOn-Call IT Support",
        highlightLast: 3,
        subhead: "On-call support suits businesses whose IT runs well most days, but needs an expert fast when it does not.",
        variant: "stack",
      },
      cards: [
        { icon: "<path d=\"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\"></path> <path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"></path> <path d=\"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\"></path> <path d=\"M2 7h20\"></path> <path d=\"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\"></path>", title: "Small Offices Without IT Staff", description: "Call us when a fault goes beyond what your office manager can fix.", gradient: G.blue },
        { icon: "<circle cx=\"18\" cy=\"15\" r=\"3\"></circle> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <path d=\"M10 15H6a4 4 0 0 0-4 4v2\"></path> <path d=\"m21.7 16.4-.9-.3\"></path> <path d=\"m15.2 13.9-.9-.3\"></path> <path d=\"m16.6 18.7.3-.9\"></path> <path d=\"m19.1 12.2.3-.9\"></path> <path d=\"m19.6 18.7-.4-1\"></path> <path d=\"m16.8 12.3-.4-1\"></path> <path d=\"m14.3 16.6 1-.4\"></path> <path d=\"m20.7 13.8 1-.4\"></path>", title: "Companies With a Lone IT Lead", description: "Hand off extra work during leave, busy weeks or project rollouts.", gradient: G.green },
        { icon: "<circle cx=\"8\" cy=\"21\" r=\"1\"></circle> <circle cx=\"19\" cy=\"21\" r=\"1\"></circle> <path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"></path>", title: "Retail and F&B Outlets", description: "Payment terminals and POS networks restored, so checkout keeps moving.", gradient: G.lime },
        { icon: "<path d=\"M11 2v2\"></path> <path d=\"M5 2v2\"></path> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\"></path> <path d=\"M8 15a6 6 0 0 0 12 0v-3\"></path> <circle cx=\"20\" cy=\"10\" r=\"2\"></circle>", title: "Clinics and Medical Practices", description: "Front-desk booking systems restored when patient check-ins stall.", gradient: G.red },
        { icon: "<path d=\"M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z\"></path> <path d=\"M6 18h12\"></path> <path d=\"M6 14h12\"></path> <rect height=\"12\" width=\"12\" x=\"6\" y=\"10\"></rect>", title: "Warehouses and Logistics Sites", description: "Scanner networks and Wi-Fi fixed before the next shift starts.", gradient: G.blue },
        { icon: "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"></path>", title: "Late-Trading Businesses", description: "Hotels and late-opening outlets covered for after-hours faults.", gradient: G.green },
      ],
      cta: {
        kicker: "Not sure?",
        title: "Calling us every week?",
        text: "Frequent faults usually cost less under an IT AMC. Tell us how often IT affects your business and we will recommend the model that fits your workload and budget.",
        button: { text: "Book a consultation", href: "#get-a-quote" },
      },
    },
    {
      id: "before-you-call",
      type: "checklists",
      head: {
        tag: "Before You Call",
        heading: "Information That {{Speeds Up the Fix}}",
        highlightLast: 4,
        subhead: "A few facts at the start help the engineer find the cause faster and start work sooner.",
      },
      fit: {
        business: {
          title: "About the Fault",
          items: [
            { title: "What stopped working", description: "Exact error messages, plus a screenshot or photo if you have one" },
            { title: "Who is affected", description: "One user, one department or the whole office" },
            { title: "Recent changes", description: "Updates, new hardware or settings changed just before the fault" },
          ],
        },
        challenges: {
          title: "About Your Setup",
          type: "check",
          items: [
            { title: "Authorised contact", description: "The person who can approve remote access and admin rights" },
            { title: "Device and warranty details", description: "Serial numbers and any active manufacturer support" },
            { title: "Access details", description: "How the engineer can safely reach the affected system" },
          ],
        },
        note: {
          title: "Business Impact Sets the Priority",
          description:
            "Tell us if sales, patient care or client work has stopped. Faults that halt a whole office are handled ahead of single-user issues, and your engineer confirms the priority on the first call.",
        },
      },
    },
    {
      id: "why-gs-it",
      type: "team",
      head: {
        tag: "Why Choose GS IT",
        heading: "Reliable Support,\nEvery Time You Call",
        highlightLast: 4,
        subhead: "On-call support from 75+ engineers who also design, install and manage IT, AV, ELV and security systems for UAE businesses.",
        variant: "stack",
      },
      teams: [
        { id: "no-fault-passed", title: "No Fault Passed Elsewhere", description: "IT, AV, ELV and security under one team, with no hand-offs", icon: "<path d=\"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z\"></path> <path d=\"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65\"></path> <path d=\"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65\"></path>" },
        { id: "legacy-modern", title: "Legacy and Modern Systems", description: "Older on-premise kit and current cloud platforms alike", icon: "<rect height=\"8\" rx=\"2\" ry=\"2\" width=\"20\" x=\"2\" y=\"2\"></rect> <rect height=\"8\" rx=\"2\" ry=\"2\" width=\"20\" x=\"2\" y=\"14\"></rect> <line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"></line> <line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"></line>" },
        { id: "repair-replace", title: "Honest Repair or Replace Advice", description: "A straight call on which option gives better value", icon: "<path d=\"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\"></path> <path d=\"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\"></path> <path d=\"M7 21h10\"></path> <path d=\"M12 3v18\"></path> <path d=\"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2\"></path>" },
        { id: "history-kept", title: "History Kept for Repeat Calls", description: "Every request recorded, so the next one starts with context", icon: "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"></path> <path d=\"M3 3v5h5\"></path> <path d=\"M12 7v5l4 2\"></path>" },
        { id: "security-intact", title: "Security Kept Intact", description: "Approved sessions only, closed when the work ends", icon: "<rect height=\"11\" rx=\"2\" ry=\"2\" width=\"18\" x=\"3\" y=\"11\"></rect> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></path>" },
        { id: "updates", title: "Updates While Work Runs", description: "Progress updates to your contact, without chasing", icon: "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"></path> <path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"></path> <path d=\"M4 2C2.8 3.7 2 5.7 2 8\"></path> <path d=\"M22 8c0-2.3-.8-4.3-2-6\"></path>" },
      ],
      accreditation: {
        title: "Key accreditation",
        subtitle: "Authorised partner and certified across the platforms we maintain for you.",
      },
    },
    {
      id: "reviews",
      type: "reviews",
      head: { tag: "Client Reviews", heading: `Trusted by\n${portfolioFormatted.clients}+ Dubai Businesses`, highlightLast: 3, subhead: "" },
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Related Services",
        heading: "Need More\nThan On-Call?",
        highlightLast: 2,
        subhead: "Services clients add when they want continuous cover or more hands on site.",
      },
      items: [
        { icon: "<path d=\"M12 12h.01\"></path> <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"></path> <path d=\"M22 13a18.15 18.15 0 0 1-20 0\"></path> <rect height=\"14\" rx=\"2\" width=\"20\" x=\"2\" y=\"6\"></rect>", title: "IT AMC Services", href: "/it-amc-dubai" },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <polyline points=\"16 11 18 13 22 9\"></polyline>", title: "Resident and On-Site Engineers", href: "/resident-onsite-engineers-dubai" },
        { icon: "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"></path>", title: "24/7 IT Monitoring (NOC)", href: "/24-7-it-monitoring-noc-dubai" },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", title: "IT Outsourcing", href: "/it-outsourcing-dubai" },
        { icon: "<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"></path> <circle cx=\"12\" cy=\"12\" r=\"10\"></circle>", title: "IT Consulting", href: "/it-consulting" },
        { icon: "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"></path> <path d=\"M15 18H9\"></path> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"></path> <circle cx=\"17\" cy=\"18\" r=\"2\"></circle> <circle cx=\"7\" cy=\"18\" r=\"2\"></circle>", title: "IT Relocation", href: "/it-relocation" },
        { icon: "<path d=\"M12 17v4\"></path> <path d=\"m15.2 4.9-.9-.4\"></path> <path d=\"m15.2 7.1-.9.4\"></path> <path d=\"m16.9 3.2-.4-.9\"></path> <path d=\"m16.9 8.8-.4.9\"></path> <path d=\"m19.5 2.3-.4.9\"></path> <path d=\"m19.5 9.7-.4-.9\"></path> <path d=\"m21.7 4.5-.9.4\"></path> <path d=\"m21.7 7.5-.9-.4\"></path> <path d=\"M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7\"></path> <path d=\"M8 21h8\"></path> <circle cx=\"18\" cy=\"6\" r=\"3\"></circle>", title: "Managed IT Services", href: "/managed-it-services-dubai" },
        { icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path> <path d=\"m9 12 2 2 4-4\"></path>", title: "Cybersecurity Solutions", href: "/cyber-security-solutions-dubai" },
      ],
    },
    {
      id: "faq",
      type: "faq",
      head: { tag: "FAQs", heading: "Common Questions on On-Call IT Support", highlightLast: 6, subhead: "" },
      items: [
        {
          question: "How quickly does an engineer respond after we raise a request?",
          answer:
            "Engineers review new requests as they arrive and contact you to start diagnosis. Faults that stop a whole office are handled before single-user issues. Response time depends on current request volume and is confirmed on first contact. If you need contracted response times, an IT AMC provides them.",
        },
        {
          question: "Do you offer 24/7 IT support in Dubai?",
          answer:
            "Yes. On-call support is available 24/7, including weekends and UAE public holidays, depending on the terms of your active contract. Work outside business hours is charged at a separate rate, which is shared with you for approval before the engineer starts.",
        },
        {
          question: "How much does on-call IT support cost?",
          answer:
            "Each request is priced on its own, based on the issue, the work needed and when it happens. You receive the proposed approach and estimated cost before work starts, and nothing proceeds without your approval. There is no fixed monthly fee.",
        },
        {
          question: "How is on-call support different from an IT AMC?",
          answer:
            "On-call support is billed one issue at a time, under your agreed contract terms. An IT AMC is an annual contract with a fixed fee, monitoring, preventive maintenance and contracted response times. Businesses with occasional faults usually suit on-call support, while those that rely on continuous uptime suit an AMC.",
        },
        {
          question: "Can you support businesses outside Dubai?",
          answer:
            "Yes. Most on-call requests are handled through secure remote sessions, so location does not limit the service. Businesses in Abu Dhabi, Sharjah and the other emirates raise requests the same way as those in Dubai. Where a fault needs hands-on work, an engineer can also attend on site, based on the requirement.",
        },
        {
          question: "Can you work alongside our existing IT provider or in-house IT person?",
          answer:
            "Yes. We work within your existing environment and configuration, alongside your IT lead or current provider. Every change is documented and shared with you when the work is complete.",
        },
        {
          question: "Can on-call support be converted into an IT AMC later?",
          answer:
            "Yes, at any time, and the move is entirely optional. Your request history helps size the contract accurately, so the AMC reflects the support you actually use.",
        },
        {
          question: "How do you access our systems, and is it secure?",
          answer:
            "Every remote session needs approval from your authorised contact before it starts. Connections are encrypted and closed as soon as the work ends, and no monitoring tools are left running on your systems without your permission.",
        },
        {
          question: "Can we book one-off tasks such as adding users or changing permissions?",
          answer:
            "Yes. Routine admin tasks, such as setting up a new mailbox or updating folder permissions, can be booked as on-call requests. Each task is priced individually once the scope is confirmed.",
        },
        {
          question: "What happens if a fault cannot be fixed in one session?",
          answer:
            "The engineer explains what is still pending and what is needed to finish, such as a replacement part or access from a software provider. Follow-up steps and their cost are shared for your approval before work continues.",
        },
        {
          question: "Can you respond to a ransomware attack or a hacked email account?",
          answer:
            "Yes. Engineers isolate affected machines and lock compromised accounts to contain the incident, then restore access from verified clean backups where they exist. If the incident needs deeper investigation, our cybersecurity team can take it further.",
        },
        {
          question: "What should we have ready when we raise a request?",
          answer:
            "The error message or symptoms, who is affected, any recent changes, and the name of the person who can approve remote access. Device serial numbers and warranty details help with hardware faults.",
        },
      ],
    },
    {
      id: "get-a-quote",
      type: "callback",
      image: `${IMG}/on-call-it-support-cta-background.webp`,
      imageRatio: 0.666,
      tag: "Get Started",
      heading: "Need IT Help Now? Raise a Request.",
      highlightLast: 7,
      text: "Issue reviewed by an engineer · Cost approved before work · After-hours help on request · Written cause and fix summary",
      // button: { text: "Raise a request", href: "#cb-name" }, // Hidden: the form beside this section is the only action
      form: {
        title: "Request a Call Back",
        subtitle: "Tell us what stopped working and who is affected",
        submitText: "Request Call Back",
        fields: [
          { name: "name", label: "Name", type: "text", required: true, autoComplete: "name", half: true },
          { name: "company", label: "Company", type: "text", autoComplete: "organization", half: true },
          { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
          { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
          {
            name: "requirement",
            label: "Requirement Details",
            type: "textarea",
            rows: 3,
            placeholder: "Describe the issue, any error messages and how many users are affected",
          },
        ],
      },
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
      "@id": `${SITE}/on-call-it-support-dubai#webpage`,
      url: `${SITE}/on-call-it-support-dubai`,
      name: "On-Call & 24/7 IT Support in Dubai | GS IT",
      description: "On-call and 24/7 IT support in Dubai. Pay per request, approve the cost before work starts, and get fixes across devices, network, email and security.",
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
        "@id": `${SITE}/on-call-it-support-dubai#service`
      },
      breadcrumb: {
        "@id": `${SITE}/on-call-it-support-dubai#breadcrumb`
      },
      mainEntity: {
        "@id": `${SITE}/on-call-it-support-dubai#service`
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${SITE}/on-call-it-support-dubai#primaryimage`,
        url: `${SITE}/assets/images/on-call-it-support/on-call-it-support-dubai-og.jpg`,
        width: 1200,
        height: 630,
        caption: "GS IT support engineer on a headset call at the Dubai service desk"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/on-call-it-support-dubai#breadcrumb`,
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
          name: "Managed IT Services",
          item: `${SITE}/managed-it-services-dubai`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "On-Call & 24/7 IT Support",
          item: `${SITE}/on-call-it-support-dubai`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/on-call-it-support-dubai#service`,
      name: "On-Call & 24/7 IT Support in Dubai",
      serviceType: [
        "On-call IT support",
        "24/7 IT support",
        "Emergency IT support",
        "Pay-per-request IT support"
      ],
      description: "Pay-per-request IT support in Dubai, available 24/7. GS IT engineers triage each request, agree scope and cost before work starts, and resolve faults across devices, networks, servers, email, security and meeting rooms.",
      url: `${SITE}/on-call-it-support-dubai`,
      image: `${SITE}/assets/images/on-call-it-support/on-call-it-support-dubai-og.jpg`,
      mainEntityOfPage: {
        "@id": `${SITE}/on-call-it-support-dubai#webpage`
      },
      provider: {
        "@id": `${SITE}/#organization`
      },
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
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Resident & On-Site Engineers",
          url: `${SITE}/resident-onsite-engineers-dubai`
        },
        {
          "@type": "Service",
          name: "IT AMC",
          url: `${SITE}/it-amc-dubai`
        },
        {
          "@type": "Service",
          name: "Managed IT Services",
          url: `${SITE}/managed-it-services-dubai`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/on-call-it-support-dubai#faq`,
      isPartOf: {
        "@id": `${SITE}/on-call-it-support-dubai#webpage`
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How quickly does an engineer respond after we raise a request?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Engineers review new requests as they arrive and contact you to start diagnosis. Faults that stop a whole office are handled before single-user issues. Response time depends on current request volume and is confirmed on first contact. If you need contracted response times, an IT AMC provides them."
          }
        },
        {
          "@type": "Question",
          name: "Do you offer 24/7 IT support in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. On-call support is available 24/7, including weekends and UAE public holidays, depending on the terms of your active contract. Work outside business hours is charged at a separate rate, which is shared with you for approval before the engineer starts."
          }
        },
        {
          "@type": "Question",
          name: "How much does on-call IT support cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Each request is priced on its own, based on the issue, the work needed and when it happens. You receive the proposed approach and estimated cost before work starts, and nothing proceeds without your approval. There is no fixed monthly fee."
          }
        },
        {
          "@type": "Question",
          name: "How is on-call support different from an IT AMC?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "On-call support is billed one issue at a time, under your agreed contract terms. An IT AMC is an annual contract with a fixed fee, monitoring, preventive maintenance and contracted response times. Businesses with occasional faults usually suit on-call support, while those that rely on continuous uptime suit an AMC."
          }
        },
        {
          "@type": "Question",
          name: "Can you support businesses outside Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Most on-call requests are handled through secure remote sessions, so location does not limit the service. Businesses in Abu Dhabi, Sharjah and the other emirates raise requests the same way as those in Dubai. Where a fault needs hands-on work, an engineer can also attend on site, based on the requirement."
          }
        },
        {
          "@type": "Question",
          name: "Can you work alongside our existing IT provider or in-house IT person?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We work within your existing environment and configuration, alongside your IT lead or current provider. Every change is documented and shared with you when the work is complete."
          }
        },
        {
          "@type": "Question",
          name: "Can on-call support be converted into an IT AMC later?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, at any time, and the move is entirely optional. Your request history helps size the contract accurately, so the AMC reflects the support you actually use."
          }
        },
        {
          "@type": "Question",
          name: "How do you access our systems, and is it secure?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every remote session needs approval from your authorised contact before it starts. Connections are encrypted and closed as soon as the work ends, and no monitoring tools are left running on your systems without your permission."
          }
        },
        {
          "@type": "Question",
          name: "Can we book one-off tasks such as adding users or changing permissions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Routine admin tasks, such as setting up a new mailbox or updating folder permissions, can be booked as on-call requests. Each task is priced individually once the scope is confirmed."
          }
        },
        {
          "@type": "Question",
          name: "What happens if a fault cannot be fixed in one session?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The engineer explains what is still pending and what is needed to finish, such as a replacement part or access from a software provider. Follow-up steps and their cost are shared for your approval before work continues."
          }
        },
        {
          "@type": "Question",
          name: "Can you respond to a ransomware attack or a hacked email account?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Engineers isolate affected machines and lock compromised accounts to contain the incident, then restore access from verified clean backups where they exist. If the incident needs deeper investigation, our cybersecurity team can take it further."
          }
        },
        {
          "@type": "Question",
          name: "What should we have ready when we raise a request?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The error message or symptoms, who is affected, any recent changes, and the name of the person who can approve remote access. Device serial numbers and warranty details help with hardware faults."
          }
        }
      ]
    }
  ],
};

