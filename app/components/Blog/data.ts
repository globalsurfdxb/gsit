import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

// Blog listing content. There is no Blog model in the database yet, so the
// articles below are static. Replace the sample entries (and their "#" links)
// with real posts, or swap this file for a database query later: the page
// only needs the BlogArticle shape.

export type BlogCategory =
  | "Managed IT"
  | "Cloud & AI"
  | "Cybersecurity"
  | "IT Infrastructure"
  | "Audio Visual"
  | "ELV & Surveillance";

export interface BlogArticle {
  title: string;
  excerpt?: string;
  image: string;
  category: BlogCategory;
  type?: string; // badge above the title; defaults to "Blog"
  date: string; // ISO date, e.g. "2026-01-26"
  href: string;
  featured?: boolean; // shown in the large card above the list; the first flagged article wins
}

const IMG = "/assets/images/blog";

export const seo = {
  title: "Technology Insights for UAE Businesses | GS IT Blog",
  description:
    "Clear analysis of IT infrastructure, cyber security, cloud, audio-visual and ELV decisions for UAE businesses, written by the GS IT team.",
  url: "https://www.gs-it.ae/blogs",
  image: `${IMG}/featured-voip-lan.webp`,
};

export const headerData: SectionHeaderData = {
  tag: "GS IT Insights",
  heading: "Technology Perspectives \n for UAE Business Leaders",
  highlightLast: 6, // all six words in the brand blue, as in the design
  subhead: `Clear analysis of the technology decisions in front of your business, across IT infrastructure, cyber security, audio-visual and ELV systems. Written by GS IT, with ${portfolioData.years}+ years of delivery and ${portfolioFormatted.clients}+ clients across the UAE.`,
};

// Static text on the featured card. The article itself comes from `articles` below.
export const featuredData = {
  cta: "Read the article",
};

// "2026-01-26" -> "JAN 26, 2026". Parsed as UTC so the day can't shift with the visitor's timezone.
export const formatArticleDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`)
    .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    .toUpperCase();

export const listData = {
  heading: "Explore Blogs",
  subhead: "Every Article, Sorted by Service",
  filterLabel: "Solutions",
  searchPlaceholder: "Search articles, e.g. passkeys",
  emptyText: "No articles match that search yet. Try another word or a different service.",
};

export const categories: BlogCategory[] = [
  "Managed IT",
  "Cloud & AI",
  "Cybersecurity",
  "IT Infrastructure",
  "Audio Visual",
  "ELV & Surveillance",
];

// Sample articles: placeholders until the real posts are published.
export const articles: BlogArticle[] = [
  {
    title: "VoIP Security on LAN: Why Your Office Calls Are Now a Cyber Target",
    excerpt:
      "Unencrypted calls on the office network are easy to intercept. Here are the LAN weak points and the controls that close them.",
    image: `${IMG}/featured-voip-lan.webp`,
    category: "Cybersecurity",
    date: "2026-01-26",
    href: "#",
    featured: true,
  },
  {
    title: "Control Room Video Walls: Sizing Screens to the Operator's View",
    image: `${IMG}/article-control-room.webp`,
    category: "Audio Visual",
    date: "2026-01-22",
    href: "#",
  },
  {
    title: "Mixing Consoles for Halls and Townhalls: Analogue or Digital?",
    image: `${IMG}/article-audio-mixer.webp`,
    category: "Audio Visual",
    date: "2026-01-18",
    href: "#",
  },
  {
    title: "Structured Cabling: When Cat6A Is Worth the Extra Cost",
    image: `${IMG}/article-cabling.webp`,
    category: "IT Infrastructure",
    date: "2026-01-14",
    href: "#",
  },
  {
    title: "Passkeys at Work: Replacing Passwords Without Locking Staff Out",
    image: `${IMG}/article-cabling.webp`,
    category: "Cybersecurity",
    date: "2026-01-09",
    href: "#",
  },
  {
    title: "What an IT AMC Should Cover Before You Sign It",
    image: `${IMG}/article-control-room.webp`,
    category: "Managed IT",
    date: "2026-01-05",
    href: "#",
  },
  {
    title: "Microsoft 365 Copilot: Getting Your Data Ready Before Rollout",
    image: `${IMG}/article-control-room.webp`,
    category: "Cloud & AI",
    date: "2025-12-29",
    href: "#",
  },
  {
    title: "SIRA CCTV Requirements: What Dubai Businesses Need to Know",
    image: `${IMG}/article-cabling.webp`,
    category: "ELV & Surveillance",
    date: "2025-12-22",
    href: "#",
  },
  {
    title: "Background Music Zoning for Retail and Hospitality Spaces",
    image: `${IMG}/article-audio-mixer.webp`,
    category: "Audio Visual",
    date: "2025-12-15",
    href: "#",
  },
];

export const ctaData = {
  tag: "Talk to GS IT",
  heading: "A Question We \n Haven't Covered?",
  description:
    "Ask one of our specialists about your own setup. We'll tell you what needs attention now and what can wait.",
  cta: "Talk to an expert",
  ctaHref: "/contact-it-services-dubai",
  image: `${IMG}/cta-expert.webp`,
  imageAlt: "GS IT specialist on a call with a client",
};

// The flagged article, or the newest one if none is flagged
export const featuredArticle: BlogArticle = articles.find((a) => a.featured) ?? articles[0];
