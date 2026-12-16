"use client";

import { Suspense } from "react";
import { useBranch } from "@/components/branch/BranchProvider";
import { CourseCard } from "@/components/courses/CourseCard";
import { CourseExplorer } from "@/components/courses/CourseExplorer";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { areaPhrase, locationPhrase } from "@/lib/branch";
import type { Category, Course } from "@/types/course";

export function CoursesPageView({
  courses,
  categories,
}: {
  courses: Course[];
  categories: Category[];
}) {
  const { branchId, label } = useBranch();
  const place = locationPhrase(branchId);

  const heroDescription = branchId
    ? `Looking for the best SAP training institute in ${place}? Master every major SAP module—from FICO, MM, and SD to ABAP, S/4HANA, and SuccessFactors. Taught by certified implementation consultants on 100% live server access, with real-time project labs and dedicated placement support at ASAP Academy.`
    : "Master every major SAP module—from FICO, MM, and SD to ABAP, S/4HANA, and SuccessFactors. Taught by certified implementation consultants on 100% live server access, with real-time project labs and dedicated placement support at ASAP Academy. Select your branch for local contact details.";

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Courses" }]}
        title={
          <>
            Comprehensive <span className="text-brand-400">SAP Courses</span> &amp; Certification Training
            {branchId ? (
              <>
                {" "}
                in {label}
              </>
            ) : null}
          </>
        }
        description={heroDescription}
      />

      <section className="py-14 sm:py-20">
        <Container>
          <Suspense
            fallback={
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {courses.map((course) => (
                  <CourseCard key={course.slug} course={course} />
                ))}
              </div>
            }
          >
            <CourseExplorer courses={courses} categories={categories} />
          </Suspense>
        </Container>
      </section>

      <CtaBanner
        title="Not sure which SAP module matches your career goals?"
        description={
          branchId
            ? `Visit ${areaPhrase(branchId)}, or book a free 1-on-1 demo and career counselling session with an active SAP consultant.`
            : "Book a free 1-on-1 demo and career counselling session with an active SAP consultant. Select your branch for local centre details."
        }
      />
    </>
  );
}
