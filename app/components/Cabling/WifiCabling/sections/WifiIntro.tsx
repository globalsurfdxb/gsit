import Image from "next/image";
import Link from "next/link";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";

export interface RichParagraph {
  text: string;
  /** Phrase inside `text` rendered as a link. */
  link?: { text: string; href: string };
  /** Leading sentence of `text` rendered bold. */
  boldLead?: string;
}

interface WifiIntroData {
  tag: string;
  heading: string;
  highlightLast: number;
  aside: string;
  image: string;
  imageMobile?: string;
  imageAlt: string;
  paragraphs: readonly RichParagraph[];
  callout: string;
}

function Paragraph({ p }: { p: RichParagraph }) {
  if (p.boldLead && p.text.startsWith(p.boldLead)) {
    return (
      <p>
        <strong className="font-bold">{p.boldLead}</strong>
        {p.text.slice(p.boldLead.length)}
      </p>
    );
  }
  if (p.link && p.text.includes(p.link.text)) {
    const [before, ...rest] = p.text.split(p.link.text);
    return (
      <p>
        {before}
        <Link href={p.link.href} className="font-bold text-primary underline underline-offset-2">
          {p.link.text}
        </Link>
        {rest.join(p.link.text)}
      </p>
    );
  }
  return <p>{p.text}</p>;
}

/**
 * "Wi-Fi Is Wireless. The Network Behind It Isn't." — copy on the left, access-point
 * photo on the right fading into white (stacks with the photo on top below lg).
 */
export default function WifiIntro({ data }: { data: WifiIntroData }) {

  console.log(data.image, "data.imageMobile");
  return (
    <section id="overview" className="relative isolate overflow-hidden rounded-2xl bg-white">
      {/* Desktop photo: a full-width image with the access point on the right and its own
          white fade on the left, so it covers the whole section, anchored right. */}
      <div className="absolute inset-0 -z-10 hidden lg:block" aria-hidden="true">
        <Image src={data.image} alt="" fill sizes="100vw" className="object-cover object-right" />
      </div>

      {/* Mobile / tablet photo */}
      <div className="relative h-[300px] sm:h-[374px] lg:hidden">
        <Image
          src={data.imageMobile ?? data.image}
          alt={data.imageAlt}
          fill
          sizes="100vw"
          className="object-cover"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)",
          }}
        />
      </div>

      <div className="container relative z-10 flex flex-col gap-8 pb-10 pt-2 lg:min-h-[777px] lg:gap-[42px] lg:py-82">
        <header className="flex flex-col gap-4 border-b border-[#D3D3D3] pb-4 lg:gap-6 lg:pb-6">
          <SectionTag text={data.tag} />
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-[26px]">
            <div className="lg:shrink-0 lg:whitespace-nowrap">
              <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} />
            </div>
            <p className="text-18 text-paragraph lg:max-w-[min(583px,40%)]">{data.aside}</p>
          </div>
        </header>

        <div className="flex flex-col gap-4 text-18 text-paragraph lg:max-w-[min(859px,52%)]">
          {data.paragraphs.map((p) => (
            <Paragraph key={p.text.slice(0, 32)} p={p} />
          ))}
        </div>

        <p className="border-l-2 border-primary px-4 py-2 text-18 text-primary lg:max-w-[min(859px,52%)]">
          {data.callout}
        </p>
      </div>
    </section>
  );
}
