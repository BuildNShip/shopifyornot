import { buildLlmsFullTxt, textHeaders } from "../lib/ai-discovery";
import { getAllBlogPosts } from "../lib/blogs";

export const dynamic = "force-static";

export async function GET() {
    return new Response(buildLlmsFullTxt(await getAllBlogPosts()), { headers: textHeaders });
}
