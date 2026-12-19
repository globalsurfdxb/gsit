import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";

// Pages most visitors are looking for, offered as a way back in
const LINKS = [
  { text: "IT services", href: "/it-services-dubai" },
  { text: "AV solutions", href: "/audio-video-solutions" },
  { text: "IT AMC in Dubai", href: "/it-amc-dubai" },
  { text: "Cyber security", href: "/cyber-security-solutions-dubai" },
  { text: "Cloud solutions", href: "/cloud-and-ai-solutions" },
  { text: "Server & storage", href: "/server-and-storage" },
];

// Body of the 404 page, shared by app/(user)/not-found.tsx and app/global-not-found.tsx
export default function NotFoundContent() {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="grid justify-items-start gap-5">
          <SectionTag text="Error 404" />
          <HeadingTag as="h1" text={"This page\n could not be found"} highlightLast={4} className="home-banner-heading" />
          <p className="max-w-[52ch] text-18 text-paragraph">
            The link may be out of date, or the page may have moved. Head back to the home page, or tell us what you were looking for and our team will
            point you to it.
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <CustomButton text="Back to home" icon="ArrowRight" bgButton="bg-primary" dark href="/" />
            <CustomButton text="Contact us" icon="" bgButton="bg-white" dark={false} href="/contact-it-services-dubai" />
          </div>
        </div>

        <div className="grid gap-6 rounded-2xl bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff] p-6 lg:p-8">
          <p aria-hidden="true" className="text-[clamp(96px,12vw,180px)] font-normal leading-none tracking-[-0.06em] text-primary">
            404
          </p>
          <div>
            <p className="mb-3 text-[12px] uppercase tracking-[0.06em] text-paragraph">Popular pages</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between gap-3 rounded-[10px] border border-[#e3e8f0] bg-white px-4 py-3 text-16 text-[#111] transition-colors hover:border-[#c9d7f0] hover:text-primary"
                  >
                    {l.text}
                    <ArrowRight strokeWidth={1} aria-hidden className="size-[18px] text-primary transition-transform group-hover:translate-x-[3px]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
