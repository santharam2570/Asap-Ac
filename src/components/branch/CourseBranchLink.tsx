"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { useBranch } from "@/components/branch/BranchProvider";
import { ButtonShine, buttonClasses } from "@/components/ui/Button";

type LinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick">;

/**
 * Link to a course or courses listing. If no branch is selected yet,
 * opens the branch modal first; after a branch is chosen, navigates to `href`.
 */
export function CourseBranchLink({
  href,
  children,
  onClick,
  ...props
}: LinkProps & {
  href: string;
  children: ReactNode;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { branchId, requestCourseNavigation } = useBranch();

  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (branchId) return;
        e.preventDefault();
        requestCourseNavigation(href);
      }}
    >
      {children}
    </Link>
  );
}

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "white";
type ButtonSize = "sm" | "md" | "lg";

/** Button-styled course link that gates navigation behind branch selection. */
export function CourseButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} & Omit<LinkProps, "className" | "href" | "children">) {
  return (
    <CourseBranchLink href={href} className={buttonClasses(variant, size, className)} {...props}>
      {variant !== "outline" && variant !== "ghost" && <ButtonShine />}
      {children}
    </CourseBranchLink>
  );
}
