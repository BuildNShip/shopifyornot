import type { MetadataRoute } from "next";
import { blogPath, blogPostPath, editorialTeam, siteUrl } from "./lib/blog-seo";
import { getAllBlogPosts } from "./lib/blogs";
import { blogCategoryPath, groupPostsByCategory } from "./lib/blog-categories";

const markdownImage = /!\[[^\]]*\]\((\/[^)\s]+)\)/g;

function postImages(coverUrl: string | undefined, content: string): string[] {
    const paths = [coverUrl, ...Array.from(content.matchAll(markdownImage), (match) => match[1])];
    return [...new Set(paths.filter((path): path is string => Boolean(path)))].map(
        (path) => new URL(path, siteUrl).href,
    );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = await getAllBlogPosts();

    return [
        { url: new URL("/", siteUrl).href },
        { url: new URL(blogPath, siteUrl).href },
        { url: new URL("/api-docs", siteUrl).href },
        { url: new URL(editorialTeam.path, siteUrl).href },
        ...groupPostsByCategory(posts).map(({ id }) => ({ url: new URL(blogCategoryPath(id), siteUrl).href })),
        ...posts.map(({ slug, frontmatter, content }) => {
            const images = postImages(frontmatter.cover?.url, content);
            return {
                url: new URL(blogPostPath(slug), siteUrl).href,
                lastModified: frontmatter.updated ?? frontmatter.date,
                ...(images.length > 0 && { images }),
            };
        }),
    ];
}
