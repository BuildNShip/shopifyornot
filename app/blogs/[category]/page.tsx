import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogImage, blogPath, blogPostPath, blogTitle, siteUrl } from "../../lib/blog-seo";
import { getAllBlogPosts } from "../../lib/blogs";
import { blogCategoryPath, groupPostsByCategory } from "../../lib/blog-categories";
import JsonLd from "../../components/JsonLd";
import PostCard from "../../components/blog/PostCard";
import CategoryNav from "../../components/blog/CategoryNav";
import BlogSearch from "../../components/blog/BlogSearch";
import { organizationId, pageSchema } from "../../lib/site-schema";
import styles from "../page.module.css";

type CategoryPageProps = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
    const groups = groupPostsByCategory(await getAllBlogPosts());
    return groups.map(({ id }) => ({ category: id }));
}

async function loadCategory(id: string) {
    const groups = groupPostsByCategory(await getAllBlogPosts());
    const group = groups.find((entry) => entry.id === id);
    return group ? { group, groups } : null;
}

function describe(title: string, count: number) {
    return `All ${count} ShopifyOrNot guides in ${title}, newest first: practical, checked advice for Shopify stores and D2C brands.`;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { category } = await params;
    const data = await loadCategory(category);
    if (!data) notFound();
    const { title, posts } = data.group;
    const pageTitle = `${title} | ${blogTitle} | ShopifyOrNot`;
    const description = describe(title, posts.length);
    const path = blogCategoryPath(category);

    return {
        title: pageTitle,
        description,
        alternates: {
            canonical: path,
            types: { "application/rss+xml": [{ url: "/feed.xml", title: "ShopifyOrNot blog" }] },
        },
        openGraph: { type: "website", url: path, title: pageTitle, description, siteName: "ShopifyOrNot", images: [blogImage] },
        twitter: { card: "summary_large_image", title: pageTitle, description, images: [blogImage.url] },
    };
}

export default async function BlogCategoryPage({ params }: CategoryPageProps) {
    const { category } = await params;
    const data = await loadCategory(category);
    if (!data) notFound();
    const { group, groups } = data;
    const path = blogCategoryPath(category);
    const canonicalUrl = new URL(path, siteUrl).href;
    const description = describe(group.title, group.posts.length);
    const breadcrumbs = [
        { name: "Home", path: "/" },
        { name: "Blog", path: blogPath },
        { name: group.title, path },
    ];

    return (
        <div className={styles.page}>
            <JsonLd graph={[{
                "@type": "CollectionPage",
                ...pageSchema(path, group.title, description),
                publisher: { "@id": organizationId },
                breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
                mainEntity: {
                    "@type": "ItemList",
                    itemListElement: group.posts.map((post, index) => ({
                        "@type": "ListItem",
                        position: index + 1,
                        name: post.frontmatter.title,
                        url: new URL(blogPostPath(post.slug), siteUrl).href,
                    })),
                },
            }, {
                "@type": "BreadcrumbList",
                "@id": `${canonicalUrl}#breadcrumb`,
                itemListElement: breadcrumbs.map(({ name, path: itemPath }, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    name,
                    item: new URL(itemPath, siteUrl).href,
                })),
            }]} />
            <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
                <ol>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href={blogPath}>Blog</Link></li>
                    <li aria-current="page">{group.title}</li>
                </ol>
            </nav>
            <header className={styles.header}>
                <p className={styles.eyebrow}>{group.posts.length} guides</p>
                <h1>{group.title}</h1>
                <p className={styles.description}>{description}</p>
            </header>

            <BlogSearch />

            <CategoryNav groups={groups} current={category} />

            <section aria-label={`${group.title} guides`} className={styles.articles}>
                <div className={styles.grid}>
                    {group.posts.map((post) => <PostCard key={post.slug} post={post} headingLevel="h2" />)}
                </div>
            </section>
        </div>
    );
}
