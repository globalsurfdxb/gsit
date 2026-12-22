import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "../components/common/Layout/Footer";
import Header from "../components/common/Layout/Header"; 
import LenisProvider from "../components/common/Layout/LenisProvider";
import "../globals.css";
import PopupHost from "@/app/components/common/popup/PopupHost";
import ScrollToTop from "../components/common/Layout/ScrollToTop";
import { siteRobots } from "@/app/components/common/site";
import BusinessJsonLd from "@/app/components/common/BusinessJsonLd";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Best IT Solutions Company in Dubai for Growth & Efficiency | GS IT",
  description: "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions. Call us for free consultations on IT services.",
  // Pages without their own robots value: noindex until go-live (ALLOW_INDEXING in common/site.ts)
  robots: siteRobots(undefined),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full    " style={{ backgroundColor: '#F6F4F2' }}>
          {/* GS IT ProfessionalService schema, once per page (not on blogs, Contact Us or store pages) */}
          <BusinessJsonLd />
          <LenisProvider>
            {/* Locked (inert) while the enquiry popup is open; PopupHost stays outside it */}
            <div id="site-content">
            <div className=" ">
              <div className="  flex flex-col mx-4 lg:mx-8 gap-6 md:gap-6.5 lg:gap-8 ">
                <Header />
                 {children}
              </div>

            </div>
              <Footer />
            </div>
              <ScrollToTop />
              <PopupHost />
              </LenisProvider> 

          
        </body>
    </html>
  );
}
