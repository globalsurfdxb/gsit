// import Link from "next/link"; // only used by the hidden breadcrumb
import { MapPinCheckInside } from "lucide-react";
import ContactForm from "./ContactForm";
import { formCopy, intro, office } from "./data";
import { toTitleCaseParts } from "@/app/components/common/titleCase";

// "Visit our" + "Dubai office" are one heading in two styled parts: cased together
const [officeLead, officeHighlight] = toTitleCaseParts([office.heading, office.highlight]);

// Blue heading gradient used on this page ("Contact Us", "Visit Our Dubai Office")
const gradient = "w-fit bg-linear-to-r from-[#114a9f] to-[#6d9be3] bg-clip-text pe-[1px] text-transparent";
const heading = "text-[34px] font-normal leading-[1.07] tracking-[-0.01em] lg:text-[46px] 3xl:text-[56px]";
// Two columns from lg, split like the design (668px : 850px at full width)
const columns = "grid gap-10 lg:grid-cols-[minmax(0,668fr)_minmax(0,850fr)] lg:gap-12 xl:gap-16 2xl:gap-[102px]";
const label = "text-16 text-paragraph";
const valueLink = "text-22-medium text text-primary underline-offset-4 hover:underline";
// Line between the two working-hours items, shown once they sit side by side
const hoursDivider =
  "@min-[600px]:before:mx-6 @min-[600px]:before:inline-block @min-[600px]:before:h-8 @min-[600px]:before:w-px @min-[600px]:before:bg-paragraph @min-[600px]:before:align-middle";

// Google "G" mark for the rating
const GoogleMark = () => (
  <svg viewBox="0 0 48 48" className="size-12 shrink-0 lg:size-14 3xl:size-[58px]" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

// Contact page (/contact-it-services-dubai): contact details and enquiry form, then the office and map.
// The left column is a container: emails and working hours spread out only when it is wide enough.
const Index = () => (
  <section className="rounded-2xl bg-white py-82">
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
      <div className={`${columns} items-start`}>
        <div className="@container min-w-0">
          <h1 className={`${heading} ${gradient}`}>{intro.heading}</h1>
          <p className="mt-4 text-18 text-paragraph">{intro.text}</p>

          <div className="mt-8 border-t border-[#ebebeb] pt-8">
            <p className={label}>{intro.phone.label}</p>
            <a href={intro.phone.href} className={`mt-2 inline-block ${valueLink}`}>
              {intro.phone.number}
            </a>
          </div>

          {/* One per row on phones, then two or three across; each column fits its address */}
          <dl className="mt-6 grid gap-x-[30px] gap-y-5 @min-[480px]:grid-cols-[auto_auto] @min-[660px]:grid-cols-[auto_auto_auto]">
            {intro.emails.map((e) => (
              <div key={e.label} className="min-w-0">
                <dt className={label}>{e.label}</dt>
                <dd className="m-0 mt-2">
                  <a href={`mailto:${e.email}`} className={`wrap-anywhere ${valueLink}`}>
                    {e.email}
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10.5 rounded-2xl bg-[#eef0fc] p-4 ">
            <h2 className="text-18 text-primary">{intro.hours.title}</h2>
            <dl className="mt-2.5 grid gap-1 text-18 text-paragraph @min-[600px]:flex @min-[600px]:items-center">
              {intro.hours.items.map((h, i) => (
                <div key={h.label} className={i > 0 ? hoursDivider : undefined}>
                  <dt className="inline font-medium">{h.label}</dt> <dd className="m-0 inline">: {h.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* lg: less padding, so the narrow form column still fits two fields per row */}
        <div className="min-w-0 rounded-2xl bg-[#f7f8fd] p-5 sm:p-8 lg:p-6 xl:p-8 2xl:px-[42px] 2xl:pb-11 2xl:pt-10">
          <ContactForm copy={formCopy} />
        </div>
      </div>

      {/* Office and map */}
      <div className={`${columns} mt-16 md:mt-20 lg:mt-28 2xl:mt-36 3xl:mt-[196px]`}>
        <div className="min-w-0">
          <h2 className={heading}>
            <span className={`block ${gradient}`}>{officeLead}</span>
            <span className={`block ${gradient}`}>{officeHighlight}</span>
          </h2>

          <div className="mt-10 flex gap-4 lg:mt-[60px]">
            <span className="grid size-8 shrink-0 place-items-center rounded-md bg-[#eef5ff] text-primary">
              <MapPinCheckInside strokeWidth={1.25} className="size-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <address className="not-italic">
                <span className={`mb-1 block ${label}`}>{office.label}</span>
                {office.address.map((line) => (
                  <span key={line} className="block text-18 !leading-[1.78] text-primary">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-6 text-pretty text-16 font-semibold text-paragraph lg:mt-8">{office.note}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6 lg:mt-13 3xl:gap-x-20">
            {office.stats.map((s) => (
              <div key={s.label} className="flex items-center gap-4">
                {s.google && <GoogleMark />}
                <p className="text-18 !leading-[1.65] text-paragraph">
                  <span className="block">{s.value}</span>
                  <span className="block">{s.label}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-2xl bg-[#eef1f5] md:min-h-[420px] lg:min-h-[480px] 3xl:min-h-[532px]">
          <iframe
            title="GS IT office at SIT Tower, Dubai Silicon Oasis, on Google Maps"
            src={office.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Index;
