"use client";

import Link from "next/link";
import { useBranch } from "@/components/branch/BranchProvider";
import type { CourseCitySeo } from "@/data/course-city-seo";
import { branchLabels, isBranchId } from "@/lib/branch";

export function CourseCityLandings({
  courseSlug,
  cityLandings,
  activeCity,
}: {
  courseSlug: string;
  cityLandings: CourseCitySeo[];
  activeCity?: string;
}) {
  const { branchId } = useBranch();

  // Common mode: hide city pills so both branches are not listed together.
  if (!branchId) return null;

  const filtered = cityLandings.filter((landing) => landing.city === branchId);
  if (filtered.length === 0) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
      <span className="text-ink-400">Available in</span>
      {filtered.map((landing) => {
        const label = isBranchId(landing.city) ? branchLabels[landing.city] : landing.city;
        const href = `/courses/${landing.slug}/${landing.city}`;
        const isActive = activeCity === landing.city;
        return isActive ? (
          <span
            key={landing.city}
            className="rounded-full border border-brand-400/40 bg-brand-600/20 px-3 py-1 font-semibold text-brand-200"
          >
            {label}
          </span>
        ) : (
          <Link
            key={landing.city}
            href={href}
            className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-semibold text-ink-100 transition-colors hover:border-brand-400/50 hover:bg-brand-600/20 hover:text-white"
          >
            {label}
          </Link>
        );
      })}
      {activeCity && (
        <Link
          href={`/courses/${courseSlug}`}
          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-semibold text-ink-100 transition-colors hover:border-brand-400/50 hover:bg-brand-600/20 hover:text-white"
        >
          Course overview
        </Link>
      )}
    </div>
  );
}
