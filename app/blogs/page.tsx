import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
    blogDescription, blogImage, blogPath, blogPostPath, blogTitle, siteUrl,
} from "../lib/blog-seo";
import { getAllBlogPosts } from "../lib/blogs";
import { blogCategoryPath, groupPostsByCategory } from "../lib/blog-categories";
import JsonLd from "../components/JsonLd";
import PostCard from "../components/blog/PostCard";
import CategoryNav from "../components/blog/CategoryNav";
import BlogSearch from "../components/blog/BlogSearch";
import { pageSchema, organizationId } from "../lib/site-schema";
import styles from "./page.module.css";

const title = `${blogTitle} | ShopifyOrNot`;

/** Posts shown per category on the index; the rest are on the category page. */
const POSTS_PER_CATEGORY = 3;

export const metadata: Metadata = {
    title,
    description: blogDescription,
    keywords: [],
    alternates: {
        canonical: blogPath,
        types: { "application/rss+xml": [{ url: "/feed.xml", title: "ShopifyOrNot blog" }] },
    },
    openGraph: {
        type: "website",
        url: blogPath,
        title,
        description: blogDescription,
        siteName: "ShopifyOrNot",
        images: [blogImage],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description: blogDescription,
        images: [blogImage.url],
    },
};

export default async function BlogsPage() {
    const posts = await getAllBlogPosts();
    const featured = posts.find(({ frontmatter }) => frontmatter.featured);
    const remainingPosts = posts.filter((post) => post !== featured);

    const groups = groupPostsByCategory(remainingPosts);
    // Structured data lists the posts this page actually shows.
    const listedPosts = groups.flatMap((group) => group.posts.slice(0, POSTS_PER_CATEGORY));
    const orderedPosts = featured ? [featured, ...listedPosts] : listedPosts;

    return (
        <div className={styles.page}>
            <JsonLd graph={[{
                "@type": "CollectionPage",
                ...pageSchema(blogPath, blogTitle, blogDescription),
                publisher: { "@id": organizationId },
                mainEntity: {
                    "@type": "ItemList",
                    itemListElement: orderedPosts.map((post, index) => ({
                        "@type": "ListItem",
                        position: index + 1,
                        name: post.frontmatter.title,
                        url: new URL(blogPostPath(post.slug), siteUrl).href,
                    })),
                },
            }]} />
            <header className={styles.header}>
                <p className={styles.eyebrow}>ShopifyOrNot Blog</p>
                <h1>{blogTitle}</h1>
                <p className={styles.description}>{blogDescription}</p>
            </header>

            <BlogSearch />

            <CategoryNav groups={groups} />

            {featured && <PostCard post={featured} featured />}

            {groups.map(({ id, title, posts }) => (
                <section key={id} aria-labelledby={id} className={styles.articles}>
                    <div className={styles.sectionHead}>
                        <h2 id={id}>{title}</h2>
                        {posts.length > POSTS_PER_CATEGORY && (
                            <Link href={blogCategoryPath(id)} className={styles.viewAll}>
                                View all {posts.length}<ArrowRight aria-hidden="true" size={16} />
                            </Link>
                        )}
                    </div>
                    <div className={styles.grid}>
                        {posts.slice(0, POSTS_PER_CATEGORY).map((post) => <PostCard key={post.slug} post={post} />)}
                    </div>
                    {posts.length > POSTS_PER_CATEGORY && (
                        <Link href={blogCategoryPath(id)} className={styles.viewAllButton}>
                            See all {posts.length} in {title}
                            <ArrowRight aria-hidden="true" size={16} />
                        </Link>
                    )}
                </section>
            ))}
        </div>
    );
}
