import type { Metadata } from "next";
import { ContactView } from "@/components/contact/ContactView";
import { siteConfig } from "@/config/site";
import { getCourses } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.name} to book a free SAP demo class or career counselling session. Select your preferred branch for local phone and address details.`,
};

export default async function ContactPage() {
  const courses = await getCourses();
  return <ContactView courseOptions={courses.map(({ slug, title }) => ({ slug, title }))} />;
}
