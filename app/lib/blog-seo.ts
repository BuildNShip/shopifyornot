export const siteUrl = "https://shopifyornot.in";
export const blogPath = "/blogs";
export const editorialTeam = { name: "Team ShopifyOrNot", path: "/the-story" };
export const blogTitle = "Shopify Guides & Playbooks";
export const blogDescription =
    "Learn how to identify Shopify stores, compare detection tools, and qualify Shopify leads.";

export const blogImage = {
    url: "/meta-image.png",
    alt: "ShopifyOrNot",
};

export function blogPostPath(slug: string) {
    return `/blog/${encodeURIComponent(slug)}`;
}

export function formatBlogDate(date: string) {
    return new Intl.DateTimeFormat("en-US", {
        dateStyle: "long",
        timeZone: "UTC",
    }).format(new Date(date));
}

export function serializeJsonLd(data: object) {
    return JSON.stringify(data).replace(/</g, "\\u003c");
}
