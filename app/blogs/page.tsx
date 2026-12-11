import type { Metadata } from "next";
import { BlogCard } from "@/components/blog/BlogCard";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { blogPosts } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blogs & Product Guides | Movies Sanitary & Tiles Trade Link",
  description:
    "Practical guides for choosing tiles, bathroom fittings, sanitaryware, plumbing pipes and water pumps.",
};

export default function BlogsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="blog-list-hero">
        <div className="shell">
          <Breadcrumbs items={[{ label: "Blogs" }]} />
          <div className="blog-list-intro">
            <p className="eyebrow">PRODUCT GUIDES</p>
            <h1>Blogs</h1>
            <p>
              Straightforward advice to help you compare products and plan your
              next home, plumbing or construction project.
            </p>
          </div>
        </div>
      </section>
      <section className="section blog-list-section">
        <div className="shell blog-list-grid">
          {blogPosts.map((post, index) => (
            <BlogCard
              key={post.slug}
              post={post}
              priority={index === 0}
            />
          ))}
        </div>
      </section>
      <SiteFooter />
      <FloatingActions />
    </main>
  );
}
