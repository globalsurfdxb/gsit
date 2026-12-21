import Link from "next/link";
import IconBox from "@/app/components/common/IconBox";
import LucideIcon from "@/app/components/common/LucideIcon";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  highlight?: string;
  href?: string;
  featured?: boolean;
  onHover?: () => void;
  onLeave?: () => void;
  redtheme?: boolean;
  arrow?: boolean;
  gridcount?: number;
  bg?: string;
  iconbg?: string;
  titleMargin?:number
  // Icon beside the title and text instead of above them
  iconLeft?: boolean;
  titleAs?: "h3" | "h4"; // tag of the card title (default h3)
}

export default function ServiceCard({
  icon,
  title,
  description,
  highlight,
  href,
  featured = false,
  redtheme = false,
  arrow = false,
  gridcount,
  onHover,
  onLeave,
  bg,
  iconbg,
  titleMargin=16,
  iconLeft = false,
  titleAs: Title = "h3",
}: ServiceCardProps) {
  // Only real page links make the card clickable; "#" and "/" are placeholders
  const link = href && href !== "#" && href !== "/" ? href : undefined;
  const Wrapper = link ? Link : "div";
  return (
    <Wrapper
      href={link as string}
      className="flex flex-col gap-4 max-md:mt-4 transition-all duration-300 group"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onTouchStart={onHover}
      onTouchEnd={onLeave}
    >
      <div
        className={` ${redtheme ? "2xl:pb-10.5" : "px-0 pt-4 md:p-4 2xl:p-6"} ${bg ?? ""}  rounded-2xl  flex ${iconLeft ? "flex-row items-start" : "flex-col"} max-md:mt-2 first:mt-0 gap-2 lg:gap-4 transition-all  duration-300 group  `}
      >
        <IconBox
          icon={
            <LucideIcon
              name={icon}
              strokeWidth={1}
              className={`${redtheme ? "text-colorred " : "text-primary"} w-[24px] h-[24px] 2xl:w-[32px] 2xl:h-[32px] `}
            />
          }
          bgClass={`${redtheme ? "bg-transparent !w-auto !h-auto 2xl:!w-auto 2xl:!h-auto !justify-start" : (iconbg ?? "bg-[#EEF5FF]")}  rounded-[8px] ${iconLeft ? "shrink-0" : ""}`}
        />
        {/* "contents" keeps the default stacked layout unchanged; iconLeft groups the text beside the icon */}
        <div className={iconLeft ? "flex min-w-0 flex-col gap-2" : "contents"}>
        <Title
          className={`${titleMargin === 0 || iconLeft ? "!mt-0" : "mt-4"}  ${redtheme ? "text-paragraph " : "text-primary lg:mt-4"}   text-24 font-[500] 3xl:!leading-[1.4589]  tracking-[-3%]`}
        >
          {title}
        </Title>
        <p
          className={` ${redtheme ? "text-[#9a9a9a] " : "text-paragraph"} text-18 leading-[1.6] `}
        >
          {description}
        </p>
        {/* highlight */}
        {highlight && (
          <div className="border-l-[2px] border-l-primary">
            <p className="text-18 text-primary px-[10px]">{highlight}</p>
          </div>
        )}
        </div>
      </div>
      {/* always rendered to prevent layout shift */}
      <div
        className={
          // no link: keep the space so cards in a row stay aligned, but show no arrow or line
          arrow ? `ps-4   xl:ps-6 pe-4 ps-4 lg:pe-6 3xl:pe-1 ${link ? "" : "invisible"}` : "hidden"
        }
      >
        <div
          className={`w-fit text-paragraph group-hover:translate-x-0 -translate-x-2 transition-all duration-500 ${
            featured
              ? "opacity-100 translate-x-0"
              : "xl:opacity-0  pointer-events-none"
          }`}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.66699 16H25.3337"
              stroke="#114A9F"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 6.66602L25.3333 15.9993L16 25.3327"
              stroke="#114A9F"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div
          className={`flex flex-col gap-4 border-b pb-5 border-primary transition-opacity duration-400 ${
            featured ? "opacity-100" : "opacity-0 xl:opacity-0"
          }`}
        />
      </div>
    </Wrapper>
  );
}
