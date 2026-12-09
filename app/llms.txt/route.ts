import { buildLlmsTxt, textHeaders } from "../lib/ai-discovery";
import { getAllBlogPosts } from "../lib/blogs";

export const dynamic = "force-static";

export async function GET() {
    return new Response(buildLlmsTxt(await getAllBlogPosts()), { headers: textHeaders });
}
