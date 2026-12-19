// import Link from "next/link"; // only used by the hidden breadcrumb
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";
import ContactForm from "./ContactForm";
import { intro, office, socials } from "./data";
import { toTitleCaseParts } from "@/app/components/common/titleCase";

// "Visit our" + "Dubai office" are one heading in two styled parts: cased together
const [officeLead, officeHighlight] = toTitleCaseParts([office.heading, office.highlight]);

// Blue heading gradient used on this page ("Contact Us", "Social")
const gradient = "bg-linear-to-r from-[#114a9f] to-[#6d9be3] bg-clip-text pe-[1px] text-transparent";
const heading = "text-[34px] font-normal leading-[1.15] tracking-[-0.03em] lg:text-[46px] 3xl:text-[56px] ";
const iconBox = "grid size-8 shrink-0 place-items-center rounded-md bg-[#eef5ff] text-primary";
const textLink = "text-primary underline underline-offset-4 hover:no-underline";

// Google "G" mark for the rating
const GoogleMark = () => (
  <svg viewBox="0 0 48 48" className="size-12 shrink-0 lg:size-14" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

// Contact page (/contact-it-services-dubai): contact details and enquiry form, office and map, social links
const Index = () => (
  <section className="rounded-2xl bg-white pb-82 pt-8 lg:pt-10">
    <div className="container">
      {/* Breadcrumb hidden for now; uncomment to show it again
<nav aria-label="Breadcrumb" className="flex items-center gap-2 text-16">
        <Link href="/" className="text-paragraph/60 hover:text-primary">
          Home
        </Link>
        <span aria-hidden="true" className="text-paragraph/40">
          /
        </span>
        <span aria-current="page" className="text-primary">
          Contact Us
        </span>
      </nav> */}

      {/* Contact details and form */}
      <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-2 lg:gap-16 lg:gap-16 2xl:gap-[102px]">
        <div className="min-w-0">
          <h1 className={`${heading} w-fit ${gradient}`}>{intro.heading}</h1>
          <p className="mt-4 max-w-[60ch] text-18 text-paragraph ">{intro.text}</p>

          <div className="mt-52 border-b border-[#d3d3d3] pb-4">
            <h2 className="flex items-center gap-4 text-24 font-normal text-primary">
              <span className={iconBox}>
                <Phone strokeWidth={1.25} className="size-4" aria-hidden />
              </span>
              Phone
            </h2>
            <a href={intro.phone.href} className={`mt-4 inline-block text-18-medium ${textLink}`}>
              {intro.phone.number}
            </a>
            <p className="mt-1 2xl:mt-0 text-16 text-paragraph 2xl:!leading-[1.625]">{intro.phone.hours}</p>
          </div>

          <div className="mt-4 lg:mt-10">
            <h2 className="flex items-center gap-4 text-24 font-normal text-primary">
              <span className={iconBox}>
                <Mail strokeWidth={1.25} className="size-4" aria-hidden />
              </span>
              Email
            </h2>
            <dl className="mt-4 items-center grid grid-cols-[minmax(0,140px)_minmax(0,1fr)] gap-x-6 gap-y-6 2xl:gap-y-[29px] sm:grid-cols-[230px_minmax(0,1fr)]">
              {intro.emails.map((e) => (
                <div key={e.label} className="contents">
                  <dt className="text-18 text-paragraph">{e.label}</dt>
                  <dd className="m-0 min-w-0 break-words">
                    <a href={`mailto:${e.email}`} className={`text-18-medium ${textLink}`}>
                      {e.email}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="min-w-0">
          <ContactForm />
        </div>
      </div>

      {/* Office and map */}
      <div className="mt-6 grid gap-10 border-t border-[#d3d3d3] pt-6 lg:pt-10.5 lg:mt-20 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <h2 className={heading}>
            <span className="bg-linear-to-r from-[#114a9f] to-[#6d9be3] bg-clip-text text-transparent">{officeLead} </span><br></br>
            <span className="bg-linear-to-r from-[#114a9f] to-[#6d9be3] bg-clip-text text-transparent">{officeHighlight}</span>
          </h2> 
          

          <div className="mt-52 flex gap-4">
            <span className={iconBox}>
              <MapPin strokeWidth={1.25} className="size-4" aria-hidden />
            </span>
            <address className="not-italic">
              <span className="block text-16 text-paragraph">Office</span>
              {office.address.map((line) => (
                <span key={line} className="  block max-w-[52ch] text-18-medium leading-[1.7] text-primary lg:text-18">
                  {line}
                </span>
              ))}
            </address>
          </div>

          <div className="mt-52 flex flex-wrap items-center gap-x-16 gap-y-6">
            {office.stats.map((s) => (
              <div key={s.label} className="flex items-center gap-4">
                {s.google && <GoogleMark />}
                <p className="  text-paragraph  ">
                  <span className="block text-18-medium">{s.value}</span>
                  <span className="block text-18">{s.label}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-2xl bg-[#eef1f5] lg:min-h-[480px]">
          <iframe
            title="GS IT office at SIT Tower, Dubai Silicon Oasis, on Google Maps"
            src={office.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>

      {/* Social */}
      <div className="mt-6 grid gap-1 border-t border-[#d3d3d3] pt-4 lg:pt-10 lg:mt-20 lg:grid-cols-2 lg:gap-12">
        <h2 className={`${heading} w-fit self-start ${gradient}`}>Social</h2>
        <ul className="grid">
          {socials.map((s) => (
            <li key={s.name} className="border-b border-[#d3d3d3] last:border-0">
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4  py-5 lg:py-6 lg:pt-6 lg:pb-2"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-md border border-[#e3e8f0] bg-white" style={{ color: s.color }}>
                  <SvgIcon markup={s.icon} className="size-4 fill-current stroke-none" />
                </span>
                <span className="flex-1 text-24-medium text-primary lg:text-24">{s.name}</span>
                <span className="grid size-10 shrink-0 place-items-center rounded-md bg-linear-to-br from-[#1a2e6e] to-[#1a3fa0] text-white transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight strokeWidth={1.25} className="size-5 transition-transform duration-300 group-hover:rotate-45" aria-hidden />
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Index;
