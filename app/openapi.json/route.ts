import { absoluteUrl } from "../lib/ai-discovery";

export const dynamic = "force-static";

// Mirrors what /api-docs documents for the public detector API.
const openApi = {
    openapi: "3.1.0",
    info: {
        title: "ShopifyOrNot detector API",
        version: "1.0.0",
        description:
            "Checks whether a website runs on Shopify. Free with usage limits: 60 requests per minute and 1,000 requests per day per IP. It may become paid in the future.",
    },
    externalDocs: { description: "API documentation", url: absoluteUrl("/api-docs") },
    servers: [{ url: "https://api.shopifyornot.in" }],
    paths: {
        "/check": {
            get: {
                operationId: "checkShopify",
                summary: "Check whether a website is built on Shopify",
                parameters: [
                    {
                        name: "url",
                        in: "query",
                        required: true,
                        description: "Website to check, with or without https://, for example carencurepharmacy.com",
                        schema: { type: "string" },
                    },
                ],
                responses: {
                    "200": {
                        description: "Detection result",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["input_url", "is_shopify"],
                                    properties: {
                                        input_url: { type: "string", description: "The URL that was checked" },
                                        final_url: { type: "string", description: "Final URL after redirects" },
                                        is_shopify: { type: "boolean", description: "True if Shopify signals were detected" },
                                        confidence: { type: "number", minimum: 0, maximum: 1, description: "Confidence score of the detection, 0 to 1" },
                                        shop_domain: { type: "string", description: "The myshopify.com backend domain" },
                                        detected_signals: { type: "array", items: { type: "string" }, description: "Shopify fingerprints detected" },
                                        headers_sample: { type: "object", additionalProperties: { type: "string" }, description: "Sample of response headers" },
                                        elapsed_ms: { type: "number", description: "Response time in milliseconds" },
                                    },
                                },
                                example: {
                                    input_url: "carencurepharmacy.com",
                                    final_url: "https://www.carencurepharmacy.com/",
                                    is_shopify: true,
                                    confidence: 0.95,
                                    shop_domain: "carencurepharmacy.myshopify.com",
                                    detected_signals: ["shopify-header", "shopify-cdn", "shopify-analytics", "shopify-checkout"],
                                    elapsed_ms: 234,
                                },
                            },
                        },
                    },
                },
            },
        },
    },
};

export async function GET() {
    return Response.json(openApi, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
