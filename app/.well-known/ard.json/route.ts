import { absoluteUrl, feedPath, llmsTxtPath, openApiPath } from "../../lib/ai-discovery";

export const dynamic = "force-static";

// Agentic Resource Discovery manifest (https://agenticresourcediscovery.org/spec/).
const manifest = {
    entries: [
        {
            identifier: "urn:air:shopifyornot.in:blog-feed",
            displayName: "ShopifyOrNot Shopify D2C blog",
            type: "application/rss+xml",
            url: absoluteUrl(feedPath),
            description:
                "RSS feed of every ShopifyOrNot blog post: Shopify store playbooks, app guides and GST guides for Indian D2C sellers. A Markdown index of all posts is at " +
                absoluteUrl(llmsTxtPath) +
                ".",
            tags: ["shopify", "ecommerce", "gst", "india", "d2c"],
            representativeQueries: [
                "how do Shopify sellers in India handle GST invoices",
                "how to set up pre-orders on a Shopify store",
                "Shopify loyalty program ideas for BFCM",
            ],
        },
        {
            identifier: "urn:air:shopifyornot.in:detector-api",
            displayName: "ShopifyOrNot detector API",
            type: "application/vnd.oai.openapi+json",
            url: absoluteUrl(openApiPath),
            description: "Free API that checks whether a website runs on Shopify and returns the signals it found.",
            tags: ["shopify", "detector", "api"],
            representativeQueries: [
                "is this website built on Shopify",
                "find the myshopify domain of a store",
                "detect Shopify stores for lead qualification",
            ],
        },
    ],
};

export async function GET() {
    return Response.json(manifest, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
