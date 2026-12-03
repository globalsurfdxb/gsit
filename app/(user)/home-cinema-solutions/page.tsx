import type { Metadata } from "next";
import Index from "@/app/components/HomeCinemaSolutions/Index";

export const metadata: Metadata = {
    title: "Home Cinema Solutions in Dubai | GS IT",
    description:
        "Home cinema solutions in Dubai. GS IT designs, installs and calibrates 4K/8K visuals, Dolby Atmos audio, smart control and acoustic treatment for private cinemas.",
};

const page = () => {
    return <Index />;
};

export default page;
