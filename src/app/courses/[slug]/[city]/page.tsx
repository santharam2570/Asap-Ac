import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetailView } from "@/components/courses/CourseDetailView";
import { branches, siteConfig } from "@/config/site";
import {
  courseCitySeoEntries,
  getCourseCitySeo,
  getCourseCitySeoList,
  isCourseCityId,
} from "@/data/course-city-seo";
import { getCategory, getCourseBySlug, getCourses, getRelatedCourses } from "@/lib/courses";

export async function generateStaticParams() {
  return courseCitySeoEntries.map(({ slug, city }) => ({ slug, city }));
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]/[city]">): Promise<Metadata> {
  const { slug, city } = await params;
  const seo = getCourseCitySeo(slug, city);
  if (!seo) return {};

  const path = `/courses/${slug}/${city}`;

  return {
    // Absolute title preserves the matrix ≤60-char SEO title (skips layout template).
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: path,
      type: "website",
      siteName: siteConfig.name,
    },
  };
}

export default async function CourseCityPage({ params }: PageProps<"/courses/[slug]/[city]">) {
  const { slug, city } = await params;
  if (!isCourseCityId(city)) notFound();

  const seo = getCourseCitySeo(slug, city);
  const course = await getCourseBySlug(slug);
  if (!seo || !course) notFound();

  const branch = branches.find((b) => b.id === city);
  const [category, related, allCourses] = await Promise.all([
    getCategory(course.category),
    getRelatedCourses(course),
    getCourses(),
  ]);

  const path = `/courses/${slug}/${city}`;
  const locationLabel = city === "trichy" ? "Trichy" : (branch?.name ?? city);

  return (
    <CourseDetailView
      course={course}
      category={category}
      related={related}
      allCourses={allCourses}
      heading={seo.h1}
      summary={seo.description}
      locationLabel={locationLabel}
      cityLandings={getCourseCitySeoList(slug)}
      activeCity={city}
      schemaName={seo.h1}
      schemaDescription={seo.description}
      schemaPath={path}
      schemaLocation={branch}
    />
  );
}
