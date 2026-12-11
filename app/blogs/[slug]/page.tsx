import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogShareButton } from "@/components/blog/BlogShareButton";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { blogPosts, getBlogPostBySlug } from "@/data/blogs";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Blog not found | Movies Sanitary & Tiles Trade Link" };
  }

  return {
    title: `${post.title} | Movies Sanitary & Tiles Trade Link`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      ...(post.image.startsWith("https://") ? { images: [post.image] } : {}),
    },
  };
}

function formatPublishedDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const otherPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 5);

  return (
    <main>
      <SiteHeader />
      <section className="blog-article-section">
        <div className="shell">
          <Breadcrumbs
            items={[
              { label: "Blogs", href: "/blogs" },
              { label: post.title },
            ]}
          />
          <div className="blog-article-layout">
            <article className="blog-article">
              <Link href="/blogs" className="blog-back-link">
                <span aria-hidden="true">←</span> All Blogs
              </Link>
              <p className="blog-article-category">{post.category}</p>
              <h1>{post.title}</h1>
              <div className="blog-article-meta">
                <time dateTime={post.publishedAt}>
                  {formatPublishedDate(post.publishedAt)}
                </time>
                <span>{post.readingMinutes} min read</span>
                <BlogShareButton title={post.title} />
              </div>
              <div className="blog-article-image">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 66vw"
                />
              </div>
              <p className="blog-article-intro">{post.introduction}</p>
              <nav className="blog-table-of-contents" aria-label="In this guide">
                <h2>In this guide</h2>
                <ul>
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.heading}</a>
                    </li>
                  ))}
                  <li>
                    <a href="#blog-faqs">Frequently asked questions</a>
                  </li>
                </ul>
              </nav>
              <div className="blog-article-body">
                {post.sections.map((section) => (
                  <section key={section.id} id={section.id}>
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.bullets && (
                      <ul>
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
              <section className="blog-faqs" id="blog-faqs">
                <h2>Frequently asked questions</h2>
                {post.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </section>
              <section className="blog-product-cta">
                <div>
                  <p className="eyebrow">RELATED PRODUCTS</p>
                  <h2>Ready to compare options?</h2>
                  <p>
                    Explore our {post.category.toLowerCase()} range or contact
                    the team about product details and availability.
                  </p>
                </div>
                <Link
                  href={`/products/${post.categoryId}`}
                  className="button button-copper"
                >
                  Explore {post.category} <Icon name="arrow" size={17} />
                </Link>
              </section>
            </article>
            <aside className="blog-sidebar">
              <h2>Other Blogs</h2>
              <div className="blog-sidebar-list">
                {otherPosts.map((otherPost) => (
                  <Link
                    href={`/blogs/${otherPost.slug}`}
                    className="blog-sidebar-card"
                    key={otherPost.slug}
                  >
                    <span className="blog-sidebar-image">
                      <Image
                        src={otherPost.image}
                        alt=""
                        fill
                        sizes="120px"
                      />
                    </span>
                    <span className="blog-sidebar-title">
                      {otherPost.title}
                    </span>
                  </Link>
                ))}
              </div>
              <Link href="/blogs" className="blog-sidebar-all">
                View all blogs <Icon name="arrow" size={16} />
              </Link>
            </aside>
          </div>
        </div>
      </section>
      <SiteFooter />
      <FloatingActions />
    </main>
  );
}
