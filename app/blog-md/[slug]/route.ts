import { absoluteUrl, postAsMarkdown } from "../../lib/ai-discovery";
import { blogPostPath } from "../../lib/blog-seo";
import { getBlogPost, getBlogSlugs } from "../../lib/blogs";

// Served at /blog/<slug>.md through the rewrite in next.config.ts. Unknown slugs
// reach GET and get a plain 404, instead of falling through to the [...url] page.

export async function generateStaticParams() {
    return (await getBlogSlugs()).map((slug) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
    const post = await getBlogPost((await params).slug);
    if (!post) {
        return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }

    return new Response(postAsMarkdown(post), {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
            // Point search engines at the HTML page so the copy is not indexed as a duplicate.
            Link: `<${absoluteUrl(blogPostPath(post.slug))}>; rel="canonical"`,
        },
    });
}
