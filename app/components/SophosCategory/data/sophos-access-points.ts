import { contactData } from "@/app/components/common/data";
import { sophosEnquiry } from "@/app/components/SophosProduct/products/sophos-shared";
import type { SophosCategoryData } from "../Index";

// Generated from the Sophos category pages handoff: pages/sophos-access-points/index.html
const data: Omit<SophosCategoryData, "enquiry"> = {
  "slug": "sophos-access-points",
  "seo": {
    "title": "Sophos Access Points in Dubai & UAE | AP6 Series | GS IT",
    "description": "Sophos AP6 Wi-Fi 6 and 6E access points in Dubai and the UAE, indoor and IP67 outdoor. Cloud-managed in Sophos Fusion, supplied and installed by GS IT.",
    "image": "/assets/images/sophos/sophos-access-points-hero.webp"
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
      "name": "Sophos Wireless Access Points in Dubai & UAE",
      "url": "https://www.gs-it.ae/sophos-access-points",
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Sophos AP6 420",
            "url": "https://www.gs-it.ae/store/wireless-access-points/sophos/ap6-420"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Sophos AP6 420E",
            "url": "https://www.gs-it.ae/store/wireless-access-points/sophos/ap6-420e"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Sophos AP6 840",
            "url": "https://www.gs-it.ae/store/wireless-access-points/sophos/ap6-840"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Sophos AP6 840E",
            "url": "https://www.gs-it.ae/store/wireless-access-points/sophos/ap6-840e"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Sophos AP6 420X",
            "url": "https://www.gs-it.ae/store/wireless-access-points/sophos/ap6-420x"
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
          "name": "Do Sophos AP6 access points need a subscription?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Local management through the web interface comes with each AP6. Cloud management in Sophos Fusion, firmware updates, advanced RMA and 24/7 support need a Support and Services subscription per access point, and Fusion-only features require that subscription to stay active."
          }
        },
        {
          "@type": "Question",
          "name": "Do AP6 access points support 2.5G uplinks?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "All AP6 models except the AP6 420 include at least one 2.5G Ethernet port, and the AP6 840E has two. Pairing them with Sophos 200 Series switches or the CS1010-8FP removes the gigabit bottleneck between the access point and the rest of your network."
          }
        },
        {
          "@type": "Question",
          "name": "What warranty comes with Sophos access points?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AP6 Series access points carry a limited lifetime hardware warranty. Advanced RMA, firmware updates and round-the-clock support come with the per-AP Support and Services subscription."
          }
        },
        {
          "@type": "Question",
          "name": "Can an access point isolate an infected device?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. With Active Threat Response, a detection from Sophos MDR, XDR, NDR or a supported third-party tool sends the device MAC address to AP6 access points and Sophos switches, which cut that device off from the network."
          }
        },
        {
          "@type": "Question",
          "name": "What guest Wi-Fi options do AP6 access points support?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos Wireless offers a customizable captive portal, voucher and social login authentication, a walled garden and client isolation for guests. Staff networks can use RADIUS enterprise authentication, and devices roam between access points as users move around the site."
          }
        },
        {
          "@type": "Question",
          "name": "Do Sophos access points support WPA3?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. All AP6 models support WPA3, which brings a more secure initial key exchange. In WPA3-Enterprise mode it also requires 192-bit cryptographic strength, which suits organizations handling sensitive data."
          }
        },
        {
          "@type": "Question",
          "name": "Are AP6 access points suitable for hospitals and clinics?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "All AP6 models list EN 60601-1-2 compliance under the Medical Equipment Directive. The AP6 420E, 840 and 840E are also plenum-rated to UL2043, which matters when units are mounted in air-handling ceiling spaces."
          }
        },
        {
          "@type": "Question",
          "name": "We run older Sophos APX access points. What happens to them?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sophos has set December 31, 2027 as the end-of-life date for the Wi-Fi 5 APX Series. They remain usable on a supported platform until then, and we can plan a phased move to AP6 models before that date."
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
          "name": "Access Points",
          "item": "https://www.gs-it.ae/store"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Sophos",
          "item": "https://www.gs-it.ae/sophos-access-points"
        }
      ]
    }
  ],
  "hero": {
    "art": "/assets/images/sophos/sophos-access-points-hero.webp",
    "artFocus": {
      "ratio": "1851 / 850",
      "x": 0.72,
      "y": 0.454
    },
    "crumbs": [
      {
        "label": "GS IT Store"
      },
      {
        "label": "Access Points"
      },
      {
        "label": "Sophos"
      }
    ],
    "tag": "Cloud-Managed Wi-Fi 6 & 6E",
    "heading": [
      "Sophos Wireless Access Points",
      "in Dubai & UAE"
    ],
    "sub": "GS IT plans AP6 coverage that brings WPA3, 6 GHz options and 2.5G uplinks to indoor and outdoor sites, with infected devices isolated automatically at the access layer.",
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
        "value": "4x4:4",
        "label": "MIMO on the AP6 840 and 840E"
      },
      {
        "value": "IP67",
        "label": "Outdoor rating on the AP6 420X"
      },
      {
        "value": "Lifetime",
        "label": "Limited hardware warranty"
      }
    ]
  },
  "models": {
    "tag": "Model Range",
    "heading": "Indoor & Outdoor Coverage",
    "highlightLast": 1,
    "subhead": "Match radio count and spatial streams to how crowded each area gets, and run staff and guest networks from one cloud console.",
    "groups": [
      {
        "id": "fam-indoor",
        "label": "Indoor",
        "title": "Indoor",
        "text": "Ceiling, wall or desk mounted Wi-Fi 6 and 6E models for offices, classrooms and lobbies.",
        "columns": 4,
        "models": [
          {
            "href": "/store/wireless-access-points/sophos/ap6-420",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-ap6-420e-card.webp",
              "alt": "Sophos AP6 420 front view"
            },
            "title": "Sophos AP6 420",
            "tagline": "Wi-Fi 6, 2x2:2",
            "text": "Compact dual-radio Wi-Fi 6 for small offices, powered by PoE+."
          },
          {
            "href": "/store/wireless-access-points/sophos/ap6-420e",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-ap6-420e-card.webp",
              "alt": "Sophos AP6 420E front view"
            },
            "title": "Sophos AP6 420E",
            "tagline": "Wi-Fi 6E tri-radio",
            "text": "Adds 6 GHz and a 2.5G port for newer laptops and phones."
          },
          {
            "href": "/store/wireless-access-points/sophos/ap6-840",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-ap6-840-card.webp",
              "alt": "Sophos AP6 840 front view"
            },
            "title": "Sophos AP6 840",
            "tagline": "Wi-Fi 6, 4x4:4",
            "text": "Four spatial streams for lecture halls, lobbies and open plans."
          },
          {
            "href": "/store/wireless-access-points/sophos/ap6-840e",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-ap6-420e-card.webp",
              "alt": "Sophos AP6 840E front view"
            },
            "title": "Sophos AP6 840E",
            "tagline": "Wi-Fi 6E, 4x4:4",
            "text": "Flagship tri-radio model with two 2.5G ports for dense areas."
          }
        ]
      },
      {
        "id": "fam-outdoor",
        "label": "Outdoor",
        "title": "Outdoor",
        "text": "An IP67 model for pole or wall mounting, with optional sector and directional antennas.",
        "columns": 4,
        "models": [
          {
            "href": "/store/wireless-access-points/sophos/ap6-420x",
            "image": {
              "src": "/assets/images/sophos/cards/sophos-ap6-420x-card.webp",
              "alt": "Sophos AP6 420X front view"
            },
            "title": "Sophos AP6 420X",
            "tagline": "IP67 outdoor Wi-Fi 6",
            "text": "Weatherproof coverage for car parks, yards and open campuses."
          }
        ]
      }
    ]
  },
  "extra": {
    "tag": "Deployment Planning",
    "heading": "Power & Mounting Guide",
    "highlightLast": 3,
    "subhead": "Plan PoE and mounting hardware before installation day so each access point runs at its rated performance.",
    "table": {
      "columns": [
        "Access point",
        "Minimum PoE",
        "Power it with"
      ],
      "rows": [
        [
          "AP6 420, AP6 420E, AP6 840, AP6 420X",
          "802.3at PoE+ (30 W per port)",
          "Any Sophos PoE+ switch or PoE+ injector"
        ],
        [
          "AP6 840E",
          "802.3bt PoE++ (60 W per port)",
          "Sophos Switch CS210-8FP or CS1010-8FP, or the Sophos PoE++ injector"
        ]
      ]
    },
    "data": [
      {
        "icon": "<path d=\"M14.5 5.5a4 4 0 0 0 5 5L12 18l-3 3-3-3 3-3 7.5-7.5\"/>",
        "title": "Mounting Kits",
        "description": "Flat-ceiling, plenum and suspended-ceiling kits for indoor installs.",
        "badge": {
          "text": "Optional"
        }
      },
      {
        "icon": "<path d=\"M12 10v11M8 21h8\"/><path d=\"M8.5 6.5a5 5 0 0 1 7 0M5.5 3.5a9 9 0 0 1 13 0\"/><circle cx=\"12\" cy=\"9.5\" r=\"1.3\"/>",
        "title": "Outdoor Antennas",
        "description": "120° sector and 30° directional antennas for the AP6 420X.",
        "badge": {
          "text": "Optional"
        }
      },
      {
        "icon": "<path d=\"M12 3v8\"/><path d=\"M6.5 6.5a8 8 0 1 0 11 0\"/>",
        "title": "PoE Injectors",
        "description": "PoE+ and PoE++ injectors for sites without a PoE switch.",
        "badge": {
          "text": "Optional"
        }
      },
      {
        "icon": "<path d=\"M13 3L5 14h6l-1 7 8-11h-6l1-7z\"/>",
        "title": "Power Supply",
        "description": "An external power supply is available for the AP6 420.",
        "badge": {
          "text": "Optional"
        }
      }
    ],
    "columns": 4,
    "hover": true
  },
  "faqHeaderData": {
    "tag": "Wireless FAQs",
    "heading": "Answers on Sophos Wi-Fi",
    "highlightLast": 2,
    "faqData": [
      {
        "question": "Do Sophos AP6 access points need a subscription?",
        "answer": "Local management through the web interface comes with each AP6. Cloud management in Sophos Fusion, firmware updates, advanced RMA and 24/7 support need a Support and Services subscription per access point, and Fusion-only features require that subscription to stay active."
      },
      {
        "question": "Do AP6 access points support 2.5G uplinks?",
        "answer": "All AP6 models except the AP6 420 include at least one 2.5G Ethernet port, and the AP6 840E has two. Pairing them with Sophos 200 Series switches or the CS1010-8FP removes the gigabit bottleneck between the access point and the rest of your network."
      },
      {
        "question": "What warranty comes with Sophos access points?",
        "answer": "AP6 Series access points carry a limited lifetime hardware warranty. Advanced RMA, firmware updates and round-the-clock support come with the per-AP Support and Services subscription."
      },
      {
        "question": "Can an access point isolate an infected device?",
        "answer": "Yes. With Active Threat Response, a detection from Sophos MDR, XDR, NDR or a supported third-party tool sends the device MAC address to AP6 access points and Sophos switches, which cut that device off from the network."
      },
      {
        "question": "What guest Wi-Fi options do AP6 access points support?",
        "answer": "Sophos Wireless offers a customizable captive portal, voucher and social login authentication, a walled garden and client isolation for guests. Staff networks can use RADIUS enterprise authentication, and devices roam between access points as users move around the site."
      },
      {
        "question": "Do Sophos access points support WPA3?",
        "answer": "Yes. All AP6 models support WPA3, which brings a more secure initial key exchange. In WPA3-Enterprise mode it also requires 192-bit cryptographic strength, which suits organizations handling sensitive data."
      },
      {
        "question": "Are AP6 access points suitable for hospitals and clinics?",
        "answer": "All AP6 models list EN 60601-1-2 compliance under the Medical Equipment Directive. The AP6 420E, 840 and 840E are also plenum-rated to UL2043, which matters when units are mounted in air-handling ceiling spaces."
      },
      {
        "question": "We run older Sophos APX access points. What happens to them?",
        "answer": "Sophos has set December 31, 2027 as the end-of-life date for the Wi-Fi 5 APX Series. They remain usable on a supported platform until then, and we can plan a phased move to AP6 models before that date."
      }
    ]
  }
};

export const sophosAccessPointsCategory: SophosCategoryData = {
  ...data,
  enquiry: sophosEnquiry({
  "page": "sophos-access-points",
  "product": "Sophos Wireless Access Points",
  "heading": "Plan Your Wi-Fi\nCoverage",
  "sub": "Send us your floor plans or describe the spaces, and our team will propose AP6 models, mounting and PoE for each area.",
  "steps": [
    "Share your floor plans or describe each space.",
    "We plan AP6 models, mounting and PoE for each area.",
    "You get a proposal with the coverage plan, bill of materials and quote."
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
  "art": "/assets/images/sophos/sophos-quote-art-wireless.webp",
  "inline": true,
  "tabs": [
    {
      "value": "new-wi-fi",
      "label": "New Wi-Fi",
      "title": "Request an Access Point Quote"
    },
    {
      "value": "expand-coverage",
      "label": "Expand coverage",
      "title": "Expand Your Wi-Fi Coverage"
    },
    {
      "value": "replace-apx-models",
      "label": "Replace APX models",
      "title": "Replace Your APX Access Points"
    },
    {
      "value": "support-renewal",
      "label": "Support renewal",
      "title": "Renew AP6 Support"
    }
  ],
  "fields": [
    {
      "name": "model",
      "label": "AP6 model",
      "type": "select",
      "show": [
        "new-wi-fi",
        "expand-coverage"
      ],
      "full": true,
      "empty": "Not sure, help me choose",
      "options": [
        "AP6 420",
        "AP6 420E",
        "AP6 840",
        "AP6 840E",
        "AP6 420X"
      ]
    },
    {
      "name": "area",
      "label": "Coverage area",
      "type": "select",
      "show": [
        "new-wi-fi"
      ],
      "options": [
        "Indoor",
        "Outdoor",
        "Indoor and outdoor"
      ]
    },
    {
      "name": "aps",
      "label": "Number of access points",
      "type": "number",
      "show": [
        "new-wi-fi"
      ],
      "placeholder": "1"
    },
    {
      "name": "timeline",
      "label": "Timeline",
      "type": "select",
      "show": [
        "new-wi-fi"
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
      "label": "Access points installed today",
      "type": "number",
      "show": [
        "expand-coverage"
      ],
      "placeholder": "1"
    },
    {
      "name": "add",
      "label": "Access points to add",
      "type": "number",
      "show": [
        "expand-coverage"
      ],
      "placeholder": "1"
    },
    {
      "name": "timeline",
      "label": "Timeline",
      "type": "select",
      "show": [
        "expand-coverage"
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
      "name": "apx",
      "label": "APX models in use",
      "type": "select",
      "show": [
        "replace-apx-models"
      ],
      "options": [
        "APX 120",
        "APX 320",
        "APX 320X",
        "APX 530",
        "APX 740",
        "A mix of models"
      ]
    },
    {
      "name": "apxqty",
      "label": "Number of APX units",
      "type": "number",
      "show": [
        "replace-apx-models"
      ],
      "placeholder": "1"
    },
    {
      "name": "model",
      "label": "Preferred AP6 model",
      "type": "select",
      "show": [
        "replace-apx-models"
      ],
      "full": true,
      "empty": "Not sure, help me choose",
      "options": [
        "AP6 420",
        "AP6 420E",
        "AP6 840",
        "AP6 840E",
        "AP6 420X"
      ]
    },
    {
      "name": "timeline",
      "label": "Timeline",
      "type": "select",
      "show": [
        "replace-apx-models"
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
      "label": "Number of AP6 units",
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
  "messagePlaceholder": "Floor area, number of floors, existing switches, timeline",
  "smallText": "Our team will review your request and reply with next steps."
}),
};
