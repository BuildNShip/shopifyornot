import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
    blogDescription, blogImage, blogPath, blogPostPath, blogTitle, formatBlogDate, siteUrl,
} from "../lib/blog-seo";
import { getAllBlogPosts, type BlogPost } from "../lib/blogs";
import JsonLd from "../components/JsonLd";
import { pageSchema, organizationId } from "../lib/site-schema";
import styles from "./page.module.css";

const title = `${blogTitle} | ShopifyOrNot`;

const categorySections = [
    { id: "shopify-updates", title: "Shopify Updates" },
    { id: "store-playbooks", title: "Store Playbooks" },
    { id: "merchant-stories", title: "Merchant Stories" },
    { id: "apps-and-builders", title: "Apps & Builders" },
    { id: "gst-pro-guides", title: "GST Pro Guides" },
    { id: "gst-for-shopify-sellers", title: "GST for Shopify Sellers" },
    { id: "pixi-guides", title: "Pixi Guides" },
    { id: "bfcm-guides", title: "BFCM Guides" },
    { id: "discount-guides", title: "Discount Guides" },
    { id: "shopify-flow-email-guides", title: "Shopify Flow Email Guides" },
    { id: "loyalty-program-guides", title: "Loyalty Program Guides" },
    { id: "customer-retention-guides", title: "Customer Retention Guides" },
    { id: "size-chart-guides", title: "Size Chart Guides" },
    { id: "preorder-restock-guides", title: "Pre-order & Restock Guides" },
    { id: "countdown-timer-guides", title: "Countdown Timer Guides" },
    { id: "privacy-consent-guides", title: "Privacy & Consent Guides" },
    { id: "whatsapp-commerce", title: "WhatsApp Commerce" },
];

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

function PostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
    const { author, category, cover, date, description, title, updated } = post.frontmatter;
    const Heading = featured ? "h2" : "h3";
    const displayDate = updated ?? date;

    return (
        <article className={featured ? styles.featured : styles.card}>
            {cover && (
                <div className={styles.cover}>
                    <Image
                        src={cover.url}
                        alt={cover.alt}
                        fill
                        // The featured cover is the LCP element on this page.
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

export default async function BlogsPage() {
    const posts = await getAllBlogPosts();
    const featured = posts.find(({ frontmatter }) => frontmatter.featured);
    const remainingPosts = posts.filter((post) => post !== featured);

    const groups = categorySections.map((section) => ({
        ...section,
        posts: remainingPosts.filter(({ frontmatter }) => frontmatter.category === section.title),
    })).filter((section) => section.posts.length);
    const otherPosts = remainingPosts.filter(({ frontmatter }) =>
        !categorySections.some(({ title }) => title === frontmatter.category));
    if (otherPosts.length) {
        groups.push({ id: "more-articles", title: "More articles", posts: otherPosts });
    }
    const listedPosts = groups.flatMap((group) => group.posts);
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

            <nav className={styles.categories} aria-label="Blog categories">
                <ul>
                    {groups.map(({ id, title }) => (
                        <li key={id}><a href={`#${id}`}>{title}</a></li>
                    ))}
                </ul>
            </nav>

            {featured && <PostCard post={featured} featured />}

            {groups.map(({ id, title, posts }) => (
                <section key={id} aria-labelledby={id} className={styles.articles}>
                    <h2 id={id}>{title}</h2>
                    <div className={styles.grid}>
                        {posts.map((post) => <PostCard key={post.slug} post={post} />)}
                    </div>
                </section>
            ))}
        </div>
    );
}
