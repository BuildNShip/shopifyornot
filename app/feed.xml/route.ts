import { absoluteUrl, feedPath } from "../lib/ai-discovery";
import { blogDescription, blogPath, blogPostPath, blogTitle, editorialTeam } from "../lib/blog-seo";
import { getAllBlogPosts } from "../lib/blogs";

export const dynamic = "force-static";

function escapeXml(text: string) {
    return text.replace(/[<>&'"]/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[char] ?? char);
}

function rfc822(date: string | undefined) {
    return date ? new Date(`${date}T00:00:00Z`).toUTCString() : undefined;
}

export async function GET() {
    const posts = await getAllBlogPosts();
    const items = posts.map(({ slug, frontmatter }) => {
        const url = absoluteUrl(blogPostPath(slug));
        const published = rfc822(frontmatter.date);
        return [
            "    <item>",
            `      <title>${escapeXml(frontmatter.title)}</title>`,
            `      <link>${url}</link>`,
            `      <guid isPermaLink="true">${url}</guid>`,
            frontmatter.description && `      <description>${escapeXml(frontmatter.description)}</description>`,
            frontmatter.category && `      <category>${escapeXml(frontmatter.category)}</category>`,
            published && `      <pubDate>${published}</pubDate>`,
            `      <dc:creator>${escapeXml(frontmatter.author ?? editorialTeam.name)}</dc:creator>`,
            "    </item>",
        ]
            .filter(Boolean)
            .join("\n");
    });

    const lastBuild = rfc822(posts[0]?.frontmatter.updated ?? posts[0]?.frontmatter.date);
    const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
        "  <channel>",
        `    <title>${escapeXml(`${blogTitle} | ShopifyOrNot`)}</title>`,
        `    <link>${absoluteUrl(blogPath)}</link>`,
        `    <description>${escapeXml(blogDescription)}</description>`,
        "    <language>en</language>",
        lastBuild && `    <lastBuildDate>${lastBuild}</lastBuildDate>`,
        `    <atom:link href="${absoluteUrl(feedPath)}" rel="self" type="application/rss+xml"/>`,
        ...items,
        "  </channel>",
        "</rss>",
        "",
    ]
        .filter(Boolean)
        .join("\n");

    return new Response(xml, {
        headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
        },
    });
}
