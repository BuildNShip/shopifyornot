import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogPostPath, formatBlogDate } from "../../lib/blog-seo";
import type { BlogPost } from "../../lib/blogs";
import styles from "../../blogs/page.module.css";

export default function PostCard({ post, featured = false, headingLevel = "h3" }: {
    post: BlogPost;
    featured?: boolean;
    headingLevel?: "h2" | "h3";
}) {
    const { author, category, cover, date, description, title, updated } = post.frontmatter;
    const Heading = featured ? "h2" : headingLevel;
    const displayDate = updated ?? date;

    return (
        <article className={featured ? styles.featured : styles.card}>
            {cover && (
                <div className={styles.cover}>
                    <Image
                        src={cover.url}
                        alt={cover.alt}
                        fill
                        // The featured cover is the LCP element on the blog index.
                        preload={featured}
                        fetchPriority={featured ? "high" : undefined}
                        loading={featured ? undefined : "lazy"}
                        sizes={featured
                            ? "(max-width: 640px) calc(100vw - 32px), (max-width: 900px) calc(100vw - 48px), (max-width: 1199px) 50vw, 600px"
                            : "(max-width: 640px) calc(100vw - 32px), (max-width: 790px) calc(100vw - 48px), (max-width: 1143px) 50vw, 370px"}
                    />
                </div>
            )}
            <div className={styles.cardContent}>
                <div className={styles.cardTop}>
                    <p className={styles.label}>{featured ? "Featured guide" : category}</p>
                    <ArrowUpRight aria-hidden="true" size={20} />
                </div>
                <Heading className={styles.cardTitle}>
                    <Link href={blogPostPath(post.slug)}>{title}</Link>
                </Heading>
                {description && <p className={styles.description}>{description}</p>}
                <div className={styles.meta}>
                    {author && <span>{author}</span>}
                    {displayDate && <span>{updated && "Updated "}<time dateTime={displayDate}>{formatBlogDate(displayDate)}</time></span>}
                </div>
            </div>
        </article>
    );
}
