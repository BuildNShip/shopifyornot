---
title: "Set Up Google Consent Mode v2 on Shopify"
description: "Part 6 of our Shopify cookie consent series: set up Google Consent Mode v2 with CookieYes via the GTM template or a custom pixel, then check and fix errors."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["CookieYes", "Cookie Consent", "Google Consent Mode", "Tutorial"]
keywords: ["shopify google consent mode v2", "google consent mode shopify", "shopify cookie banner consent mode v2", "cookieyes google consent mode shopify"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-google-consent-mode-v2.webp"
    alt: "Poster-style cover: Google Consent Mode v2 signals shown as on and off toggles"
---

Shopify Google Consent Mode v2 passes each visitor’s cookie choice to your Google tags, so GA4 and Google Ads know what they may store. The CookieYes GDPR Cookie Consent documentation gives two Shopify routes: a Google Tag Manager template and a Shopify custom pixel. This part walks through both, then how to check the result.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This series is an independent walkthrough based on [CookieYes’s public documentation](https://www.cookieyes.com/documentation/).

**Steps checked against the CookieYes documentation on December 7, 2026.** This is part 6 of our [Shopify cookie consent series](/blog/shopify-cookie-consent-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store selling abroad would set up cookie consent.*

In [part 5](/blog/shopify-cookie-scanner-auto-blocking), Leah scanned Fernhill Tea Co., sorted her uncategorized cookies, and put scans on a schedule.

Her dashboard still showed a **Google Consent Mode v2** card. Theo runs her GA4 and Google Ads tags from a Google Tag Manager container in the theme, and those tags didn’t yet follow the banner.

Because the tags already lived in GTM, they chose the GTM template route, with Theo doing the set-up.

## Why it matters

CookieYes’s Shopify article says Consent Mode v2 means Google’s advertising cookies and related vendor cookies aren’t read or written until the visitor consents. Version 2 added two signals, `ad_user_data` and `ad_personalization`. Consent also affects what your reports can count; our post on [why Shopify, GA4 and Meta numbers differ](/blog/shopify-orders-vs-meta-ga4-numbers) covers that wider topic.

## When to use it

- **You run Google tags** (GA4, Google Ads, GTM) and your banner is live ([part 2](/blog/cookieyes-shopify-setup)).
- **Your cookie list is sorted** ([part 5](/blog/shopify-cookie-scanner-auto-blocking)).
- **You also run Microsoft or Meta tags:** see [part 7](/blog/shopify-consent-tcf-clarity-meta).

![CookieYes preference panel with Support GCM and Support IAB TCF toggles beside cookie categories and an IAB Europe registered CMP badge](/blog/cookieyes/consent-mode-tcf.webp)

*Image: CookieYes App Store listing.*

## The seven consent types

CookieYes’s custom pixel code sets these defaults until the visitor chooses:

| Consent type | Default in the CookieYes code |
| --- | --- |
| `ad_storage` | denied |
| `ad_user_data` | denied |
| `ad_personalization` | denied |
| `analytics_storage` | denied |
| `functionality_storage` | denied |
| `personalization_storage` | denied |
| `security_storage` | granted |

## Route 1: Google Consent Mode on Shopify with the GTM template

This follows CookieYes’s GTM template article for Shopify, last updated in January 2026. It refers to a CookieYes account and an **Advanced Settings** page the current Shopify app articles don’t describe, and tells existing users to remove the CookieYes script first. How that fits with the app embed isn’t covered, so confirm with CookieYes support before you turn anything off.

1. Create a GTM account and container. Paste both GTM snippets right after the opening `<head>` and `<body>` tags in `theme.liquid`.
2. In GTM, click **Tags** › **New** › **Tag Configuration**, choose **Discover more tag types in the Community Template Gallery**, search for **CookieYes CMP**, then **Add to workspace**.
3. Enter your CookieYes **Website Key** in the tag.
4. Click **Add Setting** and choose **Enabled** or **Disabled** for each category. In **Regions**, enter ISO 3166-2 codes, or **All**.
5. Set the trigger to **Consent Initialization – All Pages**, then save.
6. In Shopify, go to **Online Store** › **Themes**, open the **⋯** menu, click **Edit code**, open `theme.liquid` and paste this right after the opening `<head>` tag:

```html
<script src="https://cdn-cookieyes.com/common/shopify.js"></script>
```

7. In Shopify **Settings**, open **Customer Privacy** › **Cookie Banner** and check that CookieYes GDPR Cookie Banner appears under **Installed Privacy Apps**. Click **More actions** › **Use custom cookie banner**, choose your regions, and click **Confirm**.
8. Submit and publish your GTM container.

The article says CookieYes then tells Shopify when consent changes, and Shopify collects marketing and analytics data only with consent in the regions you chose.

**Basic or Advanced.** The article says **Support GCM** alone fires only the tags a visitor allowed. Turning on **Allow Google tags to fire before consent** lets Google tags fire before consent without setting cookies. Which one fits your store is a privacy decision, not a technical one.

## Route 2: Google Consent Mode via a Shopify custom pixel

CookieYes’s custom pixel article (last updated August 2025) says CookieYes can’t be installed through GTM for this route.

1. In `theme.liquid`, paste the article’s script directly below the CookieYes script. It forwards consent events to Shopify. The article assumes the CookieYes script sits in your theme code, so ask support how this works with the app embed.
2. In Shopify **Settings**, go to **Customer Events**, click **Add custom pixel**, name it and click **Add Pixel**.
3. Paste the article’s CookieYes Custom Pixel code into the **Code** section.
4. Paste your GTM head code at the end, with the `<script>` tags removed.
5. Click **Save**, then **Connect**, and **Connect** again.
6. Under the pixel’s **Customer Privacy** › **Permission**, the article says **Required** gives Basic Consent Mode, and **Not required** gives Advanced, where the pixel runs without explicit permission.

## Upgrading from Consent Mode v1 to v2

CookieYes’s general upgrade guide covers both set-ups:

- **GTM template:** in **Templates**, click the update icon on CookieYes CMP, then **Accept Update**. Set defaults for the two new signals, then republish.
- **Custom script:** add `ad_user_data: "denied"` and `ad_personalization: "denied"` to your `gtag("consent", "default", …)` call.

## How to check Google Consent Mode is working

| Check | Where |
| --- | --- |
| **Google Consent Mode v2** status card | CookieYes dashboard; click **Check again** |
| **Check GCM status** | **Advanced Settings** per the GTM article; success reads “No error detected” |
| Tag Assistant | GTM Preview mode; open `cookie_consent_update` and confirm all seven consent types |
| Consent Mode checker | CookieYes’s public checker page; enter your store URL |

The GTM article notes **Check GCM status** doesn’t work on password-protected Shopify stores.

## Troubleshooting Google Consent Mode errors

CookieYes’s general troubleshooting guide covers four common errors:

| Error | What the guide suggests |
| --- | --- |
| Consent tab empty | Turn on **Support GCM** and verify in Tag Assistant |
| Default consent not set | Update the CookieYes CMP template, add default settings, publish |
| Consent doesn’t update | Update the tag, make sure it fires first, publish every change |
| Default consent set too late | Keep **Consent Initialization – All Pages** for the CookieYes CMP tag only; check script order |

If the last error persists, the guide says Google Tag Gateway’s automatic CDN set-up may be loading Google tags before the banner starts. It suggests checking **Admin** › **Google tag gateway** in GTM, then trying the fixes it lists.

## Good to know

- **We’re not lawyers.** This explains how the app works, not what the law requires for your store. Check with a privacy professional for your markets.
- **Consent Mode doesn’t promise ad results.** It passes consent signals; what Google does with them is up to Google.
- **Both routes touch theme code.** Keep a copy of `theme.liquid` before you edit it.

## How Leah uses it now

Theo set up the CookieYes CMP tag, added the `shopify.js` line, and switched Shopify’s customer privacy setting to the custom banner. In Tag Assistant, `cookie_consent_update` carried all seven consent types. Next, Leah wanted Clarity and her Meta pixel to wait for consent too, which is part 7.

## FAQ

### Does CookieYes support Google Consent Mode v2 on Shopify?

Yes. The listing names Google Consent Mode V2 under “Works with,” and CookieYes documents a GTM template route and a custom pixel route.

### What’s new in Consent Mode v2?

Two signals: `ad_user_data` and `ad_personalization`.

### What’s the difference between Basic and Advanced Consent Mode?

The docs say Basic fires Google tags only after consent, while Advanced lets them fire before consent without setting cookies.

### Why does Check GCM status fail on my store?

The GTM article says it doesn’t work on password-protected Shopify stores. Use Tag Assistant instead.

**Next:** [IAB TCF, Microsoft Clarity and UET Consent on Shopify](/blog/shopify-consent-tcf-clarity-meta).
