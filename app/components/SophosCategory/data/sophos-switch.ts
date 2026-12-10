import { contactData } from "@/app/components/common/data";
import { sophosEnquiry } from "@/app/components/SophosProduct/products/sophos-shared";
import type { SophosCategoryData } from "../Index";

// Generated from the Sophos category pages handoff: pages/sophos-switch/index.html
const data: Omit<SophosCategoryData, "enquiry"> = {
  "slug": "sophos-switch",
  "seo": {
    "title": "Sophos Switches in Dubai & UAE | CS Series | GS IT",
    "description": "Sophos CS100, CS200 and CS1000 switches in Dubai and the UAE with PoE and multi-gig ports. Cloud managed in Sophos Fusion and installed by GS IT.",
    "image": "/assets/images/sophos/sophos-switch-hero.webp"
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
      "name": "Sophos Network Switches in Dubai & UAE",
      "url": "https://www.gs-it.ae/sophos-switch",
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Sophos CS101-8",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs101-8"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Sophos CS101-8FP",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs101-8fp"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Sophos CS210-8FP",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs210-8fp"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Sophos CS1010-8FP",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs1010-8fp"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Sophos CS110-24",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs110-24"
          },
          {
            "@type": "ListItem",
            "position": 6,
            "name": "Sophos CS110-24FP",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs110-24fp"
          },
          {
            "@type": "ListItem",
            "position": 7,
            "name": "Sophos CS210-24FP",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs210-24fp"
          },
          {
            "@type": "ListItem",
            "position": 8,
            "name": "Sophos CS110-48",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs110-48"
          },
          {
            "@type": "ListItem",
            "position": 9,
            "name": "Sophos CS110-48P",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs110-48p"
          },
          {
            "@type": "ListItem",
            "position": 10,
            "name": "Sophos CS110-48FP",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs110-48fp"
          },
          {
            "@type": "ListItem",
            "position": 11,
            "name": "Sophos CS210-48FP",
            "url": "https://www.gs-it.ae/store/network-switches/sophos/cs210-48fp"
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
          "name": "Will a Sophos switch work without a subscription?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Each switch keeps working through local web, CLI and SNMP management. Without a Support and Services subscription, Sophos Fusion management becomes read-only and you lose firmware updates, phone support and advanced RMA."
          }
        },
        {
          "@type": "Question",
          "name": "Which Sophos switch can power the AP6 840E?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The AP6 840E needs 802.3bt PoE++. The CS210-8FP and CS1010-8FP both supply 60 W PoE++, and the CS1010-8FP has enough budget for eight PoE++ devices with slightly lower draw, such as the AP6 840E."
          }
        },
        {
          "@type": "Question",
          "name": "Can Sophos switches be stacked?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Sophos Fusion creates virtual stacks that you manage as one group. Switches connect over standard Ethernet, SFP or SFP+ ports, and link aggregation groups add bandwidth and redundancy between them."
          }
        },
        {
          "@type": "Question",
          "name": "Do Sophos switches support 802.1X authentication?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Port-based 802.1X works on all models, with MAC Authentication Bypass in host, port and fallback modes and a guest VLAN for devices that fail authentication. RADIUS integration lets you reuse your existing identity setup."
          }
        },
        {
          "@type": "Question",
          "name": "Which Sophos switches offer multi-gig ports?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The 200 Series adds 2.5 GE ports: eight on the CS210-8FP and CS210-24FP and sixteen on the CS210-48FP. The CS1010-8FP goes further with eight multi-gig ports up to 10 GE, which suits Wi-Fi 6E access points and fast workstations."
          }
        },
        {
          "@type": "Question",
          "name": "How do Sophos switches handle a compromised device?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Through Active Threat Response in Sophos Fusion. When Sophos MDR, XDR, NDR or a supported third-party tool flags a device, its MAC address is pushed to your switches and AP6 access points, which block it from the network automatically."
          }
        },
        {
          "@type": "Question",
          "name": "What warranty covers Sophos switches?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Each switch carries a limited lifetime hardware warranty. Adding the Support and Services subscription brings advanced RMA, firmware updates, cloud management in Sophos Fusion and 24/7 multi-channel support."
          }
        },
        {
          "@type": "Question",
          "name": "Can we run voice and guest traffic on separate VLANs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Each switch supports up to 256 active VLANs from the full 4096 ID range, with dedicated voice and guest VLAN features. PoE models also support LLDP-MED, which helps IP phones pick up the right voice settings automatically."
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
          "name": "Switches",
          "item": "https://www.gs-it.ae/store"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Sophos",
          "item": "https://www.gs-it.ae/sophos-switch"
        }
      ]
    }
  ],
  "hero": {
    "art": "/assets/images/sophos/sophos-switch-hero.webp",
    "artFocus": {
      "ratio": "1851 / 850",
      "x": 0.69,
      "y": 0.502
    },
    "crumbs": [
      {
        "label": "GS IT Store"
      },
      {
        "label": "Switches"
      },
      {
        "label": "Sophos"
      }
    ],
    "tag": "LAN Edge Connectivity",
    "heading": [
      "Sophos Network Switches",
      "in Dubai & UAE"
    ],
    "sub": "Multi-gig ports, PoE++ for Wi-Fi 6E and VLAN segmentation give your access layer speed and control, and GS IT maps each switch and stack to your rooms.",
    "primary": {
      "text": "View Models",
      "href": "#models"
    },
    "secondary": {
      "text": "Request a Quote",
      "href": "#contact"
    },
    "stats": [
      {
        "value": "10 GE",
        "label": "Multi-gig ports on the CS1010-8FP"
      },
      {
        "value": "740 W",
        "label": "Top PoE budget in the range"
      },
      {
        "value": "Lifetime",
        "label": "Limited hardware warranty"
      }
    ]
  },
  "models": {
    "tag": "Hardware Options",
    "heading": "Ports & Power for the Access Layer",
    "highlightLast": 4,
    "subhead": "Size each closet by port count and PoE budget, then mix gigabit and multi-gig models under the same management.",
    "groups": [
      {
        "id": "fam-8-port",
        "label": "8-Port",
        "title": "8-Port",
        "text": "Desktop and compact models for small rooms, plus multi-gig PoE++ units for Wi-Fi 6E.",
        "columns": 4,
        "models": [
          {
            "href": "/store/network-switches/sophos/cs101-8",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs101-8-card.webp",
              "alt": "Sophos CS101-8 front view"
            },
            "title": "Sophos CS101-8",
            "tagline": "Gigabit, no PoE",
            "cap": "1 GE",
            "text": "Compact desktop switch with SFP uplinks for small rooms."
          },
          {
            "href": "/store/network-switches/sophos/cs101-8fp",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs101-8fp-card.webp",
              "alt": "Sophos CS101-8FP front view"
            },
            "title": "Sophos CS101-8FP",
            "tagline": "110 W PoE+",
            "cap": "1 GE",
            "text": "Powers phones, cameras and APs from a wall-mountable unit."
          },
          {
            "href": "/store/network-switches/sophos/cs210-8fp",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs210-8fp-card.webp",
              "alt": "Sophos CS210-8FP front view"
            },
            "title": "Sophos CS210-8FP",
            "tagline": "2.5 GE, 240 W PoE++",
            "cap": "2.5 GE",
            "text": "2.5 GE ports with 60 W PoE++ for Wi-Fi 6E access points."
          },
          {
            "href": "/store/network-switches/sophos/cs1010-8fp",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs1010-8fp-card.webp",
              "alt": "Sophos CS1010-8FP front view"
            },
            "title": "Sophos CS1010-8FP",
            "tagline": "10 GE, 410 W PoE++",
            "cap": "10 GE",
            "text": "Multi-gig 10 GE ports and 410 W for high-power edge devices."
          }
        ]
      },
      {
        "id": "fam-24-port",
        "label": "24-Port",
        "title": "24-Port",
        "text": "Rackmount switches for wired desks and powered devices, with 10 GE SFP+ uplinks.",
        "columns": 3,
        "models": [
          {
            "href": "/store/network-switches/sophos/cs110-24",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs110-24-card.webp",
              "alt": "Sophos CS110-24 front view"
            },
            "title": "Sophos CS110-24",
            "tagline": "Gigabit, no PoE",
            "cap": "1 GE",
            "text": "Rackmount access switch with 10 GE SFP+ uplinks for desks."
          },
          {
            "href": "/store/network-switches/sophos/cs110-24fp",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs110-24fp-card.webp",
              "alt": "Sophos CS110-24FP front view"
            },
            "title": "Sophos CS110-24FP",
            "tagline": "410 W PoE+",
            "cap": "1 GE",
            "text": "PoE+ on all 24 ports for phones, cameras and access points."
          },
          {
            "href": "/store/network-switches/sophos/cs210-24fp",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs210-24fp-card.webp",
              "alt": "Sophos CS210-24FP front view"
            },
            "title": "Sophos CS210-24FP",
            "tagline": "2.5 GE, 410 W PoE+",
            "cap": "2.5 GE",
            "text": "2.5 GE ports for Wi-Fi 6 APs plus gigabit ports for desks."
          }
        ]
      },
      {
        "id": "fam-48-port",
        "label": "48-Port",
        "title": "48-Port",
        "text": "High-density rackmount switches with PoE budgets of up to 740 W for larger floors.",
        "columns": 4,
        "models": [
          {
            "href": "/store/network-switches/sophos/cs110-48",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs110-48-card.webp",
              "alt": "Sophos CS110-48 front view"
            },
            "title": "Sophos CS110-48",
            "tagline": "Gigabit, no PoE",
            "cap": "1 GE",
            "text": "High-density wired access with 10 GE uplinks for big floors."
          },
          {
            "href": "/store/network-switches/sophos/cs110-48p",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs110-48p-card.webp",
              "alt": "Sophos CS110-48P front view"
            },
            "title": "Sophos CS110-48P",
            "tagline": "410 W PoE+",
            "cap": "1 GE",
            "text": "PoE+ across all 48 ports with a 410 W budget for mixed devices."
          },
          {
            "href": "/store/network-switches/sophos/cs110-48fp",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs110-48fp-card.webp",
              "alt": "Sophos CS110-48FP front view"
            },
            "title": "Sophos CS110-48FP",
            "tagline": "740 W PoE+",
            "cap": "1 GE",
            "text": "Powers up to 48 devices at 15.4 W for camera-heavy sites."
          },
          {
            "href": "/store/network-switches/sophos/cs210-48fp",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-cs210-48fp-card.webp",
              "alt": "Sophos CS210-48FP front view"
            },
            "title": "Sophos CS210-48FP",
            "tagline": "2.5 GE, 740 W PoE+",
            "cap": "2.5 GE",
            "text": "Sixteen 2.5 GE ports and 740 W for large Wi-Fi 6 rollouts."
          }
        ]
      }
    ]
  },
  "extra": {
    "tag": "Control Choices",
    "heading": "Ways to Manage Your Switches",
    "highlightLast": 2,
    "subhead": "Pick the interface that suits your team, and move to cloud management whenever you want stacking and automated response.",
    "data": [
      {
        "icon": "<path d=\"M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z\"/>",
        "title": "Sophos Fusion",
        "description": "Cloud management with stacking and Active Threat Response on subscription."
      },
      {
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>",
        "title": "Local Web Interface",
        "description": "Browser access to configure a single switch on site, included in the hardware price."
      },
      {
        "icon": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 9l3 3-3 3M12 15h5\"/>",
        "title": "Command Line",
        "description": "CLI access for admins who prefer text-based configuration, at no extra cost."
      },
      {
        "icon": "<path d=\"M4 20V10M10 20V4M16 20v-8M22 20H2\"/>",
        "title": "SNMP Monitoring",
        "description": "SNMP v1, v2c and v3 support for existing monitoring tools, included with each switch."
      }
    ],
    "columns": 4,
    "hover": true
  },
  "faqHeaderData": {
    "tag": "Switching FAQs",
    "heading": "Before You Buy a Switch",
    "highlightLast": 3,
    "faqData": [
      {
        "question": "Will a Sophos switch work without a subscription?",
        "answer": "Yes. Each switch keeps working through local web, CLI and SNMP management. Without a Support and Services subscription, Sophos Fusion management becomes read-only and you lose firmware updates, phone support and advanced RMA."
      },
      {
        "question": "Which Sophos switch can power the AP6 840E?",
        "answer": "The AP6 840E needs 802.3bt PoE++. The CS210-8FP and CS1010-8FP both supply 60 W PoE++, and the CS1010-8FP has enough budget for eight PoE++ devices with slightly lower draw, such as the AP6 840E."
      },
      {
        "question": "Can Sophos switches be stacked?",
        "answer": "Yes. Sophos Fusion creates virtual stacks that you manage as one group. Switches connect over standard Ethernet, SFP or SFP+ ports, and link aggregation groups add bandwidth and redundancy between them."
      },
      {
        "question": "Do Sophos switches support 802.1X authentication?",
        "answer": "Yes. Port-based 802.1X works on all models, with MAC Authentication Bypass in host, port and fallback modes and a guest VLAN for devices that fail authentication. RADIUS integration lets you reuse your existing identity setup."
      },
      {
        "question": "Which Sophos switches offer multi-gig ports?",
        "answer": "The 200 Series adds 2.5 GE ports: eight on the CS210-8FP and CS210-24FP and sixteen on the CS210-48FP. The CS1010-8FP goes further with eight multi-gig ports up to 10 GE, which suits Wi-Fi 6E access points and fast workstations."
      },
      {
        "question": "How do Sophos switches handle a compromised device?",
        "answer": "Through Active Threat Response in Sophos Fusion. When Sophos MDR, XDR, NDR or a supported third-party tool flags a device, its MAC address is pushed to your switches and AP6 access points, which block it from the network automatically."
      },
      {
        "question": "What warranty covers Sophos switches?",
        "answer": "Each switch carries a limited lifetime hardware warranty. Adding the Support and Services subscription brings advanced RMA, firmware updates, cloud management in Sophos Fusion and 24/7 multi-channel support."
      },
      {
        "question": "Can we run voice and guest traffic on separate VLANs?",
        "answer": "Yes. Each switch supports up to 256 active VLANs from the full 4096 ID range, with dedicated voice and guest VLAN features. PoE models also support LLDP-MED, which helps IP phones pick up the right voice settings automatically."
      }
    ]
  }
};

export const sophosSwitchCategory: SophosCategoryData = {
  ...data,
  enquiry: sophosEnquiry({
  "page": "sophos-switch",
  "product": "Sophos Network Switches",
  "heading": "Spec Your Next\nSwitch Rollout",
  "sub": "Share how many ports and powered devices each room needs, and we will map the right Sophos switches and uplinks for your network.",
  "steps": [
    "Tell us the ports and powered devices each room needs.",
    "We map switch models, uplinks and PoE budgets to your rooms.",
    "You get a proposal with the design, bill of materials, timeline and quote."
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
      "text": "IT AMC in Dubai",
      "href": "/it-amc-dubai"
    },
    {
      "text": "."
    }
  ],
  "art": "/assets/images/sophos/sophos-quote-art-switch.webp",
  "artSolid": true,
  "inline": true,
  "tabs": [
    {
      "value": "new-switches",
      "label": "New switches",
      "title": "Request a Sophos Switch Quote"
    },
    {
      "value": "expand-network",
      "label": "Expand network",
      "title": "Expand Your Switch Network"
    },
    {
      "value": "support-renewal",
      "label": "Support renewal",
      "title": "Renew Switch Support"
    }
  ],
  "fields": [
    {
      "name": "model",
      "label": "Switch model",
      "type": "select",
      "show": [
        "new-switches",
        "expand-network"
      ],
      "full": true,
      "empty": "Not sure, help me choose",
      "options": [
        {
          "label": "CS101-8 (1 GE)",
          "value": "CS101-8"
        },
        {
          "label": "CS101-8FP (1 GE)",
          "value": "CS101-8FP"
        },
        {
          "label": "CS210-8FP (2.5 GE)",
          "value": "CS210-8FP"
        },
        {
          "label": "CS1010-8FP (10 GE)",
          "value": "CS1010-8FP"
        },
        {
          "label": "CS110-24 (1 GE)",
          "value": "CS110-24"
        },
        {
          "label": "CS110-24FP (1 GE)",
          "value": "CS110-24FP"
        },
        {
          "label": "CS210-24FP (2.5 GE)",
          "value": "CS210-24FP"
        },
        {
          "label": "CS110-48 (1 GE)",
          "value": "CS110-48"
        },
        {
          "label": "CS110-48P (1 GE)",
          "value": "CS110-48P"
        },
        {
          "label": "CS110-48FP (1 GE)",
          "value": "CS110-48FP"
        },
        {
          "label": "CS210-48FP (2.5 GE)",
          "value": "CS210-48FP"
        }
      ]
    },
    {
      "name": "ports",
      "label": "Ports per switch",
      "type": "select",
      "show": [
        "new-switches"
      ],
      "options": [
        "8",
        "24",
        "48",
        "Mixed"
      ]
    },
    {
      "name": "qty",
      "label": "Number of switches",
      "type": "number",
      "show": [
        "new-switches"
      ],
      "placeholder": "1"
    },
    {
      "name": "timeline",
      "label": "Timeline",
      "type": "select",
      "show": [
        "new-switches"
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
      "name": "installed",
      "label": "Switches installed today",
      "type": "number",
      "show": [
        "expand-network"
      ],
      "placeholder": "1"
    },
    {
      "name": "add",
      "label": "Switches to add",
      "type": "number",
      "show": [
        "expand-network"
      ],
      "placeholder": "1"
    },
    {
      "name": "poe",
      "label": "PoE needed",
      "type": "select",
      "show": [
        "expand-network"
      ],
      "full": true,
      "empty": "Not sure",
      "options": [
        "No PoE",
        "PoE+",
        "PoE++"
      ]
    },
    {
      "name": "timeline",
      "label": "Timeline",
      "type": "select",
      "show": [
        "expand-network"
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
      "name": "units",
      "label": "Number of switches",
      "type": "number",
      "show": [
        "support-renewal"
      ],
      "placeholder": "1"
    },
    {
      "name": "expiry",
      "label": "Support expiry date",
      "type": "month",
      "show": [
        "support-renewal"
      ]
    },
    {
      "name": "term",
      "label": "Term",
      "type": "select",
      "show": [
        "support-renewal"
      ],
      "full": true,
      "empty": "Not sure yet",
      "options": [
        "1 year",
        "3 years"
      ]
    }
  ],
  "messagePlaceholder": "PoE devices, uplinks, existing firewall, timeline",
  "smallText": "Our team will review your request and reply with next steps."
}),
};
