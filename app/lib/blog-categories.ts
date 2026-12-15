import { blogPath } from "./blog-seo";
import type { BlogPost } from "./blogs";

/** Blog categories in display order. `id` is the URL segment of the category page. */
export const blogCategories = [
    { id: "shopify-updates", title: "Shopify Updates" },
    { id: "store-playbooks", title: "Store Playbooks" },
    { id: "merchant-stories", title: "Merchant Stories" },
    { id: "apps-and-builders", title: "Apps & Builders" },
    { id: "gst-pro-guides", title: "GST Pro Guides" },
    { id: "gst-for-shopify-sellers", title: "GST for Shopify Sellers" },
    { id: "pixi-guides", title: "Pixi Guides" },
    { id: "bfcm-guides", title: "BFCM Guides" },
    { id: "discount-guides", title: "Discount Guides" },
    { id: "bundle-guides", title: "Bundle Guides" },
    { id: "cart-drawer-guides", title: "Cart Drawer Guides" },
    { id: "upsell-guides", title: "Upsell Guides" },
    { id: "shopify-flow-guides", title: "Shopify Flow Guides" },
    { id: "shopify-flow-email-guides", title: "Shopify Flow Email Guides" },
    { id: "email-marketing-guides", title: "Email Marketing Guides" },
    { id: "search-filter-guides", title: "Search & Filter Guides" },
    { id: "live-chat-guides", title: "Live Chat Guides" },
    { id: "translation-guides", title: "Translation Guides" },
    { id: "subscription-guides", title: "Subscription Guides" },
    { id: "affiliate-guides", title: "Affiliate Guides" },
    { id: "marketplace-guides", title: "Marketplace Guides" },
    { id: "loyalty-program-guides", title: "Loyalty Program Guides" },
    { id: "customer-retention-guides", title: "Customer Retention Guides" },
    { id: "product-review-guides", title: "Product Review Guides" },
    { id: "size-chart-guides", title: "Size Chart Guides" },
    { id: "preorder-restock-guides", title: "Pre-order & Restock Guides" },
    { id: "countdown-timer-guides", title: "Countdown Timer Guides" },
    { id: "seasonal-effects-guides", title: "Seasonal Effects Guides" },
    { id: "checkout-link-guides", title: "Checkout Link Guides" },
    { id: "theme-guides", title: "Theme Guides" },
    { id: "privacy-consent-guides", title: "Privacy & Consent Guides" },
    { id: "whatsapp-commerce", title: "WhatsApp Commerce" },
] as const;

export type BlogCategory = { id: string; title: string };
export type BlogCategoryGroup = BlogCategory & { posts: BlogPost[] };

export function blogCategoryPath(id: string) {
    return `${blogPath}/${id}`;
}

export function categoryForTitle(title: string | undefined): BlogCategory | undefined {
    return blogCategories.find((category) => category.title === title);
}

/** Posts grouped by category in display order; posts keep their newest-first order. */
export function groupPostsByCategory(posts: BlogPost[]): BlogCategoryGroup[] {
    return blogCategories
        .map((category) => ({
            ...category,
            posts: posts.filter(({ frontmatter }) => frontmatter.category === category.title),
        }))
        .filter((group) => group.posts.length > 0);
}
