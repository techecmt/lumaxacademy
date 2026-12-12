import type { Metadata } from "next";
import JsonLd from "../../_components/JsonLd";
import { courseJsonLd, courseSeoBySlug } from "../../data/seo";
import LandingContent from "./LandingContent";

const seo = courseSeoBySlug["barista-arts"];

export const metadata: Metadata = {
  title: "Barista Course Singapore — Certificate in Barista Arts",
  description:
    "Train as a café-ready barista in 12 weekends at our Beach Road campus. Espresso, milk steaming, and latte art across 36 hands-on contact hours. No experience needed — request the next intake dates.",
  // Paid-traffic landing page: keep it out of the index and point search
  // equity at the canonical course page instead of competing with it.
  robots: { index: false, follow: true },
  alternates: { canonical: "/courses/barista-arts" },
  openGraph: {
    url: "/lp/barista-arts",
    title: "Barista Course Singapore — Certificate in Barista Arts",
    description:
      "Hands-on barista training in Singapore: espresso, milk steaming, and latte art across 36 contact hours. Weekend classes at Beach Road, near Bugis MRT.",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={courseJsonLd(seo)} />
      <LandingContent />
    </>
  );
}
