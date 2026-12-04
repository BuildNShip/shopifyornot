import { siteUrl } from "./blog-seo";

export const websiteId = `${siteUrl}/#website`;
export const organizationId = `${siteUrl}/#organization`;

export const siteGraph = [
    {
        "@type": "Organization",
        "@id": organizationId,
        name: "ShopifyOrNot",
        url: siteUrl,
        logo: { "@type": "ImageObject", url: `${siteUrl}/logo.png` },
    },
    {
        "@type": "WebSite",
        "@id": websiteId,
        name: "ShopifyOrNot",
        url: siteUrl,
        inLanguage: "en",
        publisher: { "@id": organizationId },
    },
];

export function pageSchema(path: string, name: string, description: string) {
    const url = new URL(path, siteUrl).href;
    return {
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        isPartOf: { "@id": websiteId },
        inLanguage: "en",
    };
}
