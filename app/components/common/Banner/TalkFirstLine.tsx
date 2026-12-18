import { footerData } from "@/public/data/data";

// "Prefer to talk first? Call … or email …" line under a call-back section's description,
// passed to FooterCtaWithForm as `extra`. Phone and email come from the site's footer contact data.
export default function TalkFirstLine() {
  const { phone, email } = footerData.contact;
  return (
    <p>
      Prefer to talk first? Call{" "}
      <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-primary hover:underline">
        {phone}
      </a>{" "}
      or email{" "}
      <a href={`mailto:${email}`} className="text-primary hover:underline">
        {email}
      </a>
      .
    </p>
  );
}
