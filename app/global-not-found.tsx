import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "./components/common/Layout/Footer";
import Header from "./components/common/Layout/Header";
import LenisProvider from "./components/common/Layout/LenisProvider";
import PopupHost from "@/app/components/common/popup/PopupHost";
import NotFoundContent from "@/app/components/common/NotFound/NotFoundContent";
import "./globals.css";

// 404 for URLs that match no route, including product slugs missing from a registry (dynamicParams = false).
// The app has two root layouts, (user) and (admin), so this page renders its own document; it repeats the
// (user) layout so the header and footer match the rest of the site. Enabled by experimental.globalNotFound.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Page not found | GS IT",
  description: "The page you are looking for could not be found.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full" style={{ backgroundColor: "#F6F4F2" }}>
        <LenisProvider>
          <div className="mx-4 flex flex-col gap-6 md:gap-6.5 lg:mx-8 lg:gap-8">
            <Header />
            <NotFoundContent />
          </div>
          <Footer />
          <PopupHost />
        </LenisProvider>
      </body>
    </html>
  );
}
