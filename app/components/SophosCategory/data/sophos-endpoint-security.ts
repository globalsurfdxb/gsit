import { contactData } from "@/app/components/common/data";
import { sophosEnquiry } from "@/app/components/SophosProduct/products/sophos-shared";
import type { SophosCategoryData } from "../Index";

// Generated from the Sophos category pages handoff: pages/sophos-endpoint-security/index.html
const data: Omit<SophosCategoryData, "enquiry"> = {
  "slug": "sophos-endpoint-security",
  "seo": {
    "title": "Sophos Endpoint Security in Dubai & UAE | EDR, MDR | GS IT",
    "description": "Sophos Endpoint, EDR, XDR, MDR and workload protection in Dubai and the UAE. A 2026 Gartner Leader for endpoint, supplied and set up by GS IT.",
    "image": "/assets/images/sophos/sophos-endpoint-hero.webp"
  },
  "jsonLd": [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "GS IT",
      "url": "https://www.gs-it.ae",
      "telephone": contactData.phone,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Dubai",
        "addressCountry": "AE"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Sophos Endpoint Security in Dubai & UAE",
      "url": "https://www.gs-it.ae/sophos-endpoint-security",
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Sophos Endpoint",
            "url": "https://www.gs-it.ae/store/endpoint-security/sophos/endpoint"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Sophos EDR",
            "url": "https://www.gs-it.ae/store/endpoint-security/sophos/edr"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Sophos XDR",
            "url": "https://www.gs-it.ae/store/endpoint-security/sophos/xdr"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Sophos MDR",
            "url": "https://www.gs-it.ae/store/endpoint-security/sophos/mdr"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Sophos Workload Protection",
            "url": "https://www.gs-it.ae/store/endpoint-security/sophos/workload-protection"
          },
          {
            "@type": "ListItem",
            "position": 6,
            "name": "Sophos Mobile",
            "url": "https://www.gs-it.ae/store/endpoint-security/sophos/mobile"
          },
          {
            "@type": "ListItem",
            "position": 7,
            "name": "Sophos Workspace Protection",
            "url": "https://www.gs-it.ae/store/endpoint-security/sophos/workspace-protection"
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which operating systems does Sophos Endpoint protect?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos Endpoint covers Windows, macOS and Linux with one lightweight agent. Servers and cloud workloads are protected through Sophos Workload Protection, and phones and tablets through Sophos Mobile, all managed in Sophos Fusion."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between Sophos EDR and Sophos MDR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos EDR gives your own IT or security staff the tools to investigate and respond to threats. Sophos MDR is a 24/7 service where Sophos analysts and AI handle detection and response on your behalf, which suits teams without round-the-clock cover."
          }
        },
        {
          "@type": "Question",
          "name": "Can Sophos Endpoint reverse ransomware encryption?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. CryptoGuard watches file contents for malicious encryption, blocks the process responsible and automatically restores the affected files. Master Boot Record protection also guards against ransomware that tries to leave machines unbootable."
          }
        },
        {
          "@type": "Question",
          "name": "Can contractors reach our apps without full network access?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos Workspace Protection combines ZTNA and Protected Browser to give contractors and BYOD users access to specific private or SaaS apps by policy, with device posture checks and no exposure of the wider network."
          }
        },
        {
          "@type": "Question",
          "name": "Can Sophos Endpoint control staff use of generative AI tools?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Sophos Endpoint shows which AI tools employees are using and lets administrators control access to generative AI services. This gives security teams visibility over adoption and the ability to block unsanctioned tools while allowing approved ones."
          }
        },
        {
          "@type": "Question",
          "name": "Which cloud platforms does Sophos Workload Protection cover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos Workload Protection covers AWS, Azure, Google Cloud and Oracle Cloud Infrastructure, along with on-premises Windows and Linux servers. Host, container and cloud service telemetry flows into the same Sophos XDR workflow as your endpoint, network and identity signals."
          }
        },
        {
          "@type": "Question",
          "name": "Does Sophos Mobile work on personally owned phones?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Sophos Mobile applies controls suited to corporate-owned and personal devices, keeping business data separate from personal information. Its mobile threat defense also protects users from phishing, malicious apps, unsafe websites and risky Wi-Fi networks."
          }
        },
        {
          "@type": "Question",
          "name": "How quickly does Sophos MDR act on a threat?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos reports 89 seconds between alert and automated response, and 52% of MDR cases are resolved end to end by AI. Analysts stay accountable for the outcome and handle anything that needs human judgment, around the clock."
          }
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "GS IT Store",
          "item": "https://www.gs-it.ae/store"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Endpoint Security",
          "item": "https://www.gs-it.ae/store"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Sophos",
          "item": "https://www.gs-it.ae/sophos-endpoint-security"
        }
      ]
    }
  ],
  "hero": {
    "art": "/assets/images/sophos/sophos-endpoint-hero.webp",
    "artFocus": {
      "ratio": "1851 / 850",
      "x": 0.704,
      "y": 0.424
    },
    "crumbs": [
      {
        "label": "GS IT Store"
      },
      {
        "label": "Endpoint Security"
      },
      {
        "label": "Sophos"
      }
    ],
    "tag": "Device & Workload Defense",
    "heading": [
      "Sophos Endpoint Security",
      "in Dubai & UAE"
    ],
    "sub": "With GS IT, Sophos blocks ransomware and exploits by default on your devices, while detection, managed response and workspace controls cover attacks that slip through.",
    "primary": {
      "text": "View Products",
      "href": "#models"
    },
    "secondary": {
      "text": "Request a Quote",
      "href": "#contact"
    },
    "stats": [
      {
        "value": "Leader",
        "label": "2026 Gartner Magic Quadrant for Endpoint Protection"
      },
      {
        "value": "89 sec",
        "label": "Sophos MDR alert to automated response"
      },
      {
        "value": "Win · Mac · Linux",
        "label": "Covered by one lightweight agent"
      }
    ]
  },
  "models": {
    "tag": "Solution Range",
    "heading": "Layers of Device Protection",
    "highlightLast": 1,
    "subhead": "Start with prevention on laptops and servers, then add detection or a managed SOC as your team capacity and risk profile change.",
    "groups": [
      {
        "id": "fam-endpoint-response",
        "label": "Endpoint & Response",
        "title": "Endpoint & Response",
        "text": "Protection and detection layers for laptops and desktops, through to a fully managed 24/7 service.",
        "columns": 4,
        "models": [
          {
            "href": "/store/endpoint-security/sophos/endpoint",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-endpoint-card.webp",
              "alt": "Sophos Endpoint product visual"
            },
            "title": "Sophos Endpoint",
            "tagline": "Anti-ransomware rollback",
            "text": "Blocks exploits and ransomware with automatic file rollback."
          },
          {
            "href": "/store/endpoint-security/sophos/edr",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-edr-card.webp",
              "alt": "Sophos EDR product visual"
            },
            "title": "Sophos EDR",
            "tagline": "Threat investigation",
            "text": "Tools that help IT teams investigate evasive, human-led attacks."
          },
          {
            "href": "/store/endpoint-security/sophos/xdr",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-xdr-card.webp",
              "alt": "Sophos XDR product visual"
            },
            "title": "Sophos XDR",
            "tagline": "Next-gen SIEM",
            "text": "Brings firewall, email, cloud and identity data into one view."
          },
          {
            "href": "/store/endpoint-security/sophos/mdr",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-mdr-card.webp",
              "alt": "Sophos MDR product visual"
            },
            "title": "Sophos MDR",
            "tagline": "24/7 managed SOC",
            "text": "Sophos analysts and AI respond to threats around the clock."
          }
        ]
      },
      {
        "id": "fam-servers-mobile-workspace",
        "label": "Servers, Mobile & Workspace",
        "title": "Servers, Mobile & Workspace",
        "text": "Coverage for cloud workloads, phones and tablets, and staff working on unmanaged devices.",
        "columns": 3,
        "models": [
          {
            "href": "/store/endpoint-security/sophos/workload-protection",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-workload-protection-card.webp",
              "alt": "Sophos Workload Protection product visual"
            },
            "title": "Sophos Workload Protection",
            "tagline": "Servers & containers",
            "text": "Protects Windows and Linux servers and containers in the cloud."
          },
          {
            "href": "/store/endpoint-security/sophos/mobile",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-mobile-card.webp",
              "alt": "Sophos Mobile product visual"
            },
            "title": "Sophos Mobile",
            "tagline": "MDM & threat defense",
            "text": "Manages phones and tablets and blocks phishing and risky apps."
          },
          {
            "href": "/store/endpoint-security/sophos/workspace-protection",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-workspace-protection-card.webp",
              "alt": "Sophos Workspace Protection product visual"
            },
            "title": "Sophos Workspace Protection",
            "tagline": "Browser, ZTNA & DNS",
            "text": "Secure app access and web filtering for hybrid staff and BYOD."
          }
        ]
      }
    ]
  },
  "extra": {
    "tag": "Protection Stages",
    "heading": "How an Attack Gets Stopped",
    "highlightLast": 2,
    "subhead": "Sophos Endpoint layers its defenses, so an attacker who gets past one control still runs into the next.",
    "data": [
      {
        "icon": "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
        "label": "Stage 1",
        "title": "Exploit Blocked",
        "description": "Over 60 default mitigations stop the techniques that exploits depend on."
      },
      {
        "icon": "<path d=\"M13 3L5 14h6l-1 7 8-11h-6l1-7z\"/>",
        "label": "Stage 2",
        "title": "Attacker Disrupted",
        "description": "Adaptive Attack Protection tightens settings once hands-on attacks appear."
      },
      {
        "icon": "<path d=\"M9 14L4 9l5-5\"/><path d=\"M4 9h11a5 5 0 0 1 0 10h-3\"/>",
        "label": "Stage 3",
        "title": "Files Restored",
        "description": "CryptoGuard halts malicious encryption and rolls affected files back."
      },
      {
        "icon": "<path d=\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>",
        "label": "Stage 4",
        "title": "Admins Alerted",
        "description": "A Critical Attack Warning flags activity spreading across several devices."
      }
    ],
    "columns": 4,
    "hover": true
  },
  "faqHeaderData": {
    "tag": "Endpoint FAQs",
    "heading": "What Buyers Usually Ask",
    "highlightLast": 2,
    "faqData": [
      {
        "question": "Which operating systems does Sophos Endpoint protect?",
        "answer": "Sophos Endpoint covers Windows, macOS and Linux with one lightweight agent. Servers and cloud workloads are protected through Sophos Workload Protection, and phones and tablets through Sophos Mobile, all managed in Sophos Fusion."
      },
      {
        "question": "What is the difference between Sophos EDR and Sophos MDR?",
        "answer": "Sophos EDR gives your own IT or security staff the tools to investigate and respond to threats. Sophos MDR is a 24/7 service where Sophos analysts and AI handle detection and response on your behalf, which suits teams without round-the-clock cover."
      },
      {
        "question": "Can Sophos Endpoint reverse ransomware encryption?",
        "answer": "Yes. CryptoGuard watches file contents for malicious encryption, blocks the process responsible and automatically restores the affected files. Master Boot Record protection also guards against ransomware that tries to leave machines unbootable."
      },
      {
        "question": "Can contractors reach our apps without full network access?",
        "answer": "Sophos Workspace Protection combines ZTNA and Protected Browser to give contractors and BYOD users access to specific private or SaaS apps by policy, with device posture checks and no exposure of the wider network."
      },
      {
        "question": "Can Sophos Endpoint control staff use of generative AI tools?",
        "answer": "Yes. Sophos Endpoint shows which AI tools employees are using and lets administrators control access to generative AI services. This gives security teams visibility over adoption and the ability to block unsanctioned tools while allowing approved ones."
      },
      {
        "question": "Which cloud platforms does Sophos Workload Protection cover?",
        "answer": "Sophos Workload Protection covers AWS, Azure, Google Cloud and Oracle Cloud Infrastructure, along with on-premises Windows and Linux servers. Host, container and cloud service telemetry flows into the same Sophos XDR workflow as your endpoint, network and identity signals."
      },
      {
        "question": "Does Sophos Mobile work on personally owned phones?",
        "answer": "Yes. Sophos Mobile applies controls suited to corporate-owned and personal devices, keeping business data separate from personal information. Its mobile threat defense also protects users from phishing, malicious apps, unsafe websites and risky Wi-Fi networks."
      },
      {
        "question": "How quickly does Sophos MDR act on a threat?",
        "answer": "Sophos reports 89 seconds between alert and automated response, and 52% of MDR cases are resolved end to end by AI. Analysts stay accountable for the outcome and handle anything that needs human judgment, around the clock."
      }
    ]
  }
};

export const sophosEndpointCategory: SophosCategoryData = {
  ...data,
  enquiry: sophosEnquiry({
  "page": "sophos-endpoint-security",
  "product": "Sophos Endpoint Security",
  "heading": "Protect Laptops,\nServers & Mobiles",
  "sub": "Share your device count and the platforms you run, and our team will suggest the Sophos protection tier that fits your staff and risk level.",
  "steps": [
    "Tell us how many laptops, servers and mobiles you run.",
    "We match the protection tier to your team and risk level.",
    "You get a proposal with the rollout plan, timeline and quote."
  ],
  "links": [
    {
      "text": "Part of our range as a "
    },
    {
      "text": "Sophos Gold Partner in Dubai",
      "href": "/sophos-partner-dubai"
    },
    {
      "text": ". See also our "
    },
    {
      "text": "cyber security services in Dubai",
      "href": "/cyber-security"
    },
    {
      "text": "."
    }
  ],
  "art": "/assets/images/sophos/sophos-quote-art-endpoint.webp",
  "inline": true,
  "tabs": [
    {
      "value": "new-deployment",
      "label": "New deployment",
      "title": "Request an Endpoint Security Quote"
    },
    {
      "value": "add-edr-xdr-or-mdr",
      "label": "Add EDR, XDR or MDR",
      "title": "Add Detection & Response"
    },
    {
      "value": "license-renewal",
      "label": "License renewal",
      "title": "Renew Your Sophos License"
    },
    {
      "value": "move-from-another-vendor",
      "label": "Move from another vendor",
      "title": "Plan Your Move to Sophos"
    }
  ],
  "fields": [
    {
      "name": "product",
      "label": "Product",
      "type": "select",
      "show": [
        "new-deployment"
      ],
      "full": true,
      "empty": "Not sure yet",
      "options": [
        "Sophos Endpoint",
        "Sophos EDR",
        "Sophos XDR",
        "Sophos MDR",
        "Sophos Workload Protection",
        "Sophos Mobile",
        "Sophos Workspace Protection"
      ]
    },
    {
      "name": "devices",
      "label": "Number of devices",
      "type": "select",
      "show": [
        "new-deployment"
      ],
      "options": [
        "Up to 25",
        "26 to 100",
        "101 to 500",
        "501 to 2,000",
        "Over 2,000"
      ]
    },
    {
      "name": "managed",
      "label": "Who will run it?",
      "type": "select",
      "show": [
        "new-deployment"
      ],
      "empty": "Not sure",
      "options": [
        "Our IT team",
        "Sophos MDR"
      ]
    },
    {
      "name": "timeline",
      "label": "Timeline",
      "type": "select",
      "show": [
        "new-deployment"
      ],
      "full": true,
      "empty": "Not sure yet",
      "options": [
        "Within a month",
        "In 1 to 3 months",
        "Later this year"
      ]
    },
    {
      "name": "current",
      "label": "Sophos product in use",
      "type": "select",
      "show": [
        "add-edr-xdr-or-mdr"
      ],
      "options": [
        "Sophos Endpoint",
        "Sophos EDR",
        "Sophos XDR"
      ]
    },
    {
      "name": "target",
      "label": "Move to",
      "type": "select",
      "show": [
        "add-edr-xdr-or-mdr"
      ],
      "empty": "Not sure yet",
      "options": [
        "Sophos EDR",
        "Sophos XDR",
        "Sophos MDR",
        "Sophos MDR Plus"
      ]
    },
    {
      "name": "devices",
      "label": "Number of devices",
      "type": "select",
      "show": [
        "add-edr-xdr-or-mdr"
      ],
      "options": [
        "Up to 25",
        "26 to 100",
        "101 to 500",
        "501 to 2,000",
        "Over 2,000"
      ]
    },
    {
      "name": "timeline",
      "label": "Timeline",
      "type": "select",
      "show": [
        "add-edr-xdr-or-mdr"
      ],
      "empty": "Not sure yet",
      "options": [
        "Within a month",
        "In 1 to 3 months",
        "Later this year"
      ]
    },
    {
      "name": "product",
      "label": "Product",
      "type": "select",
      "show": [
        "license-renewal"
      ],
      "empty": "Not sure yet",
      "options": [
        "Sophos Endpoint",
        "Sophos EDR",
        "Sophos XDR",
        "Sophos MDR",
        "Sophos Workload Protection",
        "Sophos Mobile",
        "Sophos Workspace Protection"
      ]
    },
    {
      "name": "devices",
      "label": "Number of devices",
      "type": "select",
      "show": [
        "license-renewal"
      ],
      "options": [
        "Up to 25",
        "26 to 100",
        "101 to 500",
        "501 to 2,000",
        "Over 2,000"
      ]
    },
    {
      "name": "expiry",
      "label": "License expiry date",
      "type": "month",
      "show": [
        "license-renewal"
      ]
    },
    {
      "name": "term",
      "label": "Term",
      "type": "select",
      "show": [
        "license-renewal"
      ],
      "empty": "Not sure yet",
      "options": [
        "1 year",
        "3 years"
      ]
    },
    {
      "name": "vendor",
      "label": "Antivirus or EDR in use",
      "type": "text",
      "show": [
        "move-from-another-vendor"
      ],
      "placeholder": "e.g. the product you use today"
    },
    {
      "name": "product",
      "label": "Product",
      "type": "select",
      "show": [
        "move-from-another-vendor"
      ],
      "empty": "Not sure yet",
      "options": [
        "Sophos Endpoint",
        "Sophos EDR",
        "Sophos XDR",
        "Sophos MDR",
        "Sophos Workload Protection",
        "Sophos Mobile",
        "Sophos Workspace Protection"
      ]
    },
    {
      "name": "devices",
      "label": "Number of devices",
      "type": "select",
      "show": [
        "move-from-another-vendor"
      ],
      "options": [
        "Up to 25",
        "26 to 100",
        "101 to 500",
        "501 to 2,000",
        "Over 2,000"
      ]
    },
    {
      "name": "timeline",
      "label": "Timeline",
      "type": "select",
      "show": [
        "move-from-another-vendor"
      ],
      "empty": "Not sure yet",
      "options": [
        "Within a month",
        "In 1 to 3 months",
        "Later this year"
      ]
    }
  ],
  "messagePlaceholder": "Operating systems, servers, cloud platforms, current antivirus",
  "smallText": "Our team will review your request and reply with next steps."
}),
};
