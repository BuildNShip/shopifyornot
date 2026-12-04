import type { Metadata } from "next";
import type { ReactNode } from "react";
import JsonLd from "../components/JsonLd";
import { organizationId, pageSchema } from "../lib/site-schema";

const path = "/api-docs";
const title = "ShopifyOrNot API Documentation";
const description = "Use the ShopifyOrNot API to check whether a storefront runs on Shopify. See the endpoint, query parameters, and response fields.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", title, description, url: path },
    twitter: { card: "summary", title, description },
};

export default function ApiDocsLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <JsonLd graph={[{
                "@type": "WebPage",
                ...pageSchema(path, title, description),
                publisher: { "@id": organizationId },
            }]} />
            {children}
        </>
    );
}
