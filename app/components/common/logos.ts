// Shared logos: our clients, partner brands and our engineers' certifications.
// Add a logo here once, with its alt text, then import it into any page's data instead of repeating paths:
//
//   import { partnerLogos as partners, certificationLogos as certs } from "@/app/components/common/logos";
//   groups: [{ title: "Video & Room Systems", logos: [partners.yealink, partners.logitech, partners.poly] }],
//   groups: [{ title: "Displays", logos: Object.values(displayLogos) }], // a whole group, in order
//   logos: logoList(displayLogos), // the same group as { src, alt }, for AuthorisedPartners
//   certifications: [certs.crestronProgrammer, certs.qsysCertified],
//   export const TrustedbyData = Object.values(itAmcClientLogos); // a whole "Trusted by" strip, in order
//
// Every alt names what the logo shows.

/** Partner brand or certification logo: the shape PartnerBrandsSection uses (certifications are turned into ClientLogo for TrustedBy there). */
export interface LogoItem {
  logo: string;
  alt: string;
}

/** Client logo: the shape TrustedBy uses. */
export interface ClientLogo {
  src: string;
  alt: string;
}

/** Our clients, in the order the "Trusted by" strip shows them (TrustedbyData in common/data.ts). */
export const clientLogos = {
  inb: { src: "/assets/images/itamc/client1.svg", alt: "INB" },
  americanSchool: { src: "/assets/images/itamc/client2.svg", alt: "American School" },
  multiBankGroup: { src: "/assets/images/itamc/client3.svg", alt: "MultiBank Group" },
  bayara: { src: "/assets/images/itamc/client4.svg", alt: "Bayara" },
  emaar: { src: "/assets/images/itamc/client5.svg", alt: "Emaar" },
  dubaiHolding: { src: "/assets/images/itamc/client6.svg", alt: "Dubai Holding" },
  dubaiMunicipality: { src: "/assets/images/itamc/client7.svg", alt: "Dubai Municipality" },
  pullman: { src: "/assets/images/itamc/client8.svg", alt: "Pullman Hotels and Resorts" },
  swissInternational: { src: "/assets/images/itamc/client9.svg", alt: "Swiss International" },
  dubaiHealthAuthority: { src: "/assets/images/itamc/client10.svg", alt: "Dubai Health Authority" },
  thumbay: { src: "/assets/images/itamc/client11.svg", alt: "Thumbay" },
  sobhaConstruction: { src: "/assets/images/itamc/client12.svg", alt: "Sobha Construction" },
} satisfies Record<string, ClientLogo>;

/**
 * IT AMC clients, in the order the IT AMC page's "Trusted by" strip shows them (TrustedbyData in ItAmcDubai/data.ts,
 * which the Cloud PBX page also shows). Dubai Holding is a different file from the one in clientLogos.
 */
export const itAmcClientLogos = {
  tigerGroup: { src: "/assets/images/itamc/partner1.svg", alt: "Tiger Group" },
  geely: { src: "/assets/images/itamc/partner2.svg", alt: "Geely" },
  alefEducation: { src: "/assets/images/itamc/partner3.svg", alt: "Alef Education" },
  noonMinutes: { src: "/assets/images/itamc/partner4.svg", alt: "noon Minutes" },
  marriott: { src: "/assets/images/itamc/partner5.svg", alt: "Marriott International" },
  tasleeh: { src: "/assets/images/itamc/partner6.svg", alt: "Tasleeh Facilities Management" },
  sewEurodrive: { src: "/assets/images/itamc/partner7.svg", alt: "SEW Eurodrive" },
  innovo: { src: "/assets/images/itamc/partner8.svg", alt: "Innovo" },
  alFuttaim: { src: "/assets/images/itamc/partner9.svg", alt: "Al-Futtaim" },
  dubaiPetroleum: { src: "/assets/images/itamc/partner10.svg", alt: "Dubai Petroleum" },
  seara: { src: "/assets/images/itamc/partner11.svg", alt: "Seara" },
  zajel: { src: "/assets/images/itamc/partner12.svg", alt: "Zajel" },
  saic: { src: "/assets/images/itamc/partner14.svg", alt: "SAIC" },
  icbc: { src: "/assets/images/itamc/partner15.svg", alt: "ICBC" },
  dubaiHolding: { src: "/assets/images/itamc/partner16.svg", alt: "Dubai Holding" },
  tavira: { src: "/assets/images/itamc/tavira.svg", alt: "Tavira" },
} satisfies Record<string, ClientLogo>;

/** AV partner brands, one list per group. Pick single logos (videoRoomLogos.yealink) or a whole group (Object.values(displayLogos)). */
export const videoRoomLogos = {
  yealink: { logo: "/assets/images/meetingroom/vr/vr1.svg", alt: "Yealink" },
  logitech: { logo: "/assets/images/meetingroom/vr/vr2.svg", alt: "Logitech" },
  poly: { logo: "/assets/images/meetingroom/vr/vr3.svg", alt: "Poly" },
  barco: { logo: "/assets/images/meetingroom/vr/vr4.svg", alt: "Barco" },
  cisco: { logo: "/assets/images/meetingroom/vr/vr5.svg", alt: "Cisco" },
  huddly: { logo: "/assets/images/meetingroom/vr/vr10.svg", alt: "Huddly" },
  aver: { logo: "/assets/images/meetingroom/vr/vr7.svg", alt: "AVer" },
  jabra: { logo: "/assets/images/meetingroom/vr/vr8.svg", alt: "Jabra" },
} satisfies Record<string, LogoItem>;

export const audioDspLogos = {
  qsc: { logo: "/assets/images/meetingroom/ad/ad1.svg", alt: "QSC" },
  shure: { logo: "/assets/images/meetingroom/ad/ad2.svg", alt: "Shure" },
  sennheiser: { logo: "/assets/images/meetingroom/ad/ad3.svg", alt: "Sennheiser" }, 
  biamp: { logo: "/assets/images/meetingroom/ad/ad5.svg", alt: "Biamp" },
  yamaha: { logo: "/assets/images/meetingroom/ad/ad6.svg", alt: "Yamaha" },
  jblByHarman: { logo: "/assets/images/meetingroom/ad/ad7.svg", alt: "JBL by Harman" },
  bose: { logo: "/assets/images/partners/bose.svg", alt: "Bose Professional" },
} satisfies Record<string, LogoItem>;

export const displayLogos = {
  clevertouch: { logo: "/assets/images/meetingroom/display/display1.svg", alt: "Clevertouch" },
  oneScreen: { logo: "/assets/images/meetingroom/display/display2.svg", alt: "OneScreen" },
  maxhub: { logo: "/assets/images/meetingroom/display/display3.svg", alt: "MAXHUB" },
  samsung: { logo: "/assets/images/meetingroom/display/display4.svg", alt: "Samsung" },
  lg: { logo: "/assets/images/meetingroom/display/display5.svg", alt: "LG" },
  sony: { logo: "/assets/images/meetingroom/display/display6.svg", alt: "Sony" },
  sharpNec: { logo: "/assets/images/meetingroom/display/display7.svg", alt: "Sharp NEC" },
} satisfies Record<string, LogoItem>;

export const controlSwitchingLogos = {
  crestron: { logo: "/assets/images/meetingroom/cs/cs01.svg", alt: "Crestron" },
  qsys: { logo: "/assets/images/meetingroom/cs/cs2.svg", alt: "Q-SYS" },
  extron: { logo: "/assets/images/meetingroom/cs/cs3.svg", alt: "Extron" },
  amx: { logo: "/assets/images/meetingroom/cs/cs4.svg", alt: "AMX" },
  kramer: { logo: "/assets/images/partners/kramer.webp", alt: "Kramer" },
} satisfies Record<string, LogoItem>;

/** Logos as { src, alt }, for components that take that shape (TrustedBy, AuthorisedPartners, TechPartners):
 *  a whole group (logoList(displayLogos)) or single logos in your order (logoList([audioDspLogos.shure, displayLogos.sony])). */
export const logoList = (group: Record<string, LogoItem> | LogoItem[]): ClientLogo[] =>
  Object.values(group).map(({ logo, alt }) => ({ src: logo, alt }));

/** Every AV partner brand from the groups above, in one list (partnerLogos.yealink, partnerLogos.crestron, ...). */
export const partnerLogos = {
  ...videoRoomLogos,
  ...audioDspLogos,
  ...displayLogos,
  ...controlSwitchingLogos,
};

/** Certifications held by our AV engineers. */
export const certificationLogos = {
  crestronProgrammer: { logo: "/assets/images/meetingroom/av/av1.svg", alt: "Crestron Certified Programmer" },
  qsysCertified: { logo: "/assets/images/meetingroom/av/av2.svg", alt: "Q-SYS Certified" },
  yealinkProAudio: { logo: "/assets/images/meetingroom/av/av3.svg", alt: "Yealink Pro Audio Technician" },
  extronAvAssociate: { logo: "/assets/images/meetingroom/av/av5.svg", alt: "Extron Certified AV Associate" },
  amxCertifiedExpert: { logo: "/assets/images/meetingroom/av/av7.png", alt: "AMX Certified Expert" },
  biampCertifiedTechnician: { logo: "/assets/images/videowall-solutions/cert-biamp.jpg", alt: "Biamp Certified Technician" },
  avixaAnp: { logo: "/assets/images/videowall-solutions/cert-avixa-anp.png", alt: "AVIXA ANP" },
} satisfies Record<string, LogoItem>;
