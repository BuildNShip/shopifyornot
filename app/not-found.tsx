import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Page not found | ShopifyOrNot",
    robots: { index: false, follow: true },
};

export default function NotFound() {
    return (
        <section className="max-w-xl mx-auto px-4 py-20 text-center">
            <p className="text-sm font-semibold tracking-wide text-[#008060] uppercase">404</p>
            <h1 className="mt-3 text-3xl md:text-4xl font-bold">We couldn’t find that page</h1>
            <p className="mt-4 text-[#424242]">
                To check a store, add its full domain after shopifyornot.in/, for example
                shopifyornot.in/carencurepharmacy.com.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/" className="px-4 py-2.5 rounded-md bg-[#003E2F] text-white font-semibold">
                    Check a website
                </Link>
                <Link href="/blogs" className="px-4 py-2.5 rounded-md border border-[#E1E3E5] font-semibold text-[#003E2F]">
                    Read the blog
                </Link>
            </div>
        </section>
    );
}
