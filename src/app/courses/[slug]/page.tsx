import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetailView } from "@/components/courses/CourseDetailView";
import { siteConfig } from "@/config/site";
import { getCourseCitySeoList } from "@/data/course-city-seo";
import { getCategory, getCourseBySlug, getCourses, getRelatedCourses } from "@/lib/courses";

/** SEO overrides for priority course landing pages only. */
const courseSeoOverrides: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  "sap-sd": {
    title: "SAP SD Training Coimbatore | Sales & Distribution Certification",
    description:
      "Join ASAP Academy’s SAP SD (Sales & Distribution) certification training in Coimbatore & Trichy. Master Order-to-Cash, pricing, delivery & billing on live servers with placement support.",
    keywords: [
      "SAP SD training Coimbatore",
      "SAP SD certification",
      "SAP Sales and Distribution course",
      "SAP SD course Trichy",
      "Order to Cash SAP training",
      "SAP SD institute Tamil Nadu",
    ],
  },
  "sap-s4hana-fundamentals": {
    title: "SAP S/4HANA Training Coimbatore | S/4HANA Fundamentals Course",
    description:
      "Start your SAP career with ASAP Academy’s SAP S/4HANA Fundamentals course in Coimbatore & Trichy. Learn S/4HANA architecture, Fiori navigation, and end-to-end business processes on live systems.",
    keywords: [
      "SAP S/4HANA training",
      "S/4HANA fundamentals Coimbatore",
      "SAP S/4HANA course Trichy",
      "SAP S/4HANA beginners course",
      "SAP ERP training Coimbatore",
      "S/4HANA certification training",
    ],
  },
  "sap-successfactors": {
    title: "SAP SuccessFactors Training | SAP HCM Cloud Course Trichy & Coimbatore",
    description:
      "Learn SAP SuccessFactors (Employee Central, Recruiting, Performance) at ASAP Academy in Trichy & Coimbatore. Cloud HR training with live instances, certified mentors, and career guidance.",
    keywords: [
      "SAP SuccessFactors training",
      "SAP HCM course Trichy",
      "SuccessFactors training Coimbatore",
      "SAP Employee Central course",
      "SAP cloud HR training",
      "SuccessFactors certification India",
    ],
  },
};

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) return {};

  const seo = courseSeoOverrides[slug];
  if (!seo) {
    return {
      title: `${course.title} Training`,
      description: course.summary,
    };
  }

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: `/courses/${slug}` },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `/courses/${slug}`,
      type: "website",
      siteName: siteConfig.name,
    },
  };
}

export default async function CourseDetailPage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const [category, related, allCourses] = await Promise.all([
    getCategory(course.category),
    getRelatedCourses(course),
    getCourses(),
  ]);

  const seo = courseSeoOverrides[slug];

  return (
    <CourseDetailView
      course={course}
      category={category}
      related={related}
      allCourses={allCourses}
      cityLandings={getCourseCitySeoList(slug)}
      schemaName={seo?.title}
      schemaDescription={seo?.description}
    />
  );
}
