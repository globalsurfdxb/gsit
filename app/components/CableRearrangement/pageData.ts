import { TrustedbyData } from "@/app/components/common/data";
import type { CablingServicePageConfig } from "@/app/components/CablingServicePage/Index";
import {
  attentionHeader,
  attentionItems,
  contactData,
  copperFaults,
  faqs,
  faqHeader,
  fiberFaults,
  heroData,
  liveHeader,
  liveWorkRules,
  priceFactors,
  priceHeader,
  rackAfter,
  rackBefore,
  rackHeader,
  relatedHeader,
  relatedServices,
  repairHeader,
  repairSteps,
  reasons,
  services,
  servicesHeader,
  testimonials,
  whyHeader,
} from "./data";

export const cableRearrangementPageData: CablingServicePageConfig = {
  hero: {
    bannerData: heroData,
    contentWidthLg: "57",
    contentWidth3xl: "57",
    descstyle: "max-w-[895px]",
    desktopOverlay: true,
    bannerCtaBeforeDescription: true,
    bannerCtaClassName: "!text-[24px] !leading-[36px] !tracking-[-0.03em] !py-0",
    keypointsAfterButtons: true,
    keypointsStyle: "bullet",
    keypointsColumns: 4,
    keypointTextClassName: "!text-[18px] !leading-[1.3] !tracking-[-0.03em] font-medium",
    descriptionClassName:
      "lg:!text-[18px] 3xl:!text-[18px] lg:!leading-[26px] 3xl:!leading-[26px] lg:!tracking-[0] 3xl:!tracking-[0]",
  },
  trustedBy: TrustedbyData,
  sections: [
    { type: "services", data: { header: servicesHeader, services } },
    {
      type: "attention",
      data: {
        header: attentionHeader,
        items: attentionItems,
        button: { text: "Ask an engineer", href: "#request" },
      },
    },
    { type: "rackComparison", data: { header: rackHeader, before: rackBefore, after: rackAfter } },
    { type: "liveWork", data: { header: liveHeader, rules: liveWorkRules } },
    {
      type: "repairProcess",
      data: {
        header: repairHeader,
        steps: repairSteps,
        tables: [
          {
            title: "Copper cabling",
            subtitle: "Data points, patch panels and cable runs",
            rows: copperFaults,
          },
          {
            title: "Fiber cabling",
            subtitle: "Backbones, links between floors and buildings",
            rows: fiberFaults,
            widenFirstFix: true,
          },
        ],
        closing: {
          title: "Not the cable?",
          description:
            "If the link tests clean, the fault is usually a switch port, power over Ethernet or the device itself. We pass our results to your IT team, or GS IT network engineers can take over.",
          buttonText: "Report a fault",
          buttonHref: "#request",
        },
      },
    },
    { type: "pricing", data: { header: priceHeader, factors: priceFactors, button: { text: "Request a quote", href: "#request" } } },
    { type: "whyChoose", data: { header: whyHeader, reasons, testimonials } },
    {
      type: "relatedServices",
      data: {
        header: relatedHeader,
        services: relatedServices,
        intro: {
          beforeLink: "Sometimes the best fix is new cabling. These services are part of our",
          linkText: "structured cabling services",
          linkHref: "https://www.gs-it.ae/structured-cabling-company",
          afterLink: ".",
        },
      },
    },
    {
      type: "faq",
      data: { faqHeaderData: faqHeader, faqData: faqs, variant: "default", numberOfListLeft: 5 },
    },
    {
      type: "contact",
      data: {
        image: "/assets/images/cable-rearrangement/rearrange-cable-footer.jpg",
        imageAlt: "Network cabling inside a server room",
        ...contactData,
        phone: "+971 4 578 6518",
        phoneHref: "tel:+97145786518",
        formTitle: "What do you need?",
        formSubtitle: "Lets discuss your IT support needs",
        messageLabel: "Tell us more",
        messagePlaceholder: "Timeline, fit-out stage, number of floors",
        uploadLabel: "Floor plan",
        submitText: "Send Inquiry",
        submitHref: "mailto:hello@gs-it.ae?subject=Cabling%20support%20request",
      },
    },
  ],
};
