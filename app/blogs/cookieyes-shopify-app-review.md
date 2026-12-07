---
title: "CookieYes for Shopify Review: Features and Limits"
description: "Our CookieYes review for Shopify: what the free cookie consent app does, where each feature lives, what merchants say, and the limits to check first."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["CookieYes", "App Review", "Cookie Consent", "Shopify Apps"]
keywords: ["cookieyes review", "cookieyes shopify app", "best shopify cookie consent app", "cookieyes free plan"]
readingTime: "7 min read"
cover:
    url: "/blog/cookieyes-shopify-app-review.webp"
    alt: "Poster-style cover: a CookieYes feature checklist with the listing price shown as free"
---

This CookieYes review looks at CookieYes GDPR Cookie Consent, a Shopify app that shows a cookie banner by region, scans and sorts your cookies, records consent and passes it to Google and Microsoft tools. It’s listed as free on the Shopify App Store, and it runs from your Shopify admin.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This review is based on the app’s App Store listing and CookieYes’s public documentation, not on paid placement or hands-on testing.

## Verdict in brief

CookieYes covers the parts of cookie consent most Shopify stores ask about: a regional banner, a cookie scanner, a consent log with proof, Google Consent Mode v2 and Microsoft Clarity integration, and auto-translation. It’s Built for Shopify, and the listing shows it as free. The trade-offs are a small review sample, some documentation that’s written for CookieYes’s web app rather than the Shopify app, and set-up steps you must finish yourself, especially the app embed. It suits stores that sell into several regions and want one place to manage consent. Like any consent tool, it helps you show a banner and record choices; whether that meets the law for your store is a question for a privacy professional.

## What the app is

CookieYes GDPR Cookie Consent is built by **CookieYes Limited** and launched on the Shopify App Store on September 5, 2023. It carries the Built for Shopify badge. The listing describes CookieYes as a “Google Gold Certified CMP” and says its banner shows each visitor the consent their region requires; those are the developer’s claims.

The app works inside Shopify admin. After install, a three-step onboarding sets your regions, styles the banner and asks you to turn on the CookieYes app embed in your theme. The listing says the app needs to view store owner contact details and your theme, and to edit your Shopify privacy settings.

![CookieYes cookie banner on desktop and mobile with IAB TCF and certified CMP badges](/blog/cookieyes/overview.webp)

*Image: CookieYes App Store listing.*

## Features and where they live

| Feature | Where it lives in the app |
| --- | --- |
| Banner by region (geo-targeting, GDPR opt-in, US opt-out, custom rules) | **Cookie Banner › Regions** |
| Banner shape, position, preference center, revisit button | **Cookie Banner › Layout** |
| Banner text, categories, cookie list, IAB TCF toggles | **Cookie Banner › Content** |
| Themes and custom colors | **Cookie Banner › Colours** |
| Custom styling | **Cookie Banner › Custom CSS** |
| Scans, schedules, AI cookie classifier, cookie list | **Cookie Manager** |
| Scan results and uncategorized cookies | **Reports** |
| Consent records, CSV export, proof of consent | **Consent Log** (turn on in **Settings**) |
| Banner languages and auto-translation | **Languages** |
| Microsoft Clarity and other tool integrations | **Integrations** |
| Banner status, excluded pages, consent expiry, renewal, Static IP scan | **Settings** |
| Status of App embed, Auto-blocking and Google Consent Mode v2 | Dashboard |

The listing names GDPR, ePrivacy, CCPA/CPRA, several US state laws, LGPD, PIPEDA, POPIA, APPI, PDPA, FADP and APA-NZPA among the regulations it addresses. It says the app works with Google Ads and Analytics, Google Tag Manager, Google Consent Mode v2, IAB TCF (v2.4 in the current Shopify docs), Microsoft Clarity and Microsoft UET Consent Mode.

## Pricing

The Shopify App Store listing shows the app as **Free** (December 2026).

Separately, cookieyes.com sells web-app plans per domain: Free (5,000 pageviews a month and 100 pages per scan), Basic at $10, Pro at $25 and Ultimate at $55 a month, with a 14-day trial. CookieYes’s Shopify articles don’t say whether those plans or limits apply to the Shopify app. Check inside the app before you rely on any limit or feature tier.

## What merchants say

The app has a 3.9 rating from 15 reviews: 11 five-star, 1 four-star, none at three or two stars, and 3 one-star. That’s a small sample, so treat it as a signal, not a verdict.

One UK merchant’s App Store review opens with “Excellent support service.” Two visible complaints deserve a mention. One concerns the move to the new version of the Shopify app, which the developer said had affected a merchant’s US tracking. The other, from a US store, says the “Do Not Sell” link URL changed. The developer replied to both, and on the second said geo-targeting rules control where the link appears.

## Strengths

- **Runs inside Shopify admin**, with a guided onboarding and a dashboard that shows embed, auto-blocking and Consent Mode status at a glance.
- **Regional banners from one place.** Worldwide geo-targeting shows the GDPR opt-in banner in Europe and the rest of the world, and the US opt-out banner in US states.
- **Consent records you can use.** Search, CSV export and per-record proof of consent.
- **Shopify-specific docs** for set-up, settings, Consent Mode, Clarity and both policy pages.
- **Languages** are added and auto-translated from one page; the listing says 40+ languages.

## Limitations and things to check

- **The banner needs the app embed.** Until the CookieYes toggle is on in your theme’s **App embeds**, nothing shows, and onboarding lets you skip it.
- **Banner display off means no consent is collected.** It’s meant for testing, so remember to turn it back on.
- **Uncategorized cookies need manual sorting.** Anything under **Uncategorised** in **Reports** has to be assigned in **Cookie Manager**, by hand or with the AI cookie classifier.
- **Scans can fail behind firewalls.** The Shopify docs point to **Static IP scan** in **Settings**.
- **Consent Mode has more than one set-up path.** The dashboard reports Google Consent Mode v2 status, and the docs also describe a Google Tag Manager route and a custom pixel route. Pick one and verify it.
- **Some docs are written for the web app.** Menu paths such as “Advanced Settings” and features tied to web-app plans may not match the Shopify app. The general docs, for example, link static IP scanning and subdomain consent sharing to paid web-app plans, but the Shopify settings article lists both without mentioning a plan.
- **Not legal advice.** We’re not lawyers. This review explains how the app works, not what the law requires for your store; check with a privacy professional for your markets.

## Who it suits

- Stores selling to both the US and Europe, or more widely, that want region-based banners without managing separate tools.
- Merchants running Google Ads, GA4 or Microsoft Clarity who want consent passed to those tools.
- Teams that want consent records they can search and export.

## Who should look elsewhere

- Stores that need a feature set confirmed in writing for the Shopify app, such as specific plan limits, before installing.
- Merchants who want a vendor with a long public review history on the Shopify App Store.
- Anyone expecting a tool alone to settle their legal obligations.

## Set-up overview

Our 10-part series walks through the whole set-up, step by step:

1. [Shopify Cookie Consent: Banners, Laws and Consent Mode](/blog/shopify-cookie-consent-guide)
2. [Install CookieYes on Shopify and Turn On the Banner](/blog/cookieyes-shopify-setup)
3. [Shopify Cookie Banner by Region: GDPR and US Opt-Out](/blog/shopify-cookie-banner-regions)
4. [Customize Your Shopify Cookie Banner and Languages](/blog/shopify-cookie-banner-design)
5. [Scan, Categorize and Auto-Block Cookies on Shopify](/blog/shopify-cookie-scanner-auto-blocking)
6. [Set Up Google Consent Mode v2 on Shopify](/blog/shopify-google-consent-mode-v2)
7. [IAB TCF, Microsoft Clarity and UET Consent on Shopify](/blog/shopify-consent-tcf-clarity-meta)
8. [Shopify Consent Logs, Proof of Consent and Renewal](/blog/shopify-cookie-consent-log)
9. [Add a Cookie Policy and Privacy Policy to Shopify](/blog/shopify-cookie-policy-privacy-policy)
10. [Shopify Cookie Banner Not Showing? Fixes to Try](/blog/shopify-cookie-banner-not-showing)

## FAQ

### Is CookieYes free on Shopify?

The Shopify App Store listing shows it as free (December 2026). CookieYes’s Shopify docs don’t say whether its web-app plans apply, so check inside the app.

### Does CookieYes make my Shopify store GDPR compliant?

No app can promise that on its own. CookieYes helps you show a banner, record consent and pass consent signals; what the law requires for your store is a question for a privacy professional.

### Does CookieYes support Google Consent Mode v2?

Yes. The listing names Google Consent Mode v2, the dashboard shows its status, and the docs describe set-up routes for Shopify.

### Where is the CookieYes banner on Shopify turned on?

In your theme’s **App embeds** panel. Turn on the **CookieYes** toggle, save, then click **Check again** in the app.

### Does CookieYes work with Microsoft Clarity?

Yes. The Shopify docs say the Clarity Consent API integration is on by default under **Integrations**, so Clarity sets cookies only after visitors accept analytics cookies.

**Start the series:** [Shopify Cookie Consent: Banners, Laws and Consent Mode](/blog/shopify-cookie-consent-guide).
