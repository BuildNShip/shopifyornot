import type { MetadataRoute } from "next";
import { blogPath, blogPostPath, editorialTeam, siteUrl } from "./lib/blog-seo";
import { getAllBlogPosts } from "./lib/blogs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = await getAllBlogPosts();

    return [
        { url: new URL("/", siteUrl).href },
        { url: new URL(blogPath, siteUrl).href },
        { url: new URL("/api-docs", siteUrl).href },
        { url: new URL(editorialTeam.path, siteUrl).href },
        ...posts.map(({ slug, frontmatter }) => ({
            url: new URL(blogPostPath(slug), siteUrl).href,
            lastModified: frontmatter.updated ?? frontmatter.date,
        })),
    ];
}
