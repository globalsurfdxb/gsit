// Add this export to your page's data.ts
export const aboutIntroData = {
  tag: "About GS IT · Since 2013 · Dubai, UAE",
  heading: "Your IT Partner for Every\nTechnology Layer",
  highlightLast: 2,
  subhead:
    "From designing your infrastructure to securing it and keeping it running, GS IT handles every technology need UAE businesses have with a single accountable team built to see it through.",
  services: ["Infrastructure.", "Security.", "Cloud. AV."],
  badge: { icon: "ShieldCheck", text: "SIRA Approved Vendor" },
  button: {
    text: "Discover our Story",
    icon: "ArrowRight",
    bgButton: "bg-primary",
    dark: true,
    href: "/about-us",
  },
  // team-01.png ... team-12.png in /public/assets/images/about/
  team: Array.from(
    { length: 12 },
    (_, i) => `/assets/images/about/team-${String(i + 1).padStart(2, "0")}.png`
  ),
};