import Image from "next/image";
import Link from "next/link";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import { toTitleCase } from "@/app/components/common/titleCase";

interface CablingExplainerCopy {
  header: SectionHeaderData;
  paragraphs: string[];
  links?: { structuredCabling?: { text: string; href: string } };
  callout?: {
    text: string;
    linkText?: string;
    href?: string;
    /** Optional: several linked phrases in the callout (takes priority over linkText/href). */
    links?: { text: string; href: string }[];
  };
  boldLead?: string;
}

/** Splits text on each phrase in `links` and turns matches into links. */
function linkPhrases(text: string, links: { text: string; href: string }[], className: string) {
  const escaped = links.map((l) => l.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${escaped.join("|")})`)).map((part, i) => {
    const link = links.find((l) => l.text === part);
    return link ? (
      <Link key={i} href={link.href} className={className}>
        {part}
      </Link>
    ) : (
      part
    );
  });
}

interface CablingExplainerData extends CablingExplainerCopy {
  image: string;
  imageMobile?: string;
  imageAlt: string;
  mobile?: CablingExplainerCopy;
}

function LinkedParagraph({
  text,
  link,
  boldLead,
  mobile = false,
}: {
  text: string;
  link?: { text: string; href: string };
  boldLead?: string;
  mobile?: boolean;
}) {
  // Only link when the phrase is actually in this paragraph.
  const linkParts = link && text.includes(link.text) ? text.split(link.text) : undefined;
  const leadParts = boldLead ? text.split(boldLead) : undefined;

  return (
    <>
      {boldLead && leadParts ? (
        <>
          <strong className="font-bold">
            {leadParts[0]}
            {boldLead}
          </strong>
          {leadParts.slice(1).join(boldLead)}
        </>
      ) : link && linkParts ? (
        <>
          {linkParts[0]}
          <Link
            href={link.href}
            className={`font-bold underline underline-offset-2 decoration-from-font ${
              mobile ? "text-paragraph" : "text-primary"
            }`}
          >
            {link.text}
          </Link>
          {linkParts.slice(1).join(link.text)}
        </>
      ) : (
        text
      )}
    </>
  );
}

function Callout({
  data,
  mobile = false,
}: {
  data: CablingExplainerCopy["callout"];
  mobile?: boolean;
}) {
  if (!data) return null;

  const parts = data.linkText ? data.text.split(data.linkText) : undefined;

  return (
    <p
      className={
        mobile
          ? "mt-4 border-t border-primary pt-4 text-[16px] leading-[26px] text-primary"
          : "mt-[42px] border-l-2 border-primary px-4 py-2 text-[18px] leading-[26px] text-primary"
      }
    >
      {data.links && data.links.length > 0 ? (
        linkPhrases(data.text, data.links, "font-bold underline underline-offset-2")
      ) : data.linkText && data.href && parts ? (
        <>
          {parts[0]}
          <Link
            href={data.href}
            className="font-bold underline underline-offset-2"
          >
            {data.linkText}
          </Link>
          {parts.slice(1).join(data.linkText)}
        </>
      ) : (
        data.text
      )}
    </p>
  );
}

function CopyContent({
  data,
  mobile = false,
}: {
  data: CablingExplainerCopy;
  mobile?: boolean;
}) {
  return (
    <>
      <div
        className={`flex items-start gap-2 uppercase text-paragraph ${
          mobile
            ? "text-[12px] leading-[26px] tracking-[-0.24px]"
            : "text-[18px] leading-[26px]"
        }`}
      >
        <span
          className="mt-2 h-[10px] w-[10px] shrink-0 bg-primary"
          aria-hidden="true"
        />
        <span>{data.header.tag}</span>
      </div>

      <div className={`flex flex-col ${mobile ? "mt-4 gap-4" : "mt-6 gap-6"}`}>
        <h2
          className={`whitespace-pre-line font-normal text-paragraph ${
            mobile
              ? "text-[30px] leading-[32px] tracking-[-0.3px]"
              : "text-[56px] leading-[60px] tracking-[-0.56px]"
          }`}
        >
          {toTitleCase(data.header.heading).split("\n").map((line, index, lines) => (
            <span
              key={`${index}-${line}`}
              className={
                index === lines.length - 1 ? "text-primary" : undefined
              }
            >
              {line}
              {index < lines.length - 1 && <br />}
            </span>
          ))}
        </h2>
        {data.header.subhead && (
          <p
            className={`text-paragraph ${
              mobile
                ? "text-[16px] leading-[26px]"
                : "text-[18px] leading-[26px]"
            }`}
          >
            {data.header.subhead}
          </p>
        )}
      </div>
    </>
  );
}

function Paragraphs({
  data,
  mobile = false,
}: {
  data: CablingExplainerCopy;
  mobile?: boolean;
}) {
  const link = data.links?.structuredCabling;

  return (
    <div
      className={`flex flex-col gap-4 text-[16px] leading-[26px] text-paragraph ${
        mobile ? "" : "md:gap-[42px] md:text-[18px]"
      }`}
    >
      {data.paragraphs.map((paragraph, index) => (
        <p key={`${index}-${paragraph.slice(0, 20)}`}>
          <LinkedParagraph
            text={paragraph}
            // Linked in whichever paragraph contains the phrase (LinkedParagraph checks).
            link={link}
            boldLead={!mobile && index === 0 ? data.boldLead : undefined}
            mobile={mobile}
          />
        </p>
      ))}
      <Callout data={data.callout} mobile={mobile} />
    </div>
  );
}
export default function CablingExplainer({
  data,
}: {
  data: CablingExplainerData;
}) {
  const mobileData = data.mobile ?? data;

  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-white">
      {/* ───────── Desktop background image + white overlay ───────── */}
      <div
        className="absolute inset-0 -z-10 hidden lg:block"
        aria-hidden="true"
      >
        <Image
          src={data.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right"
        />

        {/* lg → below 3xl (including 2xl screens): stronger, longer white overlay so text stays readable */}
        <div
          className="absolute inset-0 3xl:hidden"
          style={{
            background:
              "linear-gradient(90deg, #fff 0%, rgba(255,255,255,.96) 50%, rgba(255,255,255,.8) 65%, rgba(255,255,255,.35) 80%, rgba(255,255,255,0) 100%)",
          }}
        />

        {/* 3xl and up: original Figma fade */}
        <div
          className="absolute inset-0 hidden 3xl:block"
          style={{
            background:
              "linear-gradient(90deg, #fff 0%, rgba(255,255,255,.92) 25%, rgba(255,255,255,.6) 45%, rgba(255,255,255,0) 65%)",
          }}
        />
      </div>

      {/* ───────── Mobile / tablet image on top, fading into white ───────── */}
      <div className="relative h-[374px] lg:hidden">
        <Image
          src={data.imageMobile ?? data.image}
          alt={data.imageAlt}
          fill
          sizes="100vw"
          className="object-cover"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 78.43%, rgba(0,0,0,.6) 90.84%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, #000 78.43%, rgba(0,0,0,.6) 90.84%, transparent 100%)",
          }}
        />
      </div>

      {/* ───────── Content ───────── */}
      <div className="container relative z-10  w-[calc(100%-32px)]  pb-8  lg:mx-0 lg:w-full lg:max-w-none lg:py-[82px] lg:pb-[82px]">
        <header className="lg:border-b border-[#D3D3D3] pb-4 pt-3 lg:pb-6 lg:pt-0">
          <div className="lg:hidden">
            <CopyContent data={mobileData} mobile />
          </div>
          <div className="hidden lg:block">
            <CopyContent data={data} />
          </div>
        </header>

        <div className="mt-4 lg:hidden">
          <Paragraphs data={mobileData} mobile />
        </div>
        <div className="hidden lg:mt-[42px] lg:block ">
          {/* narrower text column below 2xl so it stays inside the white area */}
          <div className="lg:w-[min(859px,58vw)] 2xl:w-[859px]">
            <Paragraphs data={data} />
          </div>
        </div>
      </div>
    </section>
  );
}
