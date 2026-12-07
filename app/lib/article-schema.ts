import { siteUrl } from "./blog-seo";

export const gstProAppId = `${siteUrl}/#gst-pro-app`;

export const gstProApp = {
    "@type": "SoftwareApplication",
    "@id": gstProAppId,
    name: "GST Pro: GST Invoice India",
    alternateName: ["GST Pro", "GST Pro Invoice"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "GST invoicing for Shopify",
    operatingSystem: "Web, Shopify",
    url: "https://apps.shopify.com/gst-invoice-pro",
    sameAs: ["https://gstproindia.com/", "https://docs.gstproindia.com/"],
    offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "0",
        highPrice: "6542.27",
        offerCount: 4,
    },
};

export const pixiAppId = `${siteUrl}/#pixi-order-printer-app`;

export const pixiApp = {
    "@type": "SoftwareApplication",
    "@id": pixiAppId,
    name: "Pixi Order Printer PDF Invoice",
    alternateName: ["Pixi", "Pixi Order Printer"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Invoices, packing slips and order printing for Shopify",
    operatingSystem: "Web, Shopify",
    url: "https://apps.shopify.com/pixi-order-printer",
    sameAs: ["https://pixi.rldocs.com/"],
};

export const hypeDiscountsAppId = `${siteUrl}/#hype-discounts-app`;

export const hypeDiscountsApp = {
    "@type": "SoftwareApplication",
    "@id": hypeDiscountsAppId,
    name: "Hype Discounts Free Gift BOGO",
    alternateName: ["Hype Discounts"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Discount campaigns for Shopify",
    operatingSystem: "Web, Shopify",
    url: "https://apps.shopify.com/hype-discounts",
    sameAs: ["https://discount-docs.usehype.com/"],
};

export const flowSendAppId = `${siteUrl}/#flowsend-app`;

export const flowSendApp = {
    "@type": "SoftwareApplication",
    "@id": flowSendAppId,
    name: "FlowSend ‑ Flow Mail App",
    alternateName: ["FlowSend"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Shopify Flow email sending",
    operatingSystem: "Web, Shopify",
    url: "https://apps.shopify.com/flowsend",
    sameAs: ["https://flowsend.co/"],
};

export const flitsAppId = `${siteUrl}/#flits-app`;

export const flitsApp = {
    "@type": "SoftwareApplication",
    "@id": flitsAppId,
    name: "Flits Loyalty Rewards Program",
    alternateName: ["Flits"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Shopify loyalty and rewards",
    operatingSystem: "Web, Shopify",
    url: "https://apps.shopify.com/flits",
    sameAs: ["https://www.getflits.com/"],
};

export const jotlyAppId = `${siteUrl}/#jotly-app`;

export const jotlyApp = {
    "@type": "SoftwareApplication",
    "@id": jotlyAppId,
    name: "Jotly Size Chart & Size Guide",
    alternateName: ["Jotly"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Shopify size charts",
    operatingSystem: "Web, Shopify",
    url: "https://apps.shopify.com/size-chart-guide-by-jotly",
    sameAs: ["https://jotlyapps.com/"],
};

export const notifyMeAppId = `${siteUrl}/#notify-me-app`;

export const notifyMeApp = {
    "@type": "SoftwareApplication",
    "@id": notifyMeAppId,
    name: "Notify Me! Back in Stock, Preorder",
    alternateName: ["Notify Me!", "Notify Me"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Shopify back in stock alerts and pre-orders",
    operatingSystem: "Web, Shopify",
    url: "https://apps.shopify.com/preorder-back-in-stock",
    sameAs: ["https://notify-me.io/"],
};

export const essentialCountdownAppId = `${siteUrl}/#essential-countdown-timer-app`;

export const essentialCountdownApp = {
    "@type": "SoftwareApplication",
    "@id": essentialCountdownAppId,
    name: "Essential Countdown Timer Bar",
    alternateName: ["Essential Countdown Timer"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Shopify countdown timers",
    operatingSystem: "Web, Shopify",
    url: "https://apps.shopify.com/essential-countdown-timer",
    sameAs: ["https://essential-apps.com/countdown-timer"],
};

export const cookieYesAppId = `${siteUrl}/#cookieyes-app`;

export const cookieYesApp = {
    "@type": "SoftwareApplication",
    "@id": cookieYesAppId,
    name: "CookieYes GDPR Cookie Consent",
    alternateName: ["CookieYes"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Shopify cookie consent",
    operatingSystem: "Web, Shopify",
    url: "https://apps.shopify.com/cookieyes",
    sameAs: ["https://www.cookieyes.com/"],
};

function toPlainText(markdown: string) {
    return markdown
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/`([^`]+)`/g, "$1")
        .replace(/[*_>#|]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

export function extractFaqs(markdown: string) {
    const faqStart = markdown.search(/^##\s+(FAQ|FAQs|Frequently asked questions)\s*$/im);
    if (faqStart === -1) {
        return [];
    }
    const afterHeading = markdown.slice(faqStart).split(/\r?\n/).slice(1).join("\n");
    const nextSection = afterHeading.search(/^##\s/m);
    const faqBlock = nextSection === -1 ? afterHeading : afterHeading.slice(0, nextSection);

    return faqBlock
        .split(/^###\s+/m)
        .slice(1)
        .map((chunk) => {
            const [questionLine, ...rest] = chunk.split(/\r?\n/);
            const answer = rest
                .join("\n")
                .split(/\r?\n\s*\r?\n/)
                .map((paragraph) => paragraph.trim())
                .filter((paragraph) => paragraph && !/^\*\*(Next|Back to|Back to the start)/.test(paragraph))
                .join("\n\n");
            return { question: toPlainText(questionLine), answer: toPlainText(answer) };
        })
        .filter(({ question, answer }) => question && answer);
}

export function countWords(markdown: string) {
    const text = toPlainText(markdown);
    return text ? text.split(" ").length : 0;
}

export function readingTimeToIso(readingTime?: string) {
    const minutes = readingTime?.match(/(\d+)/)?.[1];
    return minutes ? `PT${minutes}M` : undefined;
}
