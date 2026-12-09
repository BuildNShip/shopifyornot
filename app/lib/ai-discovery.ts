import { blogDescription, blogPath, blogPostPath, blogTitle, editorialTeam, siteUrl } from "./blog-seo";
import type { BlogPost } from "./blogs";

export const llmsTxtPath = "/llms.txt";
export const llmsFullTxtPath = "/llms-full.txt";
export const feedPath = "/feed.xml";
export const ardPath = "/.well-known/ard.json";
export const openApiPath = "/openapi.json";

export const textHeaders = {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "public, max-age=3600, s-maxage=86400",
};

export function absoluteUrl(path: string) {
    return new URL(path, siteUrl).href;
}

/** Markdown copy of a post, served at /blog/<slug>.md for LLM readers. */
export function blogPostMarkdownPath(slug: string) {
    return `${blogPostPath(slug)}.md`;
}

/** Root-relative links and images in post markdown become absolute, so the text stands on its own. */
function absolutizeMarkdownLinks(markdown: string) {
    return markdown.replace(/(\]\()\/(?!\/)/g, `$1${siteUrl}/`);
}

function oneLine(text: string | undefined) {
    return (text ?? "").replace(/\s+/g, " ").trim();
}

export function postAsMarkdown(post: BlogPost) {
    const { title, description, date, updated, author, category } = post.frontmatter;
    const meta = [
        `Source: ${absoluteUrl(blogPostPath(post.slug))}`,
        author && `Author: ${author}`,
        date && `Published: ${date}`,
        updated && `Updated: ${updated}`,
        category && `Category: ${category}`,
    ].filter(Boolean);

    return [
        `# ${oneLine(title)}`,
        description ? `> ${oneLine(description)}` : "",
        meta.join("  \n"),
        absolutizeMarkdownLinks(post.content.trim()),
    ]
        .filter(Boolean)
        .join("\n\n")
        .concat("\n");
}

/** Posts grouped by category, largest category first; posts stay newest first. */
function groupByCategory(posts: BlogPost[]) {
    const groups = new Map<string, BlogPost[]>();
    for (const post of posts) {
        const category = post.frontmatter.category ?? "More guides";
        groups.set(category, [...(groups.get(category) ?? []), post]);
    }
    return [...groups.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
}

export function buildLlmsTxt(posts: BlogPost[]) {
    const lines = [
        "# ShopifyOrNot",
        "",
        `> ShopifyOrNot (${siteUrl}) checks whether any website runs on Shopify and publishes the ${blogTitle}: ${blogDescription.charAt(0).toLowerCase()}${blogDescription.slice(1)} Most guides are written for Indian D2C brands, including a large series on GST for Shopify sellers.`,
        "",
        `The site and blog are written by ${editorialTeam.name}, a Shopify agency that builds Shopify apps, including GST Pro and Pixi. Every post below has a Markdown copy: add \`.md\` to its URL. All posts in one file: ${absoluteUrl(llmsFullTxtPath)}`,
        "",
        "## Tools",
        "",
        `- [Shopify store detector](${siteUrl}/): Paste a URL, or add shopifyornot.in/ before any domain, to see whether the site runs on Shopify.`,
        `- [Detector API docs](${absoluteUrl("/api-docs")}): Free GET endpoint that returns is_shopify, confidence and the detected signals for a website.`,
        `- [Detector API OpenAPI description](${absoluteUrl(openApiPath)}): Machine-readable description of the detector API.`,
        "",
    ];

    for (const [category, group] of groupByCategory(posts)) {
        lines.push(`## ${category}`, "");
        for (const post of group) {
            const notes = oneLine(post.frontmatter.description);
            lines.push(`- [${oneLine(post.frontmatter.title)}](${absoluteUrl(blogPostMarkdownPath(post.slug))})${notes ? `: ${notes}` : ""}`);
        }
        lines.push("");
    }

    lines.push(
        "## Optional",
        "",
        `- [All blog posts](${absoluteUrl(blogPath)}): The blog index, newest first.`,
        `- [About the team](${absoluteUrl(editorialTeam.path)}): Who writes the blog and builds the detector.`,
        `- [RSS feed](${absoluteUrl(feedPath)}): Every post with its summary and date.`,
        `- [Sitemap](${absoluteUrl("/sitemap.xml")}): Every page on the site.`,
        "",
    );

    return lines.join("\n");
}

export function buildLlmsFullTxt(posts: BlogPost[]) {
    const header = [
        "# ShopifyOrNot blog: all posts",
        "",
        `> Every post from the ${blogTitle} at ${absoluteUrl(blogPath)}, newest first, in Markdown. The index of posts is at ${absoluteUrl(llmsTxtPath)}.`,
        "",
    ].join("\n");

    return header + posts.map((post) => postAsMarkdown(post).replace(/^# /, "## ")).join("\n---\n\n");
}
