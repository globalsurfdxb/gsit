import Image from "next/image";
import SectionTag from "@/app/components/common/SectionTag";
import CustomButton from "@/app/components/common/CustomButton";
import ArticleList from "./Sections/ArticleList";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

import {
  articles,
  categories,
  ctaData,
  featuredArticle,
  featuredData,
  formatArticleDate,
  headerData,
  listData,
} from "./data";

import { toTitleCase } from "@/app/components/common/titleCase";
const ARROW = "/assets/images/icons/fullarrow.svg";

// Blog listing: intro, featured article, filterable article grid, then a CTA.
const Index = () => (
  // One white card for the whole page, like the other sections on the site
  <div className="rounded-2xl bg-white">
    {/* Intro: heading on the left, summary on the right (stacks on mobile) */}
    <section className="pt-82   pb-10 2xl:pb-[76px]">
      <div className="container">
        <SectionHeader data={headerData} variant="default" headingAs="h1" subtitleClass="max-w-[53ch]" />
      </div>
    </section>

    {/* Featured article */}
    <section className="pb-52">
      <div className="container">
        <div className="grid grid-cols-1 gap-6 rounded-2xl bg-bgF5F9FC p-4 md:p-10.5 lg:grid-cols-2 lg:gap-10 3xl:gap-[103px]">
          <div className="order-2 flex flex-col lg:order-1 lg:py-2">
            <span className="w-fit rounded-sm bg-white px-1.5 py-1 text-[14px] leading-[1] font-medium uppercase text-primary">
              {featuredArticle.type ?? "Blog"}
            </span>
            <p className="mt-4 2xl:mt-6.5 text-16 !leading-[1.375] uppercase tracking-[6%] text-primary">
              {featuredArticle.category} . <time dateTime={featuredArticle.date}>{formatArticleDate(featuredArticle.date)}</time>
            </p>
            <h2 className="mt-4 2xl:mt-6 text-32 font-medium tracking-[-3%] text-primary lg:max-w-[32ch]">{toTitleCase(featuredArticle.title)}</h2>
            <p className="mt-4 2xl:mt-6 text-18 text-paragraph lg:max-w-[52ch]">{featuredArticle.excerpt}</p>
            <div className="pt-6 lg:mt-auto">
              <CustomButton text={featuredData.cta} href={featuredArticle.href} dark icon={ARROW} />
            </div>
          </div>
          <div className="order-1 aspect-[5/3.3078] overflow-hidden rounded-xl lg:order-2">
            <Image
              src={featuredArticle.image}
              alt={featuredArticle.title}
              width={1525}
              height={914}
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>

    {/* The featured article is only shown in the card above, not again in the list */}
    <ArticleList data={listData} categories={categories} articles={articles.filter((a) => a !== featuredArticle)} />

    {/* CTA: beige card, specialist photo on the right */}
    <section className="pb-82">
      <div className="container">
        <div className="relative flex flex-col overflow-hidden rounded-2xl bg-[#F9F5F2] lg:min-h-[420px] lg:flex-row lg:items-center">
          <div className="relative z-[1] p-6 md:p-10 lg:w-[62%] lg:px-10.5 lg:py-[110px]">
            <SectionTag text={ctaData.tag} />
            <h2 className="mt-4 md:mt-6.5 text-heading text-primary md:whitespace-pre-line">{toTitleCase(ctaData.heading)}</h2>
            <p className="mt-4 2xl:mt-6 text-18 text-paragraph ">{ctaData.description}</p>
            <div className="pt-6 md:pt-8">
              <CustomButton text={ctaData.cta} href={ctaData.ctaHref} dark icon={ARROW} />
            </div>
          </div>
          <div className="relative aspect-[6/5] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[42%]">
            <Image
              src={ctaData.image}
              alt={ctaData.imageAlt}
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-top lg:object-center"
            />
            {/* Blend the photo's left edge into the card colour on desktop */}
            <div className="absolute inset-y-0 left-0 hidden w-1/4 bg-linear-to-r from-[#F9F5F2] to-transparent lg:block" />
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Index;
