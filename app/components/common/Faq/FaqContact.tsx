import { contactData } from "@/app/components/common/data";

// The "Can’t find your question?" line beside an FAQ heading, with the GS IT phone and email as links.
// Turn it on with `contact: true` in the FAQ head data; the number and address come from contactData.
export default function FaqContact() {
  const link = "text-primary hover:underline underline-offset-4";
  return (
    <>
      Can’t find your question? Call{" "}
      <a href={contactData.phoneHref} className={link}>
        {contactData.phone}
      </a>{" "}
      or email{" "}
      <a href={contactData.emailHref} className={link}>
        {contactData.email}
      </a>
      .
    </>
  );
}
