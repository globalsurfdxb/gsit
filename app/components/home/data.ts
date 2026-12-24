import { portfolioData, contactData } from "../common/data";
export const bannerData = {
  tag: "END-TO-END IT PROVIDER DUBAI, UAE · SINCE 2013",
  heading: "One Partner.\nEvery Layer of Your IT.",
  highlightLast: 5,
  description:
    "From enterprise AV and SIRA-approved ELV to cybersecurity and managed IT, our specialist companies work together to deliver complex, multi-system projects at scale.",
  backgroundImage: "/assets/images/home/banner1.jpeg",
  backgroundImageAlt:
    "IT professional working on technology solutions for a business",
  mobbanner: "/assets/images/home/home-mobile-banner.jpg",
  buttons: [
   
    {
      text: "Talk to an <uppercase>IT</uppercase> Consultant",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "/",
    }, 
    {
      text: "View Our <uppercase>IT</uppercase> Solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      hoverScroll: true,
      bgButton: "bg-white",
      dark: false,
      href: "#whatwedo",
    },
  ],
};

 
 
export const ImpactStatsData = {
  tag: "Outcome",
  heading: "The Impact We Deliver",
  highlightLast: 2,
  subhead:
    "Bid Farewell To Slow Ticket Queues Or Audit Panic. Enjoy Total Operational Certainty.",
  stats: [
    {
      stat: "10 min",
      title: "Critical response",
      description: "Remote response for clients on a GS IT AMC",
    },
    {
      stat: "24/7",
      title: "Security monitoring",
      description: "Included in managed service plans",
    },
    {
      stat: "98%",
      title: "Client retention",
      description: "Clients who stay with us year after year",
    },
    {
      stat: `${portfolioData.google_score}/5`,
      title: "Google rating",
      description: "From verified client reviews",
    },
  ],
};
export const whatGsitData = {
  tag: "What we do",
  heading: "Complete Technology \n Support for Your Business ",
  highlightLast: 4,
  subhead:
    "Everything required to run, secure, and scale your IT environment. ",
  items: [
    {
      icon: "Computer",
      title: "AV Solutions",
      link: "/audio-video-solutions",
      description:
        "We design smart meeting rooms and hybrid workspaces that make collaboration effortless for your team.",
    },
    {
      icon: "ShieldCheck",
      title: "Cyber Security",
      link: "/cyber-security-solutions-dubai",
      description:
        "Our next-gen firewalls and 24/7 SOC monitoring stop threats before they ever affect your business.",
    },
    {
      icon: "Cpu",
      title: "IT Services",
      link: "/it-services-dubai",
      description:
        "Think of us as your dedicated, 24/7 tech team, handling daily user tickets and system upkeep proactively.",
    },
    {
      icon: "Cloudy",
      title: "Cloud & AI",
      link: "/cloud-and-ai-solutions",
      description:
        "Scalable, secure cloud deployed and managed by certified engineers so your team can work from anywhere.",
    },

    {
      icon: "GlobeLock",
      title: "ELV & Physical Security",
      link: "/elv-company-in-dubai",
      description:
        "Every door, camera, and access point secured to Dubai compliance standards and giving you unified control.",
    },
    {
      icon: "Globe",
      title: "IT Infrastructure",
      link: "/it-infrastructure",
      description:
        "The network, servers and communications your business runs on, designed, installed and supported as one.",
    },
  ],
};

 
export const ClienteleData = {
  tag: " clients",
  heading: "Trusted by Organizations \n Across the UAE  ",
  highlightLast: 3,
  subhead:"Our clients include organisations in government, real estate and development, automotive, luxury hospitality And many more."
};
export const logosData = [
  { src: "/assets/images/home/org/org1.svg", alt: "Emaar" },
  { src: "/assets/images/home/org/org2.svg", alt: "Dubai Municipality" },
  { src: "/assets/images/home/org/org3.svg", alt: "Swiss International Hotels & Resorts" },
  { src: "/assets/images/home/org/org4.svg", alt: "Sobha Construction" },
  { src: "/assets/images/home/org/org5.svg", alt: "Sofitel Luxury Hotels" },
  { src: "/assets/images/home/org/org6.svg", alt: "Dubai Health Authority" },
  { src: "/assets/images/home/org/org7.svg", alt: "ASGC" },
  { src: "/assets/images/home/org/org8.svg", alt: "Al Ghurair" },
  { src: "/assets/images/home/org/org9.svg", alt: "Bahara" },
  { src: "/assets/images/home/org/org10.svg", alt: "Doha Bank" },
  { src: "/assets/images/home/org/org11.svg", alt: "Mercedes-Benz" },
  { src: "/assets/images/home/org/org12.svg", alt: "Rolls-Royce" },
  { src: "/assets/images/home/org/org13.svg", alt: "Odoo" },
  { src: "/assets/images/home/org/org14.svg", alt: "Dubai Integrated Economic Zones" },
  { src: "/assets/images/home/org/org15.svg", alt: "Dubai Holding" },
  { src: "/assets/images/home/org/org16.svg", alt: "Nakheel" },
  { src: "/assets/images/home/org/org17.svg", alt: "Thumbay" },
  { src: "/assets/images/home/org/org18.svg", alt: "Tiger Group" },
  { src: "/assets/images/home/org/org19.svg", alt: "Pullman Hotels and Resorts" },
  { src: "/assets/images/home/org/org20.svg", alt: "American School" },
  { src: "/assets/images/home/org/org21.svg", alt: "Bulgari Hotels & Resorts" },
  { src: "/assets/images/home/org/org22.svg", alt: "Ras Al Khaimah Municipality" },
  { src: "/assets/images/home/org/org23.svg", alt: "Meydan Free Zone" },
  { src: "/assets/images/home/org/org24.svg", alt: "MultiBank Group" },
  { src: "/assets/images/home/org/org25.svg", alt: "Lamprell" },
  { src: "/assets/images/home/org/org26.svg", alt: "Dubai Petroleum" },
  { src: "/assets/images/home/org/org27.svg", alt: "Dubai Municipality" },
  { src: "/assets/images/home/org/org28.svg", alt: "INB" },
  { src: "/assets/images/home/org/org29.svg", alt: "Seara" },
];

export const partnersHeaderData = {
  tag: "tech partners",
  heading: "Powered by Global \nTech Leaders ",
  highlightLast: 2,
};

export const ClienteleHeaderData = {
  tag: "clientele",
  heading: "Trusted by Organizations \n Across the UAE",
  highlightLast: 3,
};

export const testimonialsHeader = {
  tag: "TESTIMONIALS",
  heading: "Inspiring People Trust Us.",
  highlightLast: 2,
};

export const KnowledgeData = {
  tag: "KNOWLEDGE & INSIGHTS",
  heading: "Technology Insights, Grounded in Practice",
  highlightLast: 3,
  subhead:
    "Our perspectives on the latest technology challenges faced by UAE businesses. ",
  items: [
    {
      image: "/assets/images/home/blog1.jpg",
      category: "INDUSTRY UPDATES",
      date: "21-01-2025",
      title:
        "The 'Hidden' Benefits of Local IT Support in Dubai: Beyond Technical Fixes..",
      href: "#",
    },
    {
      image: "/assets/images/home/blog3.jpg",
      category: "INDUSTRY UPDATES",
      date: "21-01-2025",
      title:
        "The 'Hidden' Benefits of Local IT Support in Dubai: Beyond Technical Fixes..",
      href: "#",
    },
    {
      image: "/assets/images/home/blog2.jpg",
      category: "INDUSTRY UPDATES",
      date: "21-01-2025",
      title:
        "The 'Hidden' Benefits of Local IT Support in Dubai: Beyond Technical Fixes..",
      href: "#",
    },
  ],
};
export const ctaData = {
  tag: "Contact",
  heading: "Tell us what \nyou're working on",
  highlightLast: 7,
  text: "Share what you know so far, even if the scope isn't defined yet.",
  steps: [
    "Send the form. A few lines about your sites or systems are enough.",
    "A specialist for the relevant area reviews your enquiry.",
    "We contact you to suggest next steps, such as a call or an assessment.",
  ],
  // Call and email buttons under the steps
  contacts: [
    { text: contactData.phone, href: contactData.phoneHref, icon: "Phone" },
    { text: contactData.email, href: contactData.emailHref, icon: "Mail" },
  ],
  image: "/assets/images/home/cta.jpg",
  form: {
    title: "Send an enquiry",
    sub: "Fields marked * are required.",
    serviceLabel: "Service",
    servicePlaceholder: "Choose an option",
    serviceDefault: "Not sure yet",
    services: [
      "Managed IT",
      "Cloud & AI",
      "Cybersecurity",
      "IT Infrastructure",
      "Audio Visual",
      "ELV & Surveillance",
      "Not sure yet",
    ],
    serviceHelp:
      'Not sure which service you need? Choose "Not sure yet" and a specialist will review your enquiry and suggest next steps.',
    messageLabel: "Message",
    messagePlaceholder: "Sites, systems, timeline or the problem you want to solve",
    submitText: "Contact Us",
    note: "We only use your details to reply to this enquiry.",
    doneText: "Thank you. A GS IT specialist will review your enquiry and contact you shortly.",
  },
};
export const gsitApproachData = {
  tag: "The GS IT Approach",
  heading: "Technical depth.\nHuman accountability.",
  highlightLast: 2,
  subhead:
    "Good technology starts with understanding your business. We bring the right expertise to the table and stay involved beyond installation.",
  button: { text: "Get To Know <uppercase>GS IT</uppercase>", href: "/about-us" },
  items: [
    {
      icon: "MessageSquare",
      title: "Understand before we recommend.",
      description:
        "Your environment, users and priorities shape the solution. We start by asking the right questions.",
    },
    {
      icon: "Network",
      title: "Design for the whole environment.",
      description:
        "Infrastructure, security and workplace systems work best when the connections between them are considered.",
    },
    {
      icon: "Headset",
      title: "Stay accountable after delivery.",
      description:
        "Clear handover, ongoing support and a team you can return to as your needs evolve.",
    },
  ],
  partnersTag: "Technology Partners",
  partners: [ 

    {  src: "/assets/images/home/partners/client01.svg", alt: "Sophos MSP Partner", width: 88, height: 80 }, 
  { src: "/assets/images/home/partners/client2.svg", alt: "Mimecast",width: 88, height: 80  },
  {
    src: "/assets/images/home/partners/microsoft-partner.png",alt: "Gold Microsoft Partner",width: 88, height: 80 },  
  {
    src: "/assets/images/home/partners/client04.svg",alt: "Dell Technologies Partner",width: 88, height: 80
  },
  { src: "/assets/images/home/partners/client5.svg", alt: "CrowdStrike", width: 88, height: 80 },
  { src: "/assets/images/home/partners/client6.svg", alt: "Logitech", width: 88, height: 80 },
  { src: "/assets/images/home/partners/client7.svg", alt: "Yealink", width: 88, height: 80 },
  { src: "/assets/images/home/partners/client8.svg", alt: "Pelco", width: 88, height: 80 },
  {
    src: "/assets/images/home/partners/client009.svg",alt: "Fortinet Engage Partner Specialization: Secure Networking Firewall", width: 88,   height: 80
  },
  { src: "/assets/images/home/partners/client10.svg", alt: "Bose", width: 88, height: 80 },
  { src: "/assets/images/home/partners/client12.svg", alt: "Barco", width: 88, height: 80 },
  {
    src: "/assets/images/home/partners/client013.svg",
    alt: "Hewlett Packard Enterprise",    width: 88,    height: 80
  },
  { src: "/assets/images/home/partners/client14.svg", alt: "Proofpoint", width: 88, height: 80 },
  {
    src: "/assets/images/home/partners/client15.svg",    alt: "Ubiquiti Networks",    width: 88,    height: 80
  },
  {
    src: "/assets/images/home/partners/client016.svg", alt: "Acronis Gold Service Provider",width: 88,height: 80
  },
  {
    src: "/assets/images/home/partners/client017.svg", alt: "Huawei Authorized Enterprise Partner",width: 88,height: 80
  },
  { src: "/assets/images/home/partners/client18.svg", alt: "Hikvision", width: 88, height: 80 },
  { src: "/assets/images/home/partners/client19.svg", alt: "Cisco", width: 88, height: 80 },

  
  ],
};

export const whyOnePartnerData = {
  tag: "Why One Partner",
  heading: "Fewer vendors to manage,\none company accountable",
  highlightLast: 3,
  subhead:
    "Choosing an IT solution provider in Dubai often means approving separate firms for the network, cameras and meeting rooms. With GS IT, one company designs those systems to work together and answers for all of them.",
  cards: [
    {
      icon: "ShieldCheck",
      title: "One point of accountability",
      description:
        "When a fault crosses systems, such as a camera that drops off the network, you report it once. GS IT traces it across the network and the CCTV system.",
      highlight: "Less time spent working out whose system failed.",
    },
    {
      icon: "ClipboardCheck",
      title: "Fewer suppliers to approve",
      description:
        "Your organisation approves one supplier for IT, security and AV work, so supplier onboarding, document checks and contract reviews happen once.",
      highlight: "Less procurement and contract admin.",
    },
    {
      icon: "HandCoins",
      title: "Lower total cost of ownership",
      description:
        "Cabling, network capacity and racks are planned once for IT, CCTV and AV, which avoids duplicate infrastructure and rework later. A combined AMC can then cover IT, AV and CCTV under one maintenance contract.",
      highlight: "Support costs you can plan for each year.",
    },
  ],
  footer: {
    title: "Specialist teams for each discipline",
    description:
      "Network, security, cloud, AV and ELV projects are handled by separate specialist teams, each with its own certifications. GS IT stays accountable for the whole scope.",
  },
  
};

export const quoteFactors = { 
    "tag": "How we work",
    "heading": "How a project runs, \n from assessment to support",
    "highlightLast": 4,
    "subhead": "Each stage ends with a clear output, from the first assessment to a documented handover.",
    "items": [
      {
        "title": "Assess",
        "description": "We review your sites, current systems and requirements, then agree the scope with your team."
      },
      {
        "title": "Design",
        "description": "We design the solution and send a proposal with the design, bill of materials, timeline and quote. Work starts once you approve it."
      }, 
      {
        "title": "Deploy",
        "description": "Specialist teams install, configure and test each system, then hand it over with documentation."
      }, 
      {
        "title": "Support",
        "description": "After handover, we maintain and support the systems under an AMC or managed service plan, if you choose one."
      },  
    ],
    "note": ""
  };
export const faqHeaderData = {
  tag: "FAQ",
  heading: "Questions about working with GS IT",
  highlightLast: 4,
  // Grouped: each question carries its category, shown as a subheading above the first question of the group
  faqData: [
    // Expertise and capabilities
    {
      category: "Expertise and capabilities",
      question: "Can one company really specialise in IT, AV and physical security?",
      answer:
        "Yes. Each service has its own department, staffed by experienced, certified engineers. Our AV team holds AVIXA certifications, including CTS and ANP, and our CCTV installation is SIRA-approved. Cybersecurity, network infrastructure, cloud and managed IT services each have dedicated engineering teams. GS IT manages the overall scope, giving you one point of contact from assessment to ongoing support.",
    },
    {
      category: "Expertise and capabilities",
      question: "How can we assess your technical expertise before engaging you?",
      answer:
        "You can request details of our engineers’ qualifications, relevant certifications, technology partnerships and experience with similar projects. For projects with specific technical or regulatory requirements, we can provide the relevant credentials as part of your evaluation process.",
    },
    {
      category: "Expertise and capabilities",
      question: "Can we engage GS IT for a single service?",
      answer:
        "Yes. Each department delivers projects independently. You can engage us for a firewall upgrade, meeting room installation, structured cabling or Microsoft 365 migration without changing your existing IT provider or support arrangements.",
    },
    {
      category: "Expertise and capabilities",
      question: "How do you manage projects involving multiple technologies?",
      answer:
        "Each department takes responsibility for its area of expertise. For a new office, for example, our network engineers plan connectivity, our AV engineers design the meeting rooms, and our physical security team handles CCTV and access control. GS IT coordinates the design, installation, testing and handover across all systems.",
    },
    {
      category: "Expertise and capabilities",
      question: "Which technology brands do you work with?",
      answer:
        "We work with technology providers including Microsoft, Cisco, Fortinet, Sophos, Dell and Huawei. Our recommendations take into account your existing infrastructure, technical requirements, budget and long-term support needs. Where several options are suitable, we explain the differences in performance, cost and maintenance.",
    },
    {
      category: "Expertise and capabilities",
      question: "Which cloud platforms do you work with?",
      answer:
        "Our cloud department specialises exclusively in Microsoft technologies. We license, migrate, secure and manage Microsoft 365 and Azure environments, and help businesses deploy Microsoft Copilot. We don’t undertake AWS, Google Cloud or Oracle Cloud projects.",
    },
    // Support and accountability
    {
      category: "Support and accountability",
      question: "Who is responsible if a problem involves more than one system?",
      answer:
        "You report the issue to GS IT once. If a CCTV camera goes offline, for example, our physical security and network engineers investigate the camera, cabling, power supply and network connection. We coordinate the investigation across the systems we manage, so you don’t have to determine which team to call.",
    },
    {
      category: "Support and accountability",
      question: "What happens if a critical system fails outside office hours?",
      answer:
        "Remote support is available 24/7, so you can report a fault at any time. Clients on a GS IT AMC receive an initial remote response within 10 minutes for critical issues. Managed service plans include 24/7 security monitoring. On-site attendance and response commitments depend on the terms of your service level agreement (SLA).",
    },
    // Working with your existing IT environment
    {
      category: "Working with your existing IT environment",
      question: "Can you work alongside our internal IT team or existing service providers?",
      answer:
        "Yes. We can provide specialist expertise for a particular project, manage selected systems or take responsibility for day-to-day IT operations. We agree on responsibilities, access permissions and escalation procedures with your team before work begins.",
    },
    {
      category: "Working with your existing IT environment",
      question: "Will we need to replace our existing infrastructure?",
      answer:
        "Only where necessary. We assess your existing equipment, software and licences to determine what can be retained, upgraded or replaced. If we recommend a replacement, we explain why, what it will cost and whether the investment can be phased over time.",
    },
    {
      category: "Working with your existing IT environment",
      question: "How do you minimise disruption during installation or migration?",
      answer:
        "We identify the systems, users and business operations that could be affected and agree on a schedule with your team. Depending on the project, this may include phased implementation, backups, testing, rollback plans and work outside business hours. We discuss any expected downtime with you in advance.",
    },
    {
      category: "Working with your existing IT environment",
      question: "How do you manage the transition from an existing IT provider?",
      answer:
        "We review your infrastructure, documentation, licences, administrative access and current support agreements. We then agree on a transition schedule, coordinate the handover with your outgoing provider and verify critical systems. Any gaps in access, documentation or support coverage are brought to your attention before we take over.",
    },
    // Pricing, contracts and compliance
    {
      category: "Pricing, contracts and compliance",
      question: "How is pricing structured?",
      answer:
        "Project pricing depends on the scope of work and site requirements. Following an assessment, we provide a proposal covering the solution design, bill of materials, implementation timeline and costs. Ongoing support is priced through an annual maintenance contract (AMC) or a managed service plan, based on the systems covered and the agreed service levels.",
    },
    {
      category: "Pricing, contracts and compliance",
      question: "What do your contracts and warranties cover?",
      answer:
        "Your agreement specifies the scope of work, applicable response times, exclusions and warranty terms. Equipment we supply carries the manufacturer’s warranty. Any warranty covering GS IT’s own installation or workmanship is documented in the same agreement.",
    },
    {
      category: "Pricing, contracts and compliance",
      question: "How do you handle security and compliance requirements?",
      answer:
        "We configure systems according to your organisation’s security policies and the regulatory requirements identified for your project. We document the work carried out to support your internal reviews and audits.\nGS IT is a Microsoft Solutions Partner for Security, a Fortinet Authorized Partner and a Sophos Gold Partner. Our CCTV installation is SIRA-approved. Overall responsibility for regulatory compliance remains with your organisation.",
    },
  ],
};
