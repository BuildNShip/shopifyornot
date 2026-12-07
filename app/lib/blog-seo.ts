export const siteUrl = "https://shopifyornot.in";
export const blogPath = "/blogs";
export const editorialTeam = {
    name: "Team ShopifyOrNot",
    path: "/the-story",
    bio: "We’re a Shopify agency running stores for Indian brands. We build Shopify apps, including the GST Pro invoice app, and we built the ShopifyOrNot detector.",
};
export const blogTitle = "Shopify D2C Blog";
export const blogDescription =
    "Shopify updates, store playbooks, merchant stories, and practical app guides for direct-to-consumer brands.";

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
