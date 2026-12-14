/**
 * UTM tags for links from blog posts to the apps we promote, so the app listing's
 * analytics (GA4 on the Shopify App Store listing, Shopify analytics on gstproindia.com)
 * can tell which article and which link sent a visit.
 *
 * Convention, all lowercase with hyphens:
 *   utm_source   = shopifyornot          (the site)
 *   utm_medium   = blog                  (the channel)
 *   utm_campaign = <article slug>        (which article)
 *   utm_content  = <placement>           (which link on the page, e.g. app-box or inline-link)
 */
export const utmSource = "shopifyornot";
export const utmMedium = "blog";

export type UtmPlacement = "app-box" | "inline-link";

const trackedLinks = [
    /^https:\/\/apps\.shopify\.com\/(gst-invoice-pro|pixi-order-printer|whatsapp-button-chat)(?=[/?#]|$)/,
    /^https:\/\/(www\.)?gstproindia\.com(?=[/?#]|$)/,
];

export function isTrackedLink(href: string) {
    return trackedLinks.some((pattern) => pattern.test(href));
}

/** Adds UTM tags to links we track; other links, and links already tagged, are returned as they are. */
export function withUtm(href: string, campaign: string, content: UtmPlacement) {
    if (!isTrackedLink(href)) return href;
    const url = new URL(href);
    if (url.searchParams.has("utm_source")) return href;
    url.searchParams.set("utm_source", utmSource);
    url.searchParams.set("utm_medium", utmMedium);
    url.searchParams.set("utm_campaign", campaign);
    url.searchParams.set("utm_content", content);
    return url.toString();
}
