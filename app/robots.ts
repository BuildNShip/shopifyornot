import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/blog-seo";

// Search engines and AI assistants we want reading the blog. Everything is already
// allowed for "*"; naming them makes the choice explicit for crawlers that look for
// their own group (some AI crawlers skip sites that don't mention them).
const namedCrawlers = [
    // Search engines (Bing also powers Yahoo, DuckDuckGo and Microsoft Copilot answers)
    "Googlebot",
    "Bingbot",
    "Slurp",
    "DuckDuckBot",
    "Applebot",
    // Google Gemini and AI Overviews
    "Google-Extended",
    // OpenAI ChatGPT
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    // Anthropic Claude
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    // Perplexity
    "PerplexityBot",
    "Perplexity-User",
    // Apple Intelligence, Meta AI, Amazon, Common Crawl
    "Applebot-Extended",
    "meta-externalagent",
    "Amazonbot",
    "CCBot",
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: "*", allow: "/" },
            { userAgent: namedCrawlers, allow: "/" },
        ],
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}
