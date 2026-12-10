import { contactData } from "@/app/components/common/data";
import { sophosEnquiry } from "@/app/components/SophosProduct/products/sophos-shared";
import type { SophosCategoryData } from "../Index";

// Generated from the Sophos category pages handoff: pages/sophos-email-security/index.html
const data: Omit<SophosCategoryData, "enquiry"> = {
  "slug": "sophos-email-security",
  "seo": {
    "title": "Sophos Email Security in Dubai & UAE | Email Plus | GS IT",
    "description": "Sophos Email, Email Plus and Phish Threat in Dubai and the UAE. AI defense against phishing and BEC for Microsoft 365 and Google Workspace via GS IT.",
    "image": "/assets/images/sophos/sophos-email-hero.webp"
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
      "name": "Sophos Email Security in Dubai & UAE",
      "url": "https://www.gs-it.ae/sophos-email-security",
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Sophos Email",
            "url": "https://www.gs-it.ae/store/email-security/sophos/email"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Sophos Email Plus",
            "url": "https://www.gs-it.ae/store/email-security/sophos/email-plus"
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
          "name": "Does Sophos Email work with Microsoft 365 and Google Workspace?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Sophos Email integrates directly with Microsoft 365 and Google Workspace. With Microsoft 365, administrators can also quarantine suspicious messages before or after delivery from inside Sophos Fusion."
          }
        },
        {
          "@type": "Question",
          "name": "How does Sophos Email Plus differ from Sophos Email?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos Email Plus includes everything in Sophos Email, including Phish Threat, and adds enhanced message handling and the DMARC Manager add-on to help you reach DMARC conformance and protect your domain from spoofing."
          }
        },
        {
          "@type": "Question",
          "name": "Is Sophos Phish Threat included with Sophos Email?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Both Sophos Email and Sophos Email Plus include Sophos Phish Threat, which runs realistic phishing simulations and interactive training, with reports that show who clicked and how awareness improves over time."
          }
        },
        {
          "@type": "Question",
          "name": "Can Sophos Email encrypt sensitive messages?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Data loss prevention and content control policies detect sensitive information and encrypt it automatically. The optional Portal Encryption add-on gives recipients a branded web portal to read and reply securely, even when they have no encryption tools of their own."
          }
        },
        {
          "@type": "Question",
          "name": "Can we add DMARC Manager without moving to Email Plus?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos lists a DMARC Manager add-on for Sophos Email, and Email Plus includes it. DMARC Manager automates report analysis, shows how your domains authenticate and guides you toward DMARC conformance so attackers find it harder to spoof your brand."
          }
        },
        {
          "@type": "Question",
          "name": "Will Sophos work alongside our existing email filter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos Email Monitoring System is designed for that case. It sits next to Microsoft 365, Google Workspace or another email security product, detects threats they miss and feeds email telemetry into Sophos MDR and XDR."
          }
        },
        {
          "@type": "Question",
          "name": "How does Sophos Email connect with Sophos MDR and XDR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Email detections flow into Sophos MDR and XDR, giving analysts the context to contain active threats and remediate quickly. Synchronized Security also links mailbox and endpoint data, which helps spot compromised accounts sooner."
          }
        },
        {
          "@type": "Question",
          "name": "How do analysts rate Sophos Email?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos was named a Visionary in the 2026 Gartner Magic Quadrant for Email Security and a Customers' Choice in 2026 Gartner Peer Insights. KuppingerCole rated Sophos Email an Overall Leader in 2025, and it holds a consistent SPAM+ result in VBSpam testing."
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
          "name": "Email Security",
          "item": "https://www.gs-it.ae/store"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Sophos",
          "item": "https://www.gs-it.ae/sophos-email-security"
        }
      ]
    }
  ],
  "hero": {
    "art": "/assets/images/sophos/sophos-email-hero.webp",
    "artFocus": {
      "ratio": "1851 / 850",
      "x": 0.656,
      "y": 0.428
    },
    "crumbs": [
      {
        "label": "GS IT Store"
      },
      {
        "label": "Email Security"
      },
      {
        "label": "Sophos"
      }
    ],
    "tag": "Inbox & Phishing Defense",
    "heading": [
      "Sophos Email Security",
      "in Dubai & UAE"
    ],
    "sub": "Layered AI reads the tone of each message to stop impersonation and BEC before it lands, while GS IT sets up the policies and phishing training that keep staff alert.",
    "primary": {
      "text": "View Plans",
      "href": "#models"
    },
    "secondary": {
      "text": "Request a Quote",
      "href": "#contact"
    },
    "stats": [
      {
        "value": "Visionary",
        "label": "2026 Gartner Magic Quadrant for Email Security"
      },
      {
        "value": "M365 & Google",
        "label": "Direct integration with both platforms"
      },
      {
        "value": "DMARC",
        "label": "Manager included with Email Plus"
      }
    ]
  },
  "models": {
    "tag": "Licensing Tiers",
    "heading": "Email Protection Plans",
    "highlightLast": 2,
    "subhead": "Choose core inbox protection or step up to brand-spoofing controls, with simulated phishing included in both email plans.",
    "groups": [
      {
        "id": "fam-email",
        "label": "Sophos Email Plans",
        "title": "Sophos Email Plans",
        "text": "Both plans include Phish Threat, and Email Plus adds DMARC Manager with enhanced message handling.",
        "columns": 2,
        "models": [
          {
            "href": "/store/email-security/sophos/email",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-email-card.webp",
              "alt": "Sophos Email product visual"
            },
            "title": "Sophos Email",
            "tagline": "AI phishing & BEC defense",
            "text": "Stops phishing, BEC and spam, and includes Phish Threat training."
          },
          {
            "href": "/store/email-security/sophos/email-plus",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-email-plus-card.webp",
              "alt": "Sophos Email Plus product visual"
            },
            "title": "Sophos Email Plus",
            "tagline": "DMARC Manager included",
            "text": "Sophos Email plus DMARC Manager and enhanced message handling."
          }
        ]
      }
    ]
  },
  "extra": {
    "tag": "Inspection Layers",
    "heading": "What Each Message Passes Through",
    "highlightLast": 2,
    "subhead": "Several independent checks examine each email, which closes the gaps a single filter would leave open.",
    "data": [
      {
        "icon": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>",
        "title": "Sender Authentication",
        "description": "SPF, DKIM and DMARC checks confirm the sender is genuine and the message was not altered on the way."
      },
      {
        "icon": "<circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"M20 20l-4.5-4.5\"/>",
        "title": "Impersonation Analysis",
        "description": "Natural language models study wording, tone and context to catch BEC and account takeover attempts."
      },
      {
        "icon": "<path d=\"M3 7l9-4 9 4-9 4-9-4z\"/><path d=\"M3 7v10l9 4 9-4V7\"/><path d=\"M12 11v10\"/>",
        "title": "Attachment Sandboxing",
        "description": "Static and dynamic analysis opens suspicious files in isolation to reveal zero-day malware."
      },
      {
        "icon": "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>",
        "title": "Time-of-Click Checks",
        "description": "Rewritten links are scanned again when clicked, which defeats URLs weaponized after delivery."
      },
      {
        "icon": "<rect x=\"4\" y=\"4\" width=\"6\" height=\"6\"/><rect x=\"14\" y=\"4\" width=\"6\" height=\"6\"/><rect x=\"4\" y=\"14\" width=\"6\" height=\"6\"/><path d=\"M14 14h2v2M18 18h2v2M14 20h2\"/>",
        "title": "QR & Image Scanning",
        "description": "Malicious links hidden inside QR codes and images are detected along with ordinary links."
      },
      {
        "icon": "<path d=\"M9 14L4 9l5-5\"/><path d=\"M4 9h11a5 5 0 0 1 0 10h-3\"/>",
        "title": "Post-Delivery Clawback",
        "description": "Messages later found to be malicious are pulled back out of inboxes automatically."
      }
    ],
    "hover": true
  },
  "faqHeaderData": {
    "tag": "Email FAQs",
    "heading": "Common Email Security Questions",
    "highlightLast": 2,
    "faqData": [
      {
        "question": "Does Sophos Email work with Microsoft 365 and Google Workspace?",
        "answer": "Yes. Sophos Email integrates directly with Microsoft 365 and Google Workspace. With Microsoft 365, administrators can also quarantine suspicious messages before or after delivery from inside Sophos Fusion."
      },
      {
        "question": "How does Sophos Email Plus differ from Sophos Email?",
        "answer": "Sophos Email Plus includes everything in Sophos Email, including Phish Threat, and adds enhanced message handling and the DMARC Manager add-on to help you reach DMARC conformance and protect your domain from spoofing."
      },
      {
        "question": "Is Sophos Phish Threat included with Sophos Email?",
        "answer": "Yes. Both Sophos Email and Sophos Email Plus include Sophos Phish Threat, which runs realistic phishing simulations and interactive training, with reports that show who clicked and how awareness improves over time."
      },
      {
        "question": "Can Sophos Email encrypt sensitive messages?",
        "answer": "Yes. Data loss prevention and content control policies detect sensitive information and encrypt it automatically. The optional Portal Encryption add-on gives recipients a branded web portal to read and reply securely, even when they have no encryption tools of their own."
      },
      {
        "question": "Can we add DMARC Manager without moving to Email Plus?",
        "answer": "Sophos lists a DMARC Manager add-on for Sophos Email, and Email Plus includes it. DMARC Manager automates report analysis, shows how your domains authenticate and guides you toward DMARC conformance so attackers find it harder to spoof your brand."
      },
      {
        "question": "Will Sophos work alongside our existing email filter?",
        "answer": "Sophos Email Monitoring System is designed for that case. It sits next to Microsoft 365, Google Workspace or another email security product, detects threats they miss and feeds email telemetry into Sophos MDR and XDR."
      },
      {
        "question": "How does Sophos Email connect with Sophos MDR and XDR?",
        "answer": "Email detections flow into Sophos MDR and XDR, giving analysts the context to contain active threats and remediate quickly. Synchronized Security also links mailbox and endpoint data, which helps spot compromised accounts sooner."
      },
      {
        "question": "How do analysts rate Sophos Email?",
        "answer": "Sophos was named a Visionary in the 2026 Gartner Magic Quadrant for Email Security and a Customers' Choice in 2026 Gartner Peer Insights. KuppingerCole rated Sophos Email an Overall Leader in 2025, and it holds a consistent SPAM+ result in VBSpam testing."
      }
    ]
  }
};

export const sophosEmailCategory: SophosCategoryData = {
  ...data,
  enquiry: sophosEnquiry({
  "page": "sophos-email-security",
  "product": "Sophos Email Security",
  "heading": "Secure\nYour Inboxes",
  "sub": "Let us know your mail platform and mailbox count, and we will recommend the Sophos Email tier and set up the policies with you.",
  "steps": [
    "Tell us your mail platform and mailbox count.",
    "We recommend the Sophos Email tier and policy setup.",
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
  "art": "/assets/images/sophos/sophos-quote-art-email.webp",
  "inline": true,
  "tabs": [
    {
      "value": "new-deployment",
      "label": "New deployment",
      "title": "Request a Sophos Email Quote"
    },
    {
      "value": "upgrade-to-email-plus",
      "label": "Upgrade to Email Plus",
      "title": "Upgrade to Email Plus"
    },
    {
      "value": "license-renewal",
      "label": "License renewal",
      "title": "Renew Your Sophos License"
    }
  ],
  "fields": [
    {
      "name": "plan",
      "label": "Plan",
      "type": "select",
      "show": [
        "new-deployment",
        "license-renewal"
      ],
      "full": true,
      "empty": "Not sure yet",
      "options": [
        "Sophos Email",
        "Sophos Email Plus"
      ]
    },
    {
      "name": "platform",
      "label": "Mail platform",
      "type": "select",
      "show": [
        "new-deployment",
        "upgrade-to-email-plus"
      ],
      "options": [
        "Microsoft 365",
        "Google Workspace",
        "Other"
      ]
    },
    {
      "name": "mailboxes",
      "label": "Number of mailboxes",
      "type": "select",
      "show": [
        "new-deployment",
        "upgrade-to-email-plus",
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
      "name": "addons",
      "label": "Portal Encryption add-on",
      "type": "select",
      "show": [
        "upgrade-to-email-plus"
      ],
      "full": true,
      "empty": "Not sure",
      "options": [
        "Yes",
        "No"
      ]
    },
    {
      "name": "timeline",
      "label": "Timeline",
      "type": "select",
      "show": [
        "upgrade-to-email-plus"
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
      "full": true,
      "empty": "Not sure yet",
      "options": [
        "1 year",
        "3 years"
      ]
    }
  ],
  "messagePlaceholder": "Domains, current email filter, compliance needs",
  "smallText": "Our team will review your request and reply with next steps."
}),
};
