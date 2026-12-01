import type { Metadata } from "next";
import NotFoundContent from "@/app/components/common/NotFound/NotFoundContent";

export const metadata: Metadata = {
  title: "Page not found | GS IT",
  description: "The page you are looking for could not be found.",
};

// Shown inside the site layout when a page calls notFound(),
// e.g. an unknown /[slug] or a product slug that isn't in its registry
export default function NotFound() {
  return <NotFoundContent />;
}
