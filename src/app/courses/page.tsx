import type { Metadata } from "next";
import { CoursesPageView } from "@/components/courses/CoursesPageView";
import { getCategories, getCourses } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Comprehensive SAP Courses & Certification Training",
  description:
    "Master every major SAP module—from FICO, MM, and SD to ABAP, S/4HANA, and SuccessFactors. Taught by certified implementation consultants on 100% live server access, with real-time project labs and dedicated placement support at ASAP Academy.",
};

export default async function CoursesPage() {
  const [courses, categories] = await Promise.all([getCourses(), getCategories()]);
  return <CoursesPageView courses={courses} categories={categories} />;
}
