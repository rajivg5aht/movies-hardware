import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/data/blogs";
import { Icon } from "@/components/ui/Icon";

export function BlogCard({
  post,
  compact = false,
  priority = false,
}: {
  post: BlogPost;
  compact?: boolean;
  priority?: boolean;
}) {
  return (
    <article className={`blog-card${compact ? " blog-card-compact" : ""}`}>
      <Link href={`/blogs/${post.slug}`} className="blog-card-link">
        <div className="blog-card-image">
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, 33vw"
            priority={priority}
          />
        </div>
        <div className="blog-card-content">
          {!compact && (
            <div className="blog-card-meta">
              <span>{post.category}</span>
              <span>{post.readingMinutes} min read</span>
            </div>
          )}
          {compact ? <h3>{post.title}</h3> : <h2>{post.title}</h2>}
          {!compact && <p>{post.excerpt}</p>}
          {!compact && (
            <span className="blog-card-read-link">
              Read article <Icon name="arrow" size={16} />
            </span>
          )}
        </div>
      </Link>
    </article>
  );
}
