import { notFound } from "next/navigation";
import CheckerPage from "./CheckerPage";

type CheckerRouteProps = { params: Promise<{ url: string[] }> };

/** The domain in shopifyornot.in/<domain>, or "" if the path can't be one. */
function domainFromPath(segments: string[]) {
    let path = segments.join("/");
    try {
        path = decodeURIComponent(path);
    } catch {
        // keep the raw path
    }
    return path.replace(/^(https?:\/{0,2})/i, "").split("/")[0];
}

export default async function CheckerRoute({ params }: CheckerRouteProps) {
    const { url } = await params;
    // Every website address has a dot (example.com). Anything else, like /blog or a
    // mistyped page, gets a real 404 instead of a "Not a Shopify store" result.
    if (!domainFromPath(url).includes(".")) {
        notFound();
    }
    return <CheckerPage />;
}
