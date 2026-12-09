import { blogPostPath } from "../lib/blog-seo";
import { getAllBlogPosts } from "../lib/blogs";

export const dynamic = "force-static";

/** Small index for the blog search box, fetched only when a reader starts searching. */
export async function GET() {
    const posts = await getAllBlogPosts();
    const index = posts.map(({ slug, frontmatter }) => ({
        u: blogPostPath(slug),
        t: frontmatter.title,
        d: frontmatter.description ?? "",
        c: frontmatter.category ?? "",
        k: [...(frontmatter.tags ?? []), ...(frontmatter.keywords ?? [])].join(" "),
    }));
    return Response.json(index, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
