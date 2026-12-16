"use client";

import { BlogCard } from "@/components/blog/BlogCard";
import { useBranch } from "@/components/branch/BranchProvider";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { locationPhrase } from "@/lib/branch";
import type { BlogPost } from "@/types/blog";

export function BlogPageView({ posts }: { posts: BlogPost[] }) {
  const { branchId, label } = useBranch();
  const place = locationPhrase(branchId);

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Blog" }]}
        title={
          <>
            SAP Career Guides &amp; <span className="text-brand-400">Insights</span>
          </>
        }
        description={
          branchId
            ? `Practical advice from working SAP consultants: choosing the right module, building job-ready skills and preparing for your first SAP role in ${place} and beyond.`
            : "Practical advice from working SAP consultants: choosing the right module, building job-ready skills and preparing for your first SAP role."
        }
      />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 120} className="h-full">
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        description={
          branchId
            ? `Book a free demo at our ${label} centre, or talk to our SAP mentors about the right course for you.`
            : "Book a free demo class and talk to our SAP mentors about the right course for you."
        }
      />
    </>
  );
}
