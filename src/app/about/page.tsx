import type { Metadata } from "next";
import { AboutView } from "@/components/about/AboutView";

export const metadata: Metadata = {
  title: "About ASAP Academy | SAP Training Institute",
  description:
    "About ASAP Academy — a trusted SAP training institute. Learn from working consultants with live S/4HANA servers, real projects, and placement support.",
  keywords: ["ASAP SAP training institute", "about ASAP Academy", "best SAP training Tamil Nadu"],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About ASAP Academy | SAP Training Institute",
    description:
      "Premier SAP training institute. Live servers, real projects, and career-focused certification guidance.",
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutView />;
}
