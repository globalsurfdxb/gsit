import type { Metadata } from "next";
import ThankYou from "@/app/components/ThankYou/Index";

export const metadata: Metadata = {
    title: "Thank you | GS IT",
    description: "Your submission is in. A GS IT representative will contact you by phone or email shortly.",
    // Only reached after a form submission, so keep it out of search results
    robots: { index: false, follow: false },
};

const page = () => {
    return <ThankYou />;
};

export default page;
