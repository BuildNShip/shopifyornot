/**
 * UTM tags for every link that leaves the site, so the site we send a visit to
 * (an app listing's GA4 property, gstproindia.com's Shopify analytics, and so on)
 * can tell which page and which link it came from.
 *
 * Convention, all lowercase with hyphens:
 *   utm_source   = shopifyornot              (the site)
 *   utm_medium   = blog | website            (blog posts vs the other pages)
 *   utm_campaign = <article slug> | <page>   (which article or page)
 *   utm_content  = <placement>               (which link on the page)
 */
export const utmSource = "shopifyornot";

export type UtmMedium = "blog" | "website";

export type UtmPlacement =
    | "app-box"
    | "inline-link"
    | "navbar-github"
    | "hero-github";

const siteHosts = new Set(["shopifyornot.in", "www.shopifyornot.in"]);

// Links where extra query parameters could change what the link does.
const untaggedHosts = new Set(["wa.me", "api.whatsapp.com"]);

function externalUrl(href: string) {
    if (!/^https?:\/\//i.test(href)) return null;
    try {
        const url = new URL(href);
        if (siteHosts.has(url.hostname) || untaggedHosts.has(url.hostname)) return null;
        return url;
    } catch {
        return null;
    }
}

export function isExternalLink(href: string) {
    return externalUrl(href) !== null;
}

/**
 * Adds UTM tags to a link that leaves the site. Internal links, relative links,
 * WhatsApp chat links and links that already carry UTM tags are returned as they are.
 */
export function withUtm(href: string, campaign: string, content: UtmPlacement, medium: UtmMedium = "blog") {
    const url = externalUrl(href);
    if (!url || url.searchParams.has("utm_source")) return href;
    url.searchParams.set("utm_source", utmSource);
    url.searchParams.set("utm_medium", medium);
    url.searchParams.set("utm_campaign", campaign);
    url.searchParams.set("utm_content", content);
    return url.toString();
}

/** The utm_campaign for a page that isn't a blog post: "home" for /, otherwise the path with hyphens. */
export function campaignForPath(pathname: string | null) {
    const path = (pathname ?? "/").replace(/^\/+|\/+$/g, "").toLowerCase();
    return path ? path.replace(/[^a-z0-9]+/g, "-") : "home";
}

/** Data attributes for click tracking in Google Tag Manager on the same links. */
export function linkTracking(campaign: string, content: UtmPlacement) {
    return { "data-utm-campaign": campaign, "data-utm-content": content };
}
