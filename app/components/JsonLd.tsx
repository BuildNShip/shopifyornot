import { serializeJsonLd } from "../lib/blog-seo";

export default function JsonLd({ graph }: { graph: object[] }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: serializeJsonLd({ "@context": "https://schema.org", "@graph": graph }),
            }}
        />
    );
}
