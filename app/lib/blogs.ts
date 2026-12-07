import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type BlogFrontmatter = {
    title: string;
    description?: string;
    date?: string;
    updated?: string;
    author?: string;
    readingTime?: string;
    category?: string;
    tags?: string[];
    keywords?: string[];
    featured?: boolean;
    cover?: { url: string; alt: string };
};

export type BlogPost = {
    slug: string;
    frontmatter: BlogFrontmatter;
    content: string;
};

const blogsDirectory = path.join(process.cwd(), "app", "blogs");

function stripLeadingHeading(markdown: string) {
    const lines = markdown.split(/\r?\n/);
    if (lines.length === 0) {
        return markdown;
    }

    // Find the first non-empty line
    const firstNonEmptyIndex = lines.findIndex((line) => line.trim() !== "");
    if (firstNonEmptyIndex === -1) {
        return markdown;
    }

    const firstLine = lines[firstNonEmptyIndex].trim();
    if (!firstLine.startsWith("# ")) {
        return markdown;
    }

    // Skip the heading and any following subtitle/meta lines (bold, italic, or empty)
    let startIndex = firstNonEmptyIndex + 1;
    while (startIndex < lines.length) {
        const line = lines[startIndex].trim();
        // Stop if we hit actual content (not empty, not bold-only subtitle, not italic-only date)
        if (line !== "" && !line.match(/^\*\*[^*]+\*\*$/) && !line.match(/^_[^_]+_$/)) {
            break;
        }
        startIndex++;
    }

    return lines.slice(startIndex).join("\n").trimStart();
}

export async function getBlogSlugs(): Promise<string[]> {
    const entries = await fs.promises.readdir(blogsDirectory);

    return entries
        .filter((file) => file.endsWith(".md"))
        .map((file) => file.replace(/\.md$/, ""));
}

function toIsoDate(value: unknown) {
    if (typeof value !== "string" && !(value instanceof Date)) {
        return undefined;
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10);
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        return null;
    }

    const markdownPath = path.join(blogsDirectory, `${slug}.md`);

    try {
        const rawMarkdown = await fs.promises.readFile(markdownPath, "utf8");
        const { data, content } = matter(rawMarkdown);

        const frontmatter: BlogFrontmatter = {
            title: data.title ?? slug,
            description: data.description,
            date: toIsoDate(data.date),
            updated: toIsoDate(data.updated),
            author: data.author,
            readingTime: data.readingTime,
            category: data.category,
            tags: Array.isArray(data.tags) ? data.tags.filter((tag: unknown): tag is string => typeof tag === "string" && tag.trim().length > 0) : undefined,
            keywords: Array.isArray(data.keywords) ? data.keywords.filter((keyword: unknown): keyword is string => typeof keyword === "string" && keyword.trim().length > 0) : undefined,
            featured: data.featured === true,
            cover: typeof data.cover?.url === "string" && typeof data.cover.alt === "string"
                ? { url: data.cover.url, alt: data.cover.alt }
                : undefined,
        };

        return {
            slug,
            frontmatter,
            content: stripLeadingHeading(content),
        };
    } catch {
        return null;
    }
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
    const slugs = await getBlogSlugs();
    const posts = await Promise.all(slugs.map((slug) => getBlogPost(slug)));
    return posts
        .filter((post): post is BlogPost => Boolean(post))
        .sort((a, b) => {
            const dateA = Date.parse(a.frontmatter.updated ?? a.frontmatter.date ?? "1970-01-01");
            const dateB = Date.parse(b.frontmatter.updated ?? b.frontmatter.date ?? "1970-01-01");
            return dateB - dateA;
        });
}
