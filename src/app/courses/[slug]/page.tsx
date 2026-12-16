import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetailView } from "@/components/courses/CourseDetailView";
import { siteConfig } from "@/config/site";
import { getCourseCitySeoList } from "@/data/course-city-seo";
import { getCategory, getCourseBySlug, getCourses, getRelatedCourses } from "@/lib/courses";

function courseSeoFor(slug: string) {
  const bySlug: Record<string, { title: string; description: string; keywords: string[] }> = {
    "sap-sd": {
      title: "SAP SD Training | Sales & Distribution Certification",
      description:
        "Join ASAP Academy’s SAP SD (Sales & Distribution) certification training. Master Order-to-Cash, pricing, delivery & billing on live servers with placement support.",
      keywords: [
        "SAP SD training",
        "SAP SD certification",
        "SAP Sales and Distribution course",
        "Order to Cash SAP training",
      ],
    },
    "sap-s4hana-fundamentals": {
      title: "SAP S/4HANA Training | S/4HANA Fundamentals Course",
      description:
        "Start your SAP career with ASAP Academy’s SAP S/4HANA Fundamentals course. Learn S/4HANA architecture, Fiori navigation, and end-to-end business processes on live systems.",
      keywords: [
        "SAP S/4HANA training",
        "S/4HANA fundamentals",
        "SAP S/4HANA beginners course",
        "S/4HANA certification training",
      ],
    },
    "sap-successfactors": {
      title: "SAP SuccessFactors Training | SAP HCM Cloud Course",
      description:
        "Learn SAP SuccessFactors (Employee Central, Recruiting, Performance) at ASAP Academy. Cloud HR training with live instances, certified mentors, and career guidance.",
      keywords: [
        "SAP SuccessFactors training",
        "SAP HCM course",
        "SAP Employee Central course",
        "SAP cloud HR training",
      ],
    },
  };

  return bySlug[slug] ?? null;
}

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) return {};

  const seo = courseSeoFor(slug);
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

  const seo = courseSeoFor(slug);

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
