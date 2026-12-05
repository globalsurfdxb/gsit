import Image from "next/image";
import Link from "next/link";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

interface RelatedNode {
  category: string;
  title: string;
  description: string;
  href: string;
  image?: string;
}

interface RelatedServicesMapData {
  header: SectionHeaderData;
  intro: string;
  nodes: readonly RelatedNode[];
}

const ASSETS = "/assets/images/cabling/av-cabling";
const ARROW_ICON = `${ASSETS}/related-arrow.svg`;
const CONNECTOR_LEFT = `${ASSETS}/related-connector-left.svg`;
const CONNECTOR_RIGHT = `${ASSETS}/related-connector-right.svg`;
const CENTER_GLOW = `${ASSETS}/related-center-shadow.svg`;

function RelatedCard({ node }: { node: RelatedNode }) {
  return (
    <Link
      href={node.href}
      className="group flex min-w-0 flex-col justify-center rounded-2xl border-4 border-white bg-[linear-gradient(to_bottom,#ECEFFC_0%,#fff_100%)] p-5 transition-shadow duration-300 hover:shadow-[0_16px_16px_rgba(17,74,159,0.12)] md:p-6 2xl:h-[188px]"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-2">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <p className="text-[16px] font-medium leading-[1.4] text-primary">{node.category}</p>
            <h3 className="text-24-medium text-primary">{node.title}</h3>
          </div>
          <span
            aria-hidden="true"
            className="grid size-[42px] shrink-0 place-items-center rounded-[4.4px] bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)]"
          >
            <Image
              src={ARROW_ICON}
              alt=""
              width={24}
              height={24}
              className="-rotate-[39deg] transition-transform duration-300 group-hover:-rotate-[45deg] group-hover:scale-110"
            />
          </span>
        </div>
        <p className="text-[18px] leading-[1.4] text-[#737374]">{node.description}</p>
      </div>
    </Link>
  );
}

function CenterCard({ node }: { node: RelatedNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-[15px] rounded-2xl border border-[#F6F6F6] bg-[#FAFCFF] px-6 py-10 text-center md:py-14 2xl:h-[400px] 2xl:py-[100px]">
      {node.image && (
        <div className="relative h-[121px] w-[193px] shrink-0">
          {/* Soft glow at the top edge of the image, as in the design */}
          {/* <div aria-hidden="true" className="absolute left-1/2 top-[-4px] h-[33px] w-[175px] -translate-x-1/2">
            <div className="absolute inset-[-79.25%_-3%_-79.72%_-3.3%]">
              <Image src={CENTER_GLOW} alt="" fill unoptimized />
            </div>
          </div> */}
          <Image src={node.image} alt={node.title || node.category} fill sizes="193px" className="relative object-cover" />
        </div>
      )}
      <div className="flex flex-col items-center gap-4">
        <h3 className="text-24-medium text-primary">{node.title || node.category}</h3>
        <p className="max-w-[340px] text-[18px] leading-[1.4] text-[#737374]">{node.description}</p>
      </div>
    </div>
  );
}

/** Bracket line linking two stacked 188px cards to the centre card (desktop only). */
function Connector({ src }: { src: string }) {
  return (
    <div aria-hidden="true" className="relative h-[363px] w-[93px] shrink-0">
      <div className="absolute inset-[-0.92%_-5.75%_-2.02%_-5.75%]">
        <Image src={src} alt="" fill unoptimized />
      </div>
    </div>
  );
}

export default function RelatedServicesMap({ data }: { data: RelatedServicesMapData }) {
  const [rooms, boardrooms, center, screens, infrastructure] = data.nodes;
  const sideNodes = [rooms, boardrooms, screens, infrastructure].filter(Boolean);

  return (
    <section className="overflow-hidden rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={{ ...data.header, subhead: data.intro }} variant="default" subtitleClass="max-w-[569px]" />

        {/* Desktop: cards either side of the centre, joined by connector lines */}
        <div className="mt-52 hidden items-center 2xl:flex">
          <div className="flex flex-1 items-center gap-1">
            <div className="flex min-w-0 flex-1 flex-col gap-[175px]">
              {rooms && <RelatedCard node={rooms} />}
              {boardrooms && <RelatedCard node={boardrooms} />}
            </div>
            <Connector src={CONNECTOR_LEFT} />
          </div>
          <div className="min-w-0 flex-1">{center && <CenterCard node={center} />}</div>
          <div className="flex flex-1 items-center gap-1">
            <Connector src={CONNECTOR_RIGHT} />
            <div className="flex min-w-0 flex-1 flex-col gap-[175px]">
              {screens && <RelatedCard node={screens} />}
              {infrastructure && <RelatedCard node={infrastructure} />}
            </div>
          </div>
        </div>

        {/* Mobile → laptop: centre card first, related services in a grid */}
        <div className="mt-52 grid gap-4 md:gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:items-stretch 2xl:hidden">
          {center && <CenterCard node={center} />}
          <div className="grid gap-4 sm:grid-cols-2 md:gap-6">
            {sideNodes.map((node) => (
              <RelatedCard key={node.title} node={node} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
