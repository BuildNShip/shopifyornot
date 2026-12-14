import type { Metadata } from "next";
import { blogPostMarkdownPath, feedPath } from "../../lib/ai-discovery";
import { blogCategoryPath, categoryForTitle } from "../../lib/blog-categories";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { isExternalLink, linkTracking, withUtm } from "../../lib/utm";
import remarkGfm from "remark-gfm";
import {
    blogImage, blogPath, blogPostPath, editorialTeam, formatBlogDate, siteUrl,
} from "../../lib/blog-seo";
import { getAllBlogPosts, getBlogPost, getBlogSlugs } from "../../lib/blogs";
import JsonLd from "../../components/JsonLd";
import {
    countWords, extractFaqs, flitsApp, flitsAppId, jotlyApp, jotlyAppId, notifyMeApp, notifyMeAppId, essentialCountdownApp, essentialCountdownAppId, cookieYesApp, cookieYesAppId, flowSendApp, flowSendAppId, gstProApp, gstProAppId, hypeDiscountsApp, hypeDiscountsAppId, pixiApp, pixiAppId, readingTimeToIso,
} from "../../lib/article-schema";
import { organizationId, pageSchema } from "../../lib/site-schema";
import styles from "./page.module.css";

function getArticleSections(markdown: string) {
    const sections: { line: number; id: string; label: string }[] = [];
    let fence: string | undefined;
    const ids = new Set<string>();

    markdown.split(/\r?\n/).forEach((line, index) => {
        const fenceStart = line.match(/^\s{0,3}(`{3,}|~{3,})(.*)$/);
        if (fenceStart) {
            if (!fence) {
                fence = fenceStart[1];
            } else if (fenceStart[1].startsWith(fence) && !fenceStart[2].trim()) {
                fence = undefined;
            }
            return;
        }

        const heading = !fence && line.match(/^ {0,3}##[ \t]+(.+?)\s*#*\s*$/);
        if (!heading) {
            return;
        }

        const label = heading[1].replace(/[*_`]/g, "").trim();
        const base = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
        let id = base;
        for (let suffix = 2; ids.has(id); suffix++) {
            id = `${base}-${suffix}`;
        }
        ids.add(id);
        sections.push({ line: index + 1, id, label });
    });

    return sections;
}

type BlogPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    return (await getBlogSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = await getBlogPost(slug);
    if (!post) {
        notFound();
    }

    const { author, category, cover, date, description, keywords, tags, title, updated } = post.frontmatter;
    const path = blogPostPath(slug);

    return {
        title: `${title} | ShopifyOrNot`,
        description,
        authors: author ? [{ name: author, url: author === editorialTeam.name ? editorialTeam.path : undefined }] : [],
        keywords: [...new Set([...(keywords ?? []), ...(tags ?? [])])],
        robots: { index: true, follow: true, "max-image-preview": "large" },
        alternates: {
            canonical: path,
            types: {
                "text/markdown": blogPostMarkdownPath(slug),
                "application/rss+xml": [{ url: feedPath, title: "ShopifyOrNot blog" }],
            },
        },
        openGraph: {
            title,
            description,
            type: "article",
            url: path,
            siteName: "ShopifyOrNot",
            publishedTime: date,
            modifiedTime: updated ?? date,
            authors: author ? [author] : undefined,
            section: category,
            images: [cover ? { ...cover, width: 1200, height: 630 } : blogImage],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [cover ?? blogImage],
        },
    };
}

export default async function BlogPage({ params }: BlogPageProps) {
    const { slug } = await params;
    const post = await getBlogPost(slug);
    if (!post) {
        notFound();
    }

    const { author, category, cover, date, description, keywords, readingTime, tags, title, updated } = post.frontmatter;
    const canonicalUrl = new URL(blogPostPath(slug), siteUrl).href;
    const categoryPage = categoryForTitle(category);
    const breadcrumbs = [
        { name: "Home", path: "/" },
        { name: "Blog", path: blogPath },
        ...(categoryPage ? [{ name: categoryPage.title, path: blogCategoryPath(categoryPage.id) }] : []),
        { name: title, path: blogPostPath(slug) },
    ];
    const articlePage = pageSchema(blogPostPath(slug), title, description ?? title);
    const breadcrumbsId = `${canonicalUrl}#breadcrumb`;
    const articleId = `${canonicalUrl}#article`;
    const faqs = extractFaqs(post.content);
    const faqId = `${canonicalUrl}#faq`;
    const mentionsGstPro = Boolean(tags?.includes("GST Pro") || category === "GST Pro Guides");
    const mentionsPixi = Boolean(tags?.includes("Pixi") || category === "Pixi Guides");
    const mentionsHype = Boolean(tags?.includes("Hype Discounts"));
    const mentionsFlowSend = Boolean(tags?.includes("FlowSend"));
    const mentionsFlits = Boolean(tags?.includes("Flits"));
    const mentionsJotly = Boolean(tags?.includes("Jotly"));
    const mentionsNotifyMe = Boolean(tags?.includes("Notify Me"));
    const mentionsEssentialCountdown = Boolean(tags?.includes("Essential Countdown Timer"));
    const mentionsCookieYes = Boolean(tags?.includes("CookieYes"));
    const articleKeywords = [...new Set([...(keywords ?? []), ...(tags ?? [])])];
    const aboutApps = [
        [mentionsGstPro, gstProAppId],
        [mentionsPixi, pixiAppId],
        [mentionsHype, hypeDiscountsAppId],
        [mentionsFlowSend, flowSendAppId],
        [mentionsFlits, flitsAppId],
        [mentionsJotly, jotlyAppId],
        [mentionsNotifyMe, notifyMeAppId],
        [mentionsEssentialCountdown, essentialCountdownAppId],
        [mentionsCookieYes, cookieYesAppId],
    ].filter(([mentioned]) => mentioned).map(([, id]) => ({ "@id": id as string }));
    const structuredData = [
        {
            "@type": "WebPage",
            ...articlePage,
            breadcrumb: { "@id": breadcrumbsId },
            mainEntity: { "@id": articleId },
            ...(faqs.length ? { hasPart: { "@id": faqId } } : {}),
        },
        {
            "@type": "BlogPosting",
            "@id": articleId,
            url: canonicalUrl,
            headline: title,
            description,
            image: [new URL(cover?.url ?? blogImage.url, siteUrl).href],
            author: author === editorialTeam.name
                ? { "@type": "Organization", name: author, url: new URL(editorialTeam.path, siteUrl).href }
                : author ? { "@type": "Person", name: author } : undefined,
            datePublished: date,
            dateModified: updated ?? date,
            articleSection: category,
            keywords: articleKeywords.length ? articleKeywords : undefined,
            wordCount: countWords(post.content),
            timeRequired: readingTimeToIso(readingTime),
            ...(aboutApps.length ? { about: aboutApps.length === 1 ? aboutApps[0] : aboutApps } : {}),
            mainEntityOfPage: { "@id": articlePage["@id"] },
            publisher: { "@id": organizationId },
            inLanguage: "en",
        },
        {
            "@type": "BreadcrumbList",
            "@id": breadcrumbsId,
            itemListElement: breadcrumbs.map(({ name, path }, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name,
                item: new URL(path, siteUrl).href,
            })),
        },
        ...(faqs.length ? [{
            "@type": "FAQPage",
            "@id": faqId,
            url: canonicalUrl,
            isPartOf: { "@id": articlePage["@id"] },
            inLanguage: "en",
            mainEntity: faqs.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
            })),
        }] : []),
        ...(mentionsGstPro ? [gstProApp] : []),
        ...(mentionsPixi ? [pixiApp] : []),
        ...(mentionsHype ? [hypeDiscountsApp] : []),
        ...(mentionsFlowSend ? [flowSendApp] : []),
        ...(mentionsFlits ? [flitsApp] : []),
        ...(mentionsJotly ? [jotlyApp] : []),
        ...(mentionsNotifyMe ? [notifyMeApp] : []),
        ...(mentionsEssentialCountdown ? [essentialCountdownApp] : []),
        ...(mentionsCookieYes ? [cookieYesApp] : []),
    ];
    // Our own apps get a short pointer at the end of the guides written about them;
    // WhatsApp Commerce posts point to Zoko, a third-party app we recommend.
    const appPromo = category === "GST for Shopify Sellers" || category === "GST Pro Guides"
        ? {
            name: "GST Pro",
            title: "GST invoices from your Shopify orders",
            text: "GST Pro, our Shopify app, turns each order into a GST invoice with HSN codes and the right CGST, SGST or IGST split, and gives you GSTR-1 and GSTR-3B reports.",
            cta: "See GST Pro on the Shopify App Store",
            url: "https://apps.shopify.com/gst-invoice-pro",
        }
        : category === "Pixi Guides"
            ? {
                name: "Pixi",
                title: "Print invoices and packing slips from Shopify",
                text: "Pixi, our Shopify app, prints invoices, packing slips and order PDFs from your own templates.",
                cta: "See Pixi on the Shopify App Store",
                url: "https://apps.shopify.com/pixi-order-printer",
            }
            : category === "WhatsApp Commerce"
                ? {
                    name: "Zoko",
                    title: "Run WhatsApp for your Shopify store",
                    text: "Zoko WhatsApp Marketing & Chat handles broadcast campaigns, abandoned cart recovery, a shared inbox and catalog checkout on WhatsApp. It’s the app we point Shopify stores to; we don’t build it and have no tie to its developer.",
                    cta: "See Zoko on the Shopify App Store",
                    url: "https://apps.shopify.com/whatsapp-button-chat",
                }
                : null;
    const sections = getArticleSections(post.content);
    const sectionIds = new Map(sections.map(({ line, id }) => [line, id]));
    const sharedTags = new Set(tags);
    const relatedPosts = (await getAllBlogPosts())
        .filter((entry) => entry.slug !== slug)
        .map((entry) => ({
            entry,
            score: (entry.frontmatter.category === category ? 1 : 0)
                + (entry.frontmatter.tags?.filter((tag) => sharedTags.has(tag)).length ?? 0),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(({ entry }) => entry);

    return (
        <div className={styles.blogPage}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
                <ol>
                    {breadcrumbs.slice(0, -1).map(({ name, path }) => (
                        <li key={path}><Link href={path}>{name}</Link></li>
                    ))}
                    <li aria-current="page">{title}</li>
                </ol>
            </nav>
            <article>
                <header className={styles.header}>
                    {category && <p className={styles.kicker}>{category}</p>}
                    <h1 className={styles.title}>{title}</h1>
                    {description && <p className={styles.description}>{description}</p>}
                    <div className={styles.metaRow}>
                        {author && (
                            <span className={styles.byline}>
                                By {author === editorialTeam.name
                                    ? <Link href={editorialTeam.path} rel="author">{author}</Link>
                                    : author}
                            </span>
                        )}
                        {date && <span>Published <time dateTime={date}>{formatBlogDate(date)}</time></span>}
                        {updated && <span>Updated <time dateTime={updated}>{formatBlogDate(updated)}</time></span>}
                        {readingTime && <span>{readingTime}</span>}
                    </div>
                    {!!tags?.length && (
                        <ul className={styles.tags} aria-label="Article tags">
                            {tags.map((tag) => <li key={tag}>{tag}</li>)}
                        </ul>
                    )}
                </header>
                {cover && (
                    <div className={styles.cover}>
                        <Image
                            src={cover.url}
                            alt={cover.alt}
                            fill
                            // The cover is the largest thing above the fold (the LCP element):
                            // load it eagerly with a preload link instead of lazily.
                            preload
                            fetchPriority="high"
                            sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1199px) calc(100vw - 48px), 1152px"
                        />
                    </div>
                )}
                <div className={styles.readingLayout}>
                    {sections.length > 0 && (
                        <nav className={styles.contents} aria-label="On this page">
                            {/* Phones: collapsed, so the article starts on the first screen. */}
                            <details className={styles.contentsCompact}>
                                <summary>On this page ({sections.length} sections)</summary>
                                <ol>
                                    {sections.map(({ id, label }) => (
                                        <li key={id}><a href={`#${id}`}>{label}</a></li>
                                    ))}
                                </ol>
                            </details>
                            {/* Wide screens: always open in the sticky sidebar. */}
                            <div className={styles.contentsWide}>
                                <p className={styles.contentsTitle}>On this page</p>
                                <ol>
                                    {sections.map(({ id, label }) => (
                                        <li key={id}><a href={`#${id}`}>{label}</a></li>
                                    ))}
                                </ol>
                            </div>
                        </nav>
                    )}
                    <div className={styles.article}>
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                                h2: ({ node, ...props }) => (
                                    <h2 {...props} id={sectionIds.get(node?.position?.start.line ?? 0)} />
                                ),
                                img: ({ src, alt }) => (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" decoding="async" />
                                ),
                                a: ({ href, title, children }) => typeof href === "string" && isExternalLink(href)
                                    ? <a href={withUtm(href, slug, "inline-link")} title={title} {...linkTracking(slug, "inline-link")}>{children}</a>
                                    : <a href={href} title={title}>{children}</a>,
                                th: ({ children, style }) => <th scope="col" style={style}>{children}</th>,
                                table: ({ children }) => (
                                    <div className={styles.tableBlock}>
                                        <p className={styles.tableHint}>Scroll the table to see all columns.</p>
                                        <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Article table">
                                            <table>{children}</table>
                                        </div>
                                    </div>
                                ),
                            }}
                        >
                            {post.content}
                        </ReactMarkdown>
                        {appPromo && (
                            <aside className={styles.appPromo} aria-label={`About ${appPromo.name}`}>
                                <p className={styles.appPromoTitle}>{appPromo.title}</p>
                                <p>{appPromo.text}</p>
                                <a href={withUtm(appPromo.url, slug, "app-box")} target="_blank" rel="noopener" {...linkTracking(slug, "app-box")}>
                                    {appPromo.cta}<ArrowUpRight aria-hidden="true" size={16} />
                                </a>
                            </aside>
                        )}
                        {author === editorialTeam.name && (
                            <p className={styles.authorNote}>
                                <strong>About the authors.</strong> {editorialTeam.bio}{" "}
                                <Link href={editorialTeam.path}>Read our story</Link>.
                            </p>
                        )}
                    </div>
                </div>
            </article>
            {relatedPosts.length > 0 && (
                <aside className={styles.related} aria-labelledby="related-heading">
                    <h2 id="related-heading">Related articles</h2>
                    <ul>
                        {relatedPosts.map((entry) => (
                            <li key={entry.slug}>
                                <Link href={blogPostPath(entry.slug)}>{entry.frontmatter.title}<ArrowUpRight aria-hidden="true" size={18} /></Link>
                            </li>
                        ))}
                    </ul>
                </aside>
            )}
            <JsonLd graph={structuredData} />
        </div>
    );
}
