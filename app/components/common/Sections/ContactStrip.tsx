import { contactData } from "@/app/components/common/data";

// GS IT address, hours, phone and email in four columns, e.g. under a page's closing CTA.
// Details come from contactData (common/data.ts), so every page shows the same, current information.
export default function ContactStrip() {
  const columns = [
    { title: "Address", lines: contactData.address },
    { title: "Working Hours", lines: contactData.hours },
    { title: "Call Us", link: { text: contactData.phone, href: contactData.phoneHref } },
    { title: "Mail Us", link: { text: contactData.email, href: contactData.emailHref } },
  ];

  return (
    <section aria-label="Contact details" className="rounded-2xl bg-white py-8 lg:py-10">
      <div className="container grid gap-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.8fr)]">
        {columns.map((c) => (
          <div key={c.title} className="min-w-0">
            <h3 className="text-16 font-medium text-primary lg:text-18">{c.title}</h3>
            <div className="mt-4 text-16 leading-[1.625] text-paragraph lg:text-18">
              {c.lines?.map((l) => (
                <p key={l}>{l}</p>
              ))}
              {c.link && (
                <a href={c.link.href} className="underline underline-offset-2 hover:text-primary">
                  {c.link.text}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
