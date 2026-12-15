---
title: "Shopify Cookie Consent: Banners, Laws and Consent Mode"
description: "Shopify cookie consent with CookieYes: banners by region, opt-in vs opt-out, scanning, consent logs, Consent Mode v2, what it costs, and all 10 series parts."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["CookieYes", "Cookie Consent", "Getting Started", "Tutorial"]
keywords: ["shopify cookie consent", "shopify cookie banner", "shopify gdpr cookie consent", "shopify cookie banner app", "cookieyes shopify cookie consent"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-cookie-consent-guide.webp"
    alt: "Poster-style cover: a cookie banner with Customise, Reject all and Accept all buttons"
---

Shopify cookie consent comes down to three jobs: show each visitor a banner that fits where they are, record what they chose, and pass that choice to your ad and analytics tags. This series walks through all three with CookieYes GDPR Cookie Consent, a consent app that runs from your Shopify admin, across 10 parts plus a review.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This series is an independent walkthrough based on [CookieYes’s public documentation](https://www.cookieyes.com/documentation/).

**Steps checked against the CookieYes documentation on December 7, 2026.** CookieYes GDPR Cookie Consent is on the [Shopify App Store](https://apps.shopify.com/cookieyes).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store selling abroad would set up cookie consent.*

Leah Ostrowski runs Fernhill Tea Co., a loose-leaf tea store on Shopify, from Burlington, Vermont. She ships across the US and to Canada, the UK and the EU, where a growing group of customers in Germany now reorder every month.

Her marketing runs on Google Ads with GA4, a Meta pixel, Microsoft Clarity for session recordings, and Klaviyo for email. Theo, her part-time marketing contractor, set up the ad tags. Neither of them had thought hard about cookies until a German customer asked why the store never showed a cookie banner.

Leah decided to learn how consent works before installing anything, then set up CookieYes one part at a time, with Theo taking the parts that touch his tags.

## Why it matters

CookieYes’s general documentation says that under the GDPR, cookies that aren’t strictly necessary for a site to work should not be set until the visitor consents, and not at all if they refuse. Its US state laws guide describes a different approach: visitors get the choice to opt out of non-essential cookies, and sites can respect the Global Privacy Control (GPC) signal from their browser.

So a store that sells in both places needs a banner that behaves differently depending on who’s visiting. And because Google Ads, GA4, Clarity and similar tools can read consent signals, the banner also shapes what your tags do after a visitor clicks.

## When to use it

- **You’re starting from zero:** read this page, then [install CookieYes](/blog/cookieyes-shopify-setup).
- **You sell to Europe and the US:** set up [banners by region](/blog/shopify-cookie-banner-regions).
- **Your banner clashes with your store:** see [design and languages](/blog/shopify-cookie-banner-design).
- **You run Google Ads or GA4:** see [Google Consent Mode v2](/blog/shopify-google-consent-mode-v2).
- **Your banner isn’t showing:** jump to [the troubleshooting part](/blog/shopify-cookie-banner-not-showing).

## Opt-in vs opt-out cookie banners

CookieYes’s Shopify set-up guide applies a consent model based on the regions you pick during set-up.

| You select | Consent model CookieYes applies |
| --- | --- |
| Worldwide | **Geo-targeting**: visitors in Europe and the rest of the world see the GDPR opt-in banner; visitors in US states see the US opt-out banner |
| United States only | **US opt-out consent** |
| Europe or any other non-US region | **GDPR opt-in consent** |

An opt-in banner asks before non-essential cookies run; an opt-out banner lets the visitor say no. You can change the model later on the **Regions** tab, including **Set your own consent rules** for a model per region. [Part 3](/blog/shopify-cookie-banner-regions) covers this in detail.

## What CookieYes does on Shopify

![CookieYes cookie banner on a desktop store and a mobile screen, with IAB TCF and certified CMP badges](/blog/cookieyes/overview.webp)

*Image: CookieYes App Store listing.*

| Feature | Where it lives in the app | Series part |
| --- | --- | --- |
| Install, quick setup and dashboard | Onboarding, then the app’s home page | [2](/blog/cookieyes-shopify-setup) |
| Banner by region | **Cookie Banner › Regions** | [3](/blog/shopify-cookie-banner-regions) |
| Layout, text, colours and CSS | **Cookie Banner › Layout, Content, Colours, Custom CSS** | [4](/blog/shopify-cookie-banner-design) |
| Banner languages | **Languages** | [4](/blog/shopify-cookie-banner-design) |
| Cookie scanning and categories | **Cookie Manager** and **Reports** | [5](/blog/shopify-cookie-scanner-auto-blocking) |
| Auto-blocking | Status card on the dashboard | [5](/blog/shopify-cookie-scanner-auto-blocking) |
| Google Consent Mode v2 | Status card on the dashboard; two set-up routes in the docs | [6](/blog/shopify-google-consent-mode-v2) |
| IAB TCF, Microsoft Clarity, UET | **Content › Consent frameworks** and **Integrations** | [7](/blog/shopify-consent-tcf-clarity-meta) |
| Consent log and renewal | **Settings** and **Consent Log** | [8](/blog/shopify-cookie-consent-log) |
| Cookie and privacy policies | CookieYes’s policy generators | [9](/blog/shopify-cookie-policy-privacy-policy) |

The App Store listing describes CookieYes as a “Google Gold Certified CMP” and says banners auto-translate into 40+ languages. It lists Google Consent Mode V2, IAB TCF, Microsoft Clarity and Microsoft UET Consent Mode under “Works with.”

## How CookieYes runs inside Shopify admin

Everything happens in the CookieYes GDPR app in your Shopify admin, plus one switch in your theme:

1. **Install** the app: in your Shopify admin, go to **Apps**, search for CookieYes GDPR, and install it.
2. **Select your regions** on the first onboarding screen.
3. **Customise your banner**: shape, position, preference centre and theme.
4. **Activate your banner**: click **Open editor**, turn on the CookieYes toggle in the **App embeds** panel, and click **Save**.
5. **Click Finish setup.** A full store scan runs in the background.

The docs are clear that the banner doesn’t appear on your storefront until the app embed is on. [Part 2](/blog/cookieyes-shopify-setup) covers each step and the dashboard you land on afterward.

## CookieYes pricing on Shopify

The Shopify App Store listing shows CookieYes GDPR Cookie Consent as **Free** (December 2026).

Separately, cookieyes.com sells plans for its web app, priced per domain: Free (5,000 pageviews a month, 100 pages per scan), Basic at $10, Pro at $25 and Ultimate at $55 a month, with a 14-day trial. The Shopify articles don’t say whether those plans or pageview limits apply to the Shopify app, so check inside the app before relying on either. Where this series cites CookieYes’s general documentation, any plan notes there refer to the web app.

## The series

1. **Shopify Cookie Consent: Banners, Laws and Consent Mode** (you’re here): the models, the features and the map.
2. [Install CookieYes on Shopify and Turn On the Banner](/blog/cookieyes-shopify-setup): install, quick setup, app embed and the dashboard.
3. [Shopify Cookie Banner by Region: GDPR and US Opt-Out](/blog/shopify-cookie-banner-regions): regions, consent models and preview.
4. [Customize Your Shopify Cookie Banner and Languages](/blog/shopify-cookie-banner-design): layout, content, colours, CSS and languages.
5. [Scan, Categorize and Auto-Block Cookies on Shopify](/blog/shopify-cookie-scanner-auto-blocking): Cookie Manager, reports and auto-blocking.
6. [Set Up Google Consent Mode v2 on Shopify](/blog/shopify-google-consent-mode-v2): both set-up routes and how to check them.
7. [IAB TCF, Microsoft Clarity and UET Consent on Shopify](/blog/shopify-consent-tcf-clarity-meta): consent frameworks and integrations.
8. [Shopify Consent Logs, Proof of Consent and Renewal](/blog/shopify-cookie-consent-log): records, exports, expiry and renewal.
9. [Add a Cookie Policy and Privacy Policy to Shopify](/blog/shopify-cookie-policy-privacy-policy): the two policy pages.
10. [Shopify Cookie Banner Not Showing? Fixes to Try](/blog/shopify-cookie-banner-not-showing): troubleshooting.

Want the verdict first? Read our [CookieYes for Shopify review](/blog/cookieyes-shopify-app-review).

## Good to know

- **We’re not lawyers.** This series explains how the app works, not what the law requires for your store. Check with a privacy professional for your markets.
- **An app doesn’t make a store compliant on its own.** CookieYes helps you show the banner, record consent and pass consent signals; what your store needs depends on your markets and tools.
- **No app embed, no banner.** The dashboard shows an alert if the embed is off.
- **Banner display off means no consent.** The **Settings** page can turn off the banner for testing, and the docs say no consent is collected while it’s off.

Your reviews app handles personal data too. For Judge.me, see [Judge.me GDPR, CCPA and Accessibility: What It Covers](/blog/judgeme-gdpr-compliance).

## How Leah uses it now

Leah has the map: a banner that changes by region, a cookie list to keep tidy, and consent signals for Theo’s Google, Meta and Clarity tags. Her first job is installing CookieYes and getting the banner live, which is part 2.

## FAQ

### Does my Shopify store need a cookie banner?

That depends on where you sell and what your store tracks, so check with a privacy professional. CookieYes’s general docs say the GDPR requires consent before non-necessary cookies are set.

### Is CookieYes free on Shopify?

The App Store listing shows it as Free (December 2026). cookieyes.com sells separate web-app plans, and the Shopify docs don’t connect the two, so check inside the app.

### Will CookieYes make my store GDPR compliant?

No app can promise that by itself. CookieYes helps you show a banner, record consent and pass signals to your tags; the listing’s compliance claims are the developer’s own.

### Does CookieYes work with Google Consent Mode v2?

The listing lists Google Consent Mode V2 under “Works with,” and the dashboard has a status card for it. [Part 6](/blog/shopify-google-consent-mode-v2) covers set-up.

### Do I need to edit theme code?

Not for the banner itself, which uses the app embed. Both Consent Mode guides covered in part 6 do involve adding code to your theme.

**Next:** [Install CookieYes on Shopify and Turn On the Banner](/blog/cookieyes-shopify-setup).
